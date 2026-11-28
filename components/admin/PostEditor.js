"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";

const CATEGORY_OPTIONS = [
  { slug: "reviews", label: "Reviews", categoryLabel: "Review", chip: "rev" },
  { slug: "comparisons", label: "Comparisons", categoryLabel: "Comparison", chip: "cmp" },
  { slug: "tutorials", label: "Tutorials", categoryLabel: "Tutorial", chip: "tut" },
  { slug: "free-tools", label: "Free Tools", categoryLabel: "Free Tools", chip: "free" },
];

const CHIP_OPTIONS = [
  { value: "rev", label: "Review — blue" },
  { value: "cmp", label: "Comparison — violet" },
  { value: "tut", label: "Tutorial — teal" },
  { value: "free", label: "Free Tools — green" },
  { value: "alt", label: "Alternatives — pink" },
  { value: "blue", label: "Guide / special — deep blue" },
];

function slugify(text) {
  return (text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function deriveDisplayDate(iso) {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function estimateReadTime(body) {
  const words = (body || "").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

function deriveInitials(name) {
  return (name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function todayIso() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function blankForm() {
  const date = todayIso();
  return {
    title: "",
    slug: "",
    excerpt: "",
    category: "reviews",
    categoryLabel: "Review",
    chip: "rev",
    author: "",
    authorRole: "",
    initials: "",
    avatarColor: "#3d465e",
    date,
    displayDate: deriveDisplayDate(date),
    readTime: "",
    image: "",
    imageAlt: "",
    score: "",
    verdict: "",
    metaTitle: "",
    metaDescription: "",
    affiliate: false,
    featured: false,
    tall: "",
    published: true,
    body: "",
  };
}

function formFromRow(row) {
  return {
    title: row.title || "",
    slug: row.slug || "",
    excerpt: row.excerpt || "",
    category: row.category || "reviews",
    categoryLabel: row.category_label || "",
    chip: row.chip || "rev",
    author: row.author || "",
    authorRole: row.author_role || "",
    initials: row.initials || "",
    avatarColor: row.avatar_color || "#3d465e",
    date: row.date || todayIso(),
    displayDate: row.display_date || "",
    readTime: row.read_time || "",
    image: row.image || "",
    imageAlt: row.image_alt || "",
    score: row.score == null ? "" : String(row.score),
    verdict: row.verdict || "",
    metaTitle: row.meta_title || "",
    metaDescription: row.meta_description || "",
    affiliate: Boolean(row.affiliate),
    featured: Boolean(row.featured),
    tall: row.tall == null ? "" : String(row.tall),
    published: Boolean(row.published),
    body: row.body || "",
  };
}

export default function PostEditor({ mode, initialRow }) {
  const router = useRouter();
  const isEdit = mode === "edit";

  const [form, setForm] = useState(() =>
    isEdit && initialRow ? formFromRow(initialRow) : blankForm()
  );
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [displayDateTouched, setDisplayDateTouched] = useState(isEdit);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const wordCount = useMemo(
    () => (form.body || "").trim().split(/\s+/).filter(Boolean).length,
    [form.body]
  );

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function onTitleChange(value) {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: slugTouched ? prev.slug : slugify(value),
    }));
  }

  function onCategoryChange(slug) {
    const opt = CATEGORY_OPTIONS.find((c) => c.slug === slug);
    setForm((prev) => {
      const prevOpt = CATEGORY_OPTIONS.find((c) => c.slug === prev.category);
      const labelUntouched = !prevOpt || prev.categoryLabel === prevOpt.categoryLabel;
      const chipUntouched = !prevOpt || prev.chip === prevOpt.chip;
      return {
        ...prev,
        category: slug,
        categoryLabel: labelUntouched && opt ? opt.categoryLabel : prev.categoryLabel,
        chip: chipUntouched && opt ? opt.chip : prev.chip,
      };
    });
  }

  function onDateChange(value) {
    setForm((prev) => ({
      ...prev,
      date: value,
      displayDate: displayDateTouched ? prev.displayDate : deriveDisplayDate(value),
    }));
  }

  async function onSave(e) {
    e.preventDefault();
    setError("");

    const slug = slugify(form.slug);
    if (!form.title.trim()) return setError("Please give the post a title.");
    if (!slug) return setError("Please give the post a URL slug.");
    if (!form.date) return setError("Please pick a publish date.");

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      return setError("The admin panel is not connected to Supabase yet.");
    }

    const payload = {
      slug,
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      category: form.category,
      category_label: form.categoryLabel.trim(),
      chip: form.chip,
      author: form.author.trim(),
      author_role: form.authorRole.trim(),
      initials: form.initials.trim() || deriveInitials(form.author),
      avatar_color: form.avatarColor || "#3d465e",
      date: form.date,
      display_date: form.displayDate.trim() || deriveDisplayDate(form.date),
      read_time: form.readTime.trim() || estimateReadTime(form.body),
      image: form.image.trim(),
      image_alt: form.imageAlt.trim(),
      score: form.score.trim() === "" ? null : form.score.trim(),
      verdict: form.verdict.trim() === "" ? null : form.verdict.trim(),
      meta_title: form.metaTitle.trim() === "" ? null : form.metaTitle.trim(),
      meta_description:
        form.metaDescription.trim() === "" ? null : form.metaDescription.trim(),
      affiliate: form.affiliate,
      featured: form.featured,
      tall: form.tall === "" ? null : parseInt(form.tall, 10),
      published: form.published,
      body: form.body,
    };

    setSaving(true);
    let saveError = null;
    if (isEdit) {
      ({ error: saveError } = await supabase
        .from("posts")
        .update(payload)
        .eq("id", initialRow.id));
    } else {
      ({ error: saveError } = await supabase.from("posts").insert(payload));
    }
    setSaving(false);

    if (saveError) {
      if (saveError.code === "23505") {
        setError(
          `The slug “${slug}” is already used by another post. Change the slug and save again.`
        );
      } else {
        setError(`The post could not be saved (${saveError.message}).`);
      }
      return;
    }

    router.push("/admin/posts");
    router.refresh();
  }

  return (
    <form onSubmit={onSave} className="adm-editor">
      <div className="adm-page-head">
        <div>
          <h1>{isEdit ? "Edit post" : "New post"}</h1>
          <p className="adm-page-sub">
            {isEdit ? (
              <>
                Editing <strong>/posts/{initialRow.slug}</strong>
              </>
            ) : (
              "Write it, set the details on the right, then save."
            )}
          </p>
        </div>
        <div className="adm-head-actions">
          <Link className="btn btn-outline" href="/admin/posts">
            Cancel
          </Link>
          <button type="submit" className="btn btn-blue" disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Save changes" : "Save post"}
          </button>
        </div>
      </div>

      {error && <p className="adm-error adm-banner">{error}</p>}

      <div className="adm-editor-grid">
        <div className="adm-editor-main">
          <label className="adm-field">
            <span>Title</span>
            <input
              type="text"
              value={form.title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="7 AI Video Editors Compared: Which One Fits Your Workflow?"
              required
            />
          </label>

          <label className="adm-field">
            <span>URL slug</span>
            <div className="adm-slug-input">
              <span className="adm-slug-prefix">/posts/</span>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value);
                }}
                onBlur={(e) => set("slug", slugify(e.target.value))}
                placeholder="we-tested-7-ai-video-editors"
                required
              />
            </div>
          </label>

          <label className="adm-field">
            <span>Excerpt — the short summary shown on cards and in search results</span>
            <textarea
              rows={3}
              value={form.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              placeholder="One or two sentences that sell the read…"
            />
          </label>

          <label className="adm-field">
            <span>
              Article body — markdown{" "}
              <em className="adm-field-note">
                ({wordCount.toLocaleString()} words · ## heading, **bold**, - list, | tables | work)
              </em>
            </span>
            <textarea
              className="adm-body-input"
              rows={26}
              value={form.body}
              onChange={(e) => set("body", e.target.value)}
              placeholder={"## The short version\n\nWrite the article here…"}
            />
          </label>

          <label className="adm-field">
            <span>Verdict — shown in the score box at the end of the article</span>
            <textarea
              rows={3}
              value={form.verdict}
              onChange={(e) => set("verdict", e.target.value)}
              placeholder="Leave blank if this post has no verdict box."
            />
          </label>
        </div>

        <div className="adm-editor-side">
          <section className="adm-card">
            <h2>Publishing</h2>
            <label className="adm-toggle">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => set("published", e.target.checked)}
              />
              <span>
                <strong>Published</strong>
                <small>Off = saved as a draft, hidden from the site.</small>
              </span>
            </label>
            <label className="adm-toggle">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => set("featured", e.target.checked)}
              />
              <span>
                <strong>Featured</strong>
                <small>The big story at the top of the homepage.</small>
              </span>
            </label>
            <label className="adm-field">
              <span>Date</span>
              <input
                type="date"
                value={form.date}
                onChange={(e) => onDateChange(e.target.value)}
                required
              />
            </label>
            <label className="adm-field">
              <span>Display date</span>
              <input
                type="text"
                value={form.displayDate}
                onChange={(e) => {
                  setDisplayDateTouched(true);
                  set("displayDate", e.target.value);
                }}
                placeholder="Nov 28, 2026"
              />
            </label>
            <label className="adm-field">
              <span>Read time</span>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => set("readTime", e.target.value)}
                placeholder="Blank = worked out from the text"
              />
            </label>
          </section>

          <section className="adm-card">
            <h2>Category</h2>
            <label className="adm-field">
              <span>Category</span>
              <select
                value={form.category}
                onChange={(e) => onCategoryChange(e.target.value)}
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            <p className="adm-help">
              Every published post also appears under <strong>Latest</strong>{" "}
              automatically — Latest is a feed of everything, not a category of
              its own.
            </p>
            <label className="adm-field">
              <span>Card label</span>
              <input
                type="text"
                value={form.categoryLabel}
                onChange={(e) => set("categoryLabel", e.target.value)}
                placeholder="Review"
              />
            </label>
            <label className="adm-field">
              <span>Chip style</span>
              <select
                value={form.chip}
                onChange={(e) => set("chip", e.target.value)}
              >
                {CHIP_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          </section>

          <section className="adm-card">
            <h2>Hero image</h2>
            <label className="adm-field">
              <span>Image URL</span>
              <input
                type="text"
                value={form.image}
                onChange={(e) => set("image", e.target.value)}
                placeholder="/img/hero-studio.jpg or https://…"
              />
            </label>
            {form.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="adm-image-preview" src={form.image} alt="" />
            )}
            <label className="adm-field">
              <span>Image description (alt text)</span>
              <input
                type="text"
                value={form.imageAlt}
                onChange={(e) => set("imageAlt", e.target.value)}
                placeholder="Creator studio with camera on tripod"
              />
            </label>
          </section>

          <section className="adm-card">
            <h2>Author</h2>
            <label className="adm-field">
              <span>Name</span>
              <input
                type="text"
                value={form.author}
                onChange={(e) => set("author", e.target.value)}
                placeholder="Sajid Hussain"
              />
            </label>
            <label className="adm-field">
              <span>Role</span>
              <input
                type="text"
                value={form.authorRole}
                onChange={(e) => set("authorRole", e.target.value)}
                placeholder="Founder & Editor"
              />
            </label>
            <div className="adm-field-row">
              <label className="adm-field">
                <span>Initials</span>
                <input
                  type="text"
                  value={form.initials}
                  onChange={(e) => set("initials", e.target.value)}
                  placeholder="MC"
                  maxLength={3}
                />
              </label>
              <label className="adm-field">
                <span>Avatar colour</span>
                <span className="adm-color-input">
                  <input
                    type="color"
                    value={/^#[0-9a-fA-F]{6}$/.test(form.avatarColor) ? form.avatarColor : "#3d465e"}
                    onChange={(e) => set("avatarColor", e.target.value)}
                  />
                  <input
                    type="text"
                    value={form.avatarColor}
                    onChange={(e) => set("avatarColor", e.target.value)}
                    placeholder="#3d465e"
                  />
                </span>
              </label>
            </div>
          </section>

          <section className="adm-card">
            <h2>SEO</h2>
            <label className="adm-field">
              <span>
                Meta title{" "}
                <em className="adm-field-note">
                  ({form.metaTitle.length}/60 — blank = the post title)
                </em>
              </span>
              <input
                type="text"
                value={form.metaTitle}
                onChange={(e) => set("metaTitle", e.target.value)}
                placeholder="The title search engines show"
              />
            </label>
            <label className="adm-field">
              <span>
                Meta description{" "}
                <em className="adm-field-note">
                  ({form.metaDescription.length}/160 — blank = the excerpt)
                </em>
              </span>
              <textarea
                rows={4}
                value={form.metaDescription}
                onChange={(e) => set("metaDescription", e.target.value)}
                placeholder="The summary search engines show under the title…"
              />
            </label>
          </section>

          <section className="adm-card">
            <h2>Score &amp; extras</h2>
            <label className="adm-field">
              <span>Score out of 10</span>
              <input
                type="text"
                value={form.score}
                onChange={(e) => set("score", e.target.value)}
                placeholder="9.0 — blank = no score box"
              />
            </label>
            <label className="adm-field">
              <span>“Most-read” row position</span>
              <input
                type="number"
                min="1"
                max="8"
                value={form.tall}
                onChange={(e) => set("tall", e.target.value)}
                placeholder="Blank = not in the row"
              />
            </label>
            <label className="adm-toggle">
              <input
                type="checkbox"
                checked={form.affiliate}
                onChange={(e) => set("affiliate", e.target.checked)}
              />
              <span>
                <strong>Affiliate links</strong>
                <small>Shows the affiliate note at the end of the article.</small>
              </span>
            </label>
          </section>
        </div>
      </div>

      <div className="adm-savebar">
        <span className="adm-savebar-note">
          {form.published
            ? "This post will be live on the site."
            : "This post will be saved as a draft."}
        </span>
        <Link className="btn btn-outline" href="/admin/posts">
          Cancel
        </Link>
        <button type="submit" className="btn btn-blue" disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save changes" : "Save post"}
        </button>
      </div>
    </form>
  );
}
