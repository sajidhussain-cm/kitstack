"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import { CATEGORIES } from "../../lib/site";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PostList() {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    let active = true;
    supabase
      .from("posts")
      .select("id, slug, title, category, date, published, featured")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false })
      .then(({ data, error: fetchError }) => {
        if (!active) return;
        if (fetchError) {
          setError(
            "The posts could not be loaded. If the database table has not been created yet, run the schema.sql file in Supabase first (see ADMIN-SETUP.md)."
          );
          setPosts([]);
          return;
        }
        setPosts(data || []);
      });
    return () => {
      active = false;
    };
  }, []);

  async function deletePost(post) {
    const ok = window.confirm(
      `Delete “${post.title}”?\n\nThis removes the post from the site. This cannot be undone.`
    );
    if (!ok) return;
    const supabase = getSupabaseBrowserClient();
    setDeletingId(post.id);
    setError("");
    setNotice("");
    const { error: deleteError } = await supabase
      .from("posts")
      .delete()
      .eq("id", post.id);
    setDeletingId(null);
    if (deleteError) {
      setError("That post could not be deleted. Please try again.");
      return;
    }
    setPosts((prev) => prev.filter((p) => p.id !== post.id));
    setNotice(`“${post.title}” was deleted.`);
  }

  if (posts === null) {
    return <p className="adm-loading">Loading posts…</p>;
  }

  const publishedCount = posts.filter((p) => p.published).length;
  const draftCount = posts.length - publishedCount;

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Posts</h1>
          <p className="adm-page-sub">
            {posts.length} total · {publishedCount} published · {draftCount}{" "}
            draft{draftCount === 1 ? "" : "s"}
          </p>
        </div>
        <Link className="btn btn-blue" href="/admin/posts/new">
          + New post
        </Link>
      </div>

      {error && <p className="adm-error adm-banner">{error}</p>}
      {notice && <p className="adm-success adm-banner">{notice}</p>}

      {posts.length === 0 ? (
        <div className="adm-empty">
          <h2>No posts yet</h2>
          <p>
            Write the first one, or load the existing articles by running the
            seed data in schema.sql (see ADMIN-SETUP.md).
          </p>
          <Link className="btn btn-blue" href="/admin/posts/new">
            + Write a post
          </Link>
        </div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th className="adm-actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td className="adm-title-cell">
                    <Link href={`/admin/posts/${post.slug}/edit`}>
                      {post.title}
                    </Link>
                    {post.featured && (
                      <span className="adm-star" title="Featured post">
                        ★ Featured
                      </span>
                    )}
                  </td>
                  <td>
                    {CATEGORIES[post.category]?.label || post.category}
                  </td>
                  <td className="adm-date-cell">{formatDate(post.date)}</td>
                  <td>
                    <span
                      className={`adm-badge ${post.published ? "pub" : "draft"}`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="adm-actions-cell">
                    {post.published && (
                      <Link href={`/posts/${post.slug}`} target="_blank">
                        View
                      </Link>
                    )}
                    <Link href={`/admin/posts/${post.slug}/edit`}>Edit</Link>
                    <button
                      type="button"
                      className="adm-delete"
                      onClick={() => deletePost(post)}
                      disabled={deletingId === post.id}
                    >
                      {deletingId === post.id ? "Deleting…" : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="adm-footnote">
        Changes appear on the public site within about a minute — no redeploy
        needed.
      </p>
    </>
  );
}
