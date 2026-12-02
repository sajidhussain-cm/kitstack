import fs from "fs";
import path from "path";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export { SITE_URL, SITE_NAME, CATEGORIES, NAV } from "./site";

/* ---------------- frontmatter ---------------- */

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: raw };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1).replace(/\\"/g, '"');
    } else if (value.startsWith("[") || value.startsWith("{")) {
      // Structured fields (highlights, compare, pros, cons, subscores)
      // are stored as single-line JSON in the frontmatter.
      try {
        value = JSON.parse(value);
      } catch {
        /* leave the raw string in place */
      }
    }
    if (value === "true") value = true;
    else if (value === "false") value = false;
    else if (/^\d+$/.test(value)) value = parseInt(value, 10);
    data[key] = value;
  }
  return { data, body: raw.slice(match[0].length) };
}

/* ---------------- markdown ---------------- */

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inline(s) {
  let out = escapeHtml(s);
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  return out;
}

export function renderMarkdown(md) {
  const lines = md.split(/\r?\n/);
  const html = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // blank
    if (!line.trim()) { i++; continue; }

    // table
    if (line.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(lines[i].trim());
        i++;
      }
      const splitRow = (r) =>
        r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const header = splitRow(rows[0]);
      const bodyRows = rows.slice(1).filter((r) => !/^\|[\s:|-]+\|$/.test(r));
      html.push('<div class="table-wrap"><table><thead><tr>');
      header.forEach((c) => html.push(`<th>${inline(c)}</th>`));
      html.push("</tr></thead><tbody>");
      bodyRows.forEach((r) => {
        html.push("<tr>");
        splitRow(r).forEach((c) => html.push(`<td>${inline(c)}</td>`));
        html.push("</tr>");
      });
      html.push("</tbody></table></div>");
      continue;
    }

    // headings
    if (line.startsWith("### ")) { html.push(`<h3>${inline(line.slice(4))}</h3>`); i++; continue; }
    if (line.startsWith("## ")) { html.push(`<h2>${inline(line.slice(3))}</h2>`); i++; continue; }

    // hr
    if (/^---+$/.test(line.trim())) { html.push("<hr />"); i++; continue; }

    // blockquote
    if (line.trim().startsWith(">")) {
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      html.push(`<blockquote><p>${inline(quote.join(" "))}</p></blockquote>`);
      continue;
    }

    // unordered list
    if (/^\s*[-*] /.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*] /.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*] /, ""));
        i++;
      }
      html.push("<ul>" + items.map((it) => `<li>${inline(it)}</li>`).join("") + "</ul>");
      continue;
    }

    // ordered list
    if (/^\s*\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\. /, ""));
        i++;
      }
      html.push("<ol>" + items.map((it) => `<li>${inline(it)}</li>`).join("") + "</ol>");
      continue;
    }

    // paragraph (gather until blank or block start)
    const para = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("## ") &&
      !lines[i].startsWith("### ") &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().startsWith(">") &&
      !/^\s*[-*] /.test(lines[i]) &&
      !/^\s*\d+\. /.test(lines[i])
    ) {
      para.push(lines[i]);
      i++;
    }
    html.push(`<p>${inline(para.join(" "))}</p>`);
  }
  return html.join("\n");
}

/* ---------------- data access ----------------
 *
 * Posts come from Supabase when the Supabase environment variables are
 * set (see ADMIN-SETUP.md). Otherwise they come from the admin panel's
 * store once the owner has saved a post there (lib/admin-store.js),
 * and from the local markdown files in content/posts/ before that.
 * If a configured source is unreachable, the next one down is used as
 * a safety net so the site never goes blank.
 */

import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  isSupabaseConfigured,
} from "./supabase/config";
import { getStoredPosts } from "./admin-store";

function readAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, body } = parseFrontmatter(raw);
    return { ...data, body };
  });
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return posts;
}

let fileCache = null;
function filePosts() {
  if (!fileCache) fileCache = readAllPosts();
  return fileCache;
}

