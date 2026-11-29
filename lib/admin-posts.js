// ── Admin post operations ──────────────────────────────────────────────────
// Server-side helpers behind /api/admin/posts. The panel works with
// post "rows" (snake_case fields, the same shape as the Supabase posts
// table). Until the owner saves anything, the rows are materialised
// from the markdown files in content/posts/; the first save writes the
// full list into the admin store (see lib/admin-store.js), and from
// then on the store is the source of truth for the panel and the site.
import { getFilePostRows } from "./posts";
import { getStoredPostsFresh, saveStoredPosts } from "./admin-store";

export function slugify(text) {
  return (text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function todayIso() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const str = (v, max = 5000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Takes an editor payload and returns a clean row. Fields the editor
// does not manage (the structured review blocks) are preserved from
// `existing` on update.
export function sanitizePostRow(input, existing) {
  if (!input || typeof input !== "object") return null;
  const base = existing || {};
  const tallRaw = input.tall;
  const tall =
    tallRaw === "" || tallRaw === null || tallRaw === undefined
      ? null
      : parseInt(tallRaw, 10);
  const date = str(input.date, 10);
  return {
    ...base,
    id: base.id || slugify(input.slug || input.title),
    slug: slugify(input.slug || input.title),
    title: str(input.title, 300),
    excerpt: str(input.excerpt, 2000),
    category: str(input.category, 60) || "reviews",
    category_label: str(input.category_label, 120),
    chip: str(input.chip, 30),
    author: str(input.author, 120),
    author_role: str(input.author_role, 120),
    initials: str(input.initials, 6),
    avatar_color: str(input.avatar_color, 30) || "#3d465e",
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : todayIso(),
    display_date: str(input.display_date, 60),
    read_time: str(input.read_time, 60),
    image: str(input.image, 1000),
    image_alt: str(input.image_alt, 300),
    score: str(input.score, 30) || null,
    verdict: str(input.verdict, 5000) || null,
    meta_title: str(input.meta_title, 300) || null,
    meta_description: str(input.meta_description, 1000) || null,
    affiliate: Boolean(input.affiliate),
    featured: Boolean(input.featured),
    tall: Number.isNaN(tall) ? null : tall,
    published: Boolean(input.published),
    body: typeof input.body === "string" ? input.body.slice(0, 200000) : "",
    highlights: base.highlights ?? null,
    compare_table: base.compare_table ?? null,
    pros: base.pros ?? null,
    cons: base.cons ?? null,
    subscores: base.subscores ?? null,
  };
}

export function validatePostRow(row) {
  if (!row.title) return "Please give the post a title.";
  if (!row.slug) return "Please give the post a URL slug.";
  if (!row.date) return "Please pick a publish date.";
  return null;
}

// The full row list the panel should see: the stored list when the
// panel has saved before, otherwise the current articles materialised
// from the markdown files.
export async function listPostRows() {
  const stored = await getStoredPostsFresh();
  if (stored) return stored;
  return getFilePostRows();
}

export async function getPostRow(slug) {
  const rows = await listPostRows();
  return rows.find((r) => r.slug === slug) || null;
}

export async function createPostRow(input) {
  const rows = await listPostRows();
  const row = sanitizePostRow(input, null);
  const invalid = validatePostRow(row);
  if (invalid) return { error: invalid, status: 400 };
  if (rows.some((r) => r.slug === row.slug)) {
    return {
      error: `The slug “${row.slug}” is already used by another post. Change the slug and save again.`,
      status: 409,
    };
  }
  row.id = row.slug;
  const { source } = await saveStoredPosts([row, ...rows]);
  return { row, source };
}

export async function updatePostRow(slug, input) {
  const rows = await listPostRows();
  const idx = rows.findIndex((r) => r.slug === slug);
  if (idx === -1) return { error: "That post could not be found.", status: 404 };
  const row = sanitizePostRow(input, rows[idx]);
  const invalid = validatePostRow(row);
  if (invalid) return { error: invalid, status: 400 };
  if (row.slug !== slug && rows.some((r) => r.slug === row.slug)) {
    return {
      error: `The slug “${row.slug}” is already used by another post. Change the slug and save again.`,
      status: 409,
    };
  }
  row.id = rows[idx].id || row.slug;
  const next = rows.slice();
  next[idx] = row;
  const { source } = await saveStoredPosts(next);
  return { row, source };
}

export async function deletePostRow(slug) {
  const rows = await listPostRows();
  if (!rows.some((r) => r.slug === slug)) {
    return { error: "That post could not be found.", status: 404 };
  }
  const { source } = await saveStoredPosts(rows.filter((r) => r.slug !== slug));
  return { source };
}
