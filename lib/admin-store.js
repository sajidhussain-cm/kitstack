// ── Admin store ────────────────────────────────────────────────────────────
// Everything the owner can change from /admin lives in one document:
// the site settings (name, tagline, description) and — once the owner
// starts editing posts in the panel — the full posts list.
//
// Storage follows the same pattern as the owner's other sites:
//   1. Supabase `site_settings` table (one row, key "stackloria.admin",
//      value = the whole document as JSON) when the Supabase env vars
//      are set — reads use the anon key, writes the service-role key.
//   2. A local JSON file (data/admin.json) when Supabase is absent or
//      unreachable, so the panel works immediately, everywhere.
//   3. The built-in defaults (lib/site.js) when neither store has
//      anything yet.
//
// This module is server-only (it reads files and env secrets). Client
// components receive data as plain props or through /api/admin.
import { promises as fs } from "fs";
import path from "path";
import { cache } from "react";
import { SITE_NAME } from "./site";
import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY,
  isSupabaseConfigured,
  hasServiceRole,
} from "./supabase/config";

export const ADMIN_DOC_KEY = "stackloria.admin";
const LOCAL_FILE = path.join(process.cwd(), "data", "admin.json");
const TMP_FILE = path.join("/tmp", "stackloria-admin.json");

export const DEFAULT_TAGLINE = "AI Tool News, Tests & Rankings for Creators";
export const DEFAULT_DESCRIPTION =
  "Independent reviews and comparisons of AI tools for video creators and freelancers — researched from official documentation, pricing pages and real-world reports, with our editorial ratings in the open.";

const clone = (v) => JSON.parse(JSON.stringify(v));

// Last-resort copy of the document. Serverless filesystems are not
// always writable; keeping the latest saved document in memory means a
// save is never lost on the instance that took it.
let memoryDoc = null;

// ── Settings ───────────────────────────────────────────────────────────────
export function defaultSettings() {
  return {
    siteName: SITE_NAME,
    tagline: DEFAULT_TAGLINE,
    description: DEFAULT_DESCRIPTION,
  };
}

const str = (v, fallback, max = 300) =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, max) : fallback;

// Takes anything (stored JSON, admin form payload) and returns a
// complete, safe settings document.
export function sanitizeSettings(input) {
  const d = defaultSettings();
  if (!input || typeof input !== "object") return d;
  return {
    siteName: str(input.siteName, d.siteName, 60),
    tagline: str(input.tagline, d.tagline, 160),
    description: str(input.description, d.description, 400),
  };
}

// ── Document stores ────────────────────────────────────────────────────────
async function readSupabaseDoc(fresh) {
  const key =
    fresh && hasServiceRole() ? SUPABASE_SERVICE_ROLE_KEY : SUPABASE_ANON_KEY;
  const url =
    `${SUPABASE_URL}/rest/v1/site_settings` +
    `?key=eq.${encodeURIComponent(ADMIN_DOC_KEY)}&select=value`;
  const res = await fetch(
    url,
    fresh
      ? {
          headers: { apikey: key, Authorization: `Bearer ${key}` },
          cache: "no-store",
        }
      : {
          headers: { apikey: key, Authorization: `Bearer ${key}` },
          // Owner edits show up on the public site within about a minute.
          next: { revalidate: 60 },
        }
  );
  if (!res.ok) throw new Error(`Supabase admin doc read failed: ${res.status}`);
  const rows = await res.json();
  const raw = rows?.[0]?.value ?? null;
  if (raw == null) return null;
  return typeof raw === "string" ? JSON.parse(raw) : raw;
}

async function writeSupabaseDoc(doc) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/site_settings?on_conflict=key`,
    {
      method: "POST",
      headers: {
        apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({
        key: ADMIN_DOC_KEY,
        value: JSON.stringify(doc),
        updated_at: new Date().toISOString(),
      }),
      cache: "no-store",
    }
  );
  if (!res.ok) throw new Error(`Supabase admin doc write failed: ${res.status}`);
}

async function readJsonFile(file) {
  const raw = await fs.readFile(file, "utf8");
  return JSON.parse(raw);
}

async function writeJsonFile(file, doc) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(doc, null, 2) + "\n", "utf8");
}

function normaliseDoc(raw) {
  if (!raw || typeof raw !== "object") return { settings: null, posts: null };
  return {
    settings:
      raw.settings && typeof raw.settings === "object"
        ? sanitizeSettings(raw.settings)
        : null,
    posts: Array.isArray(raw.posts) ? raw.posts : null,
  };
}

// ── Public API ─────────────────────────────────────────────────────────────
async function loadDoc(fresh) {
  if (isSupabaseConfigured()) {
    try {
      const raw = await readSupabaseDoc(fresh);
      if (raw) return { doc: normaliseDoc(raw), source: "supabase" };
    } catch {
      // fall through to the local stores
    }
  }
  for (const file of [LOCAL_FILE, TMP_FILE]) {
    try {
      const raw = await readJsonFile(file);
      return { doc: normaliseDoc(raw), source: "local" };
    } catch {
      // try the next store
    }
  }
  if (memoryDoc) return { doc: clone(memoryDoc), source: "local" };
  return { doc: { settings: null, posts: null }, source: "defaults" };
}

async function saveDoc(doc) {
  const clean = normaliseDoc(doc);
  memoryDoc = clone(clean);
  if (hasServiceRole()) {
    try {
      await writeSupabaseDoc(clean);
      return "supabase";
    } catch {
      // fall through to the local file so a save is never lost
    }
  }
  try {
    await writeJsonFile(LOCAL_FILE, clean);
    return "local";
  } catch {
    try {
      await writeJsonFile(TMP_FILE, clean);
    } catch {
      // memory copy above still holds the save on this instance
    }
    return "local";
  }
}

// Settings, merged over the built-in defaults. Cached per request —
// used by the public pages (ISR, revalidates ~60s).
export const getSettings = cache(
  async () => (await loadDoc(false)).doc.settings || defaultSettings()
);
export const getSettingsWithSource = cache(async () => {
  const { doc, source } = await loadDoc(false);
  return { settings: doc.settings || defaultSettings(), source };
});

// Always-fresh read for the admin panel.
export async function getSettingsFresh() {
  const { doc, source } = await loadDoc(true);
  return { settings: doc.settings || defaultSettings(), source };
}

export async function saveSettings(input) {
  const settings = sanitizeSettings(input);
  const { doc } = await loadDoc(true);
  const source = await saveDoc({ ...doc, settings });
  return { settings, source };
}

// Posts stored by the panel (array of row objects), or null when the
// panel has never saved a post — in that case the site runs on the
// markdown files in content/posts/ exactly as before.
export const getStoredPosts = cache(async () => (await loadDoc(false)).doc.posts);

export async function getStoredPostsFresh() {
  return (await loadDoc(true)).doc.posts;
}

export async function saveStoredPosts(rows) {
  const { doc } = await loadDoc(true);
  const source = await saveDoc({ ...doc, posts: rows });
  return { source };
}