// Convert a Supabase `posts` row (snake_case columns) into the post
// object shape the templates already use (camelCase, like frontmatter).
function mapRow(r) {
  const post = {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt || "",
    category: r.category,
    categoryLabel: r.category_label || "",
    chip: r.chip || "",
    author: r.author || "",
    authorRole: r.author_role || "",
    initials: r.initials || "",
    avatarColor: r.avatar_color || "#3d465e",
    date: r.date,
    displayDate: r.display_date || "",
    readTime: r.read_time || "",
    image: r.image || "",
    imageAlt: r.image_alt || "",
    affiliate: Boolean(r.affiliate),
    featured: Boolean(r.featured),
    published: Boolean(r.published),
    body: r.body || "",
  };
  if (r.score != null && r.score !== "") post.score = r.score;
  if (r.verdict != null && r.verdict !== "") post.verdict = r.verdict;
  if (r.tall != null) post.tall = r.tall;
  if (r.meta_title) post.metaTitle = r.meta_title;
  if (r.meta_description) post.metaDescription = r.meta_description;
  if (r.highlights) post.highlights = r.highlights;
  if (r.compare_table) post.compare = r.compare_table;
  if (r.pros) post.pros = r.pros;
  if (r.cons) post.cons = r.cons;
  if (r.subscores) post.subscores = r.subscores;
  return post;
}

async function fetchSupabasePosts() {
  const query =
    "select=*&published=eq.true&order=date.desc,created_at.desc";
  const res = await fetch(`${SUPABASE_URL}/rest/v1/posts?${query}`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
    // Admin edits show up on the public site within a minute,
    // without needing a redeploy.
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`Supabase posts request failed: ${res.status}`);
  }
  const rows = await res.json();
  return rows.map(mapRow);
}

// Convert a file-based post (camelCase, like the frontmatter) back
// into the row shape (snake_case) the admin panel works with. Used to
// materialise the current articles the first time the owner saves a
// post from the panel.
function postToRow(p) {
  return {
    id: p.slug,
    slug: p.slug,
    title: p.title || "",
    excerpt: p.excerpt || "",
    category: p.category || "reviews",
    category_label: p.categoryLabel || "",
    chip: p.chip || "",
    author: p.author || "",
    author_role: p.authorRole || "",
    initials: p.initials || "",
    avatar_color: p.avatarColor || "#3d465e",
    date: typeof p.date === "string" ? p.date : "",
    display_date: p.displayDate || "",
    read_time: p.readTime || "",
    image: p.image || "",
    image_alt: p.imageAlt || "",
    score: p.score ?? null,
    verdict: p.verdict ?? null,
    affiliate: Boolean(p.affiliate),
    featured: Boolean(p.featured),
    tall: p.tall ?? null,
    published: p.published === undefined ? true : Boolean(p.published),
    body: p.body || "",
    meta_title: p.metaTitle ?? null,
    meta_description: p.metaDescription ?? null,
    highlights: p.highlights ?? null,
    compare_table: p.compare ?? null,
    pros: p.pros ?? null,
    cons: p.cons ?? null,
    subscores: p.subscores ?? null,
  };
}

// The current articles as admin rows, straight from the markdown files.
export function getFilePostRows() {
  return filePosts().map(postToRow);
}

async function loadPosts() {
  if (isSupabaseConfigured()) {
    try {
      const rows = await fetchSupabasePosts();
      // An empty table is not a usable source — fall through to the panel
      // store / files instead of reporting zero posts (that left the
      // sitemap with no article URLs while the pages themselves were live).
      if (rows.length > 0) return rows;
    } catch {
      // Database unreachable — fall through to the panel store / files.
    }
  }
  // Posts saved from the admin panel win over the markdown files.
  const stored = await getStoredPosts().catch(() => null);
  // An empty stored list is not a usable source either — an empty array
  // is truthy, so without the length check it would swallow the file
  // fallback and report zero posts (same sitemap bug as above).
  if (stored && stored.length > 0) {
    return stored
      .filter((r) => r.published)
      .map(mapRow)
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }
  return filePosts();
}

export async function getAllPosts() {
  const posts = await loadPosts();
  return posts.map(({ body, ...meta }) => meta);
}

export async function getPost(slug) {
  const posts = await loadPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return null;
  return { ...post, html: renderMarkdown(post.body) };
}

export async function getFeaturedPost() {
  const posts = await loadPosts();
  return posts.find((p) => p.featured) || posts[0] || null;
}

export async function getTallPosts() {
  const posts = await loadPosts();
  return posts
    .filter((p) => p.tall)
    .sort((a, b) => a.tall - b.tall);
}

export async function getCategoryPosts(slug) {
  if (slug === "latest") return getAllPosts();
  const posts = await getAllPosts();
  return posts.filter((p) => p.category === slug);
}

export async function getRelatedPosts(post, count = 3) {
  const posts = await getAllPosts();
  return posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const ac = a.category === post.category ? 0 : 1;
      const bc = b.category === post.category ? 0 : 1;
      return ac - bc;
    })
    .slice(0, count);
}
