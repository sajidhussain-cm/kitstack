"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
  const [deletingSlug, setDeletingSlug] = useState(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/posts")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("load"))))
      .then((data) => {
        if (active) setPosts(data.posts || []);
      })
      .catch(() => {
        if (!active) return;
        setError("The posts could not be loaded. Please refresh the page.");
        setPosts([]);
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
    setDeletingSlug(post.slug);
    setError("");
    setNotice("");
    try {
      const res = await fetch(
        `/api/admin/posts/${encodeURIComponent(post.slug)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("delete");
    } catch {
      setDeletingSlug(null);
      setError("That post could not be deleted. Please try again.");
      return;
    }
    setDeletingSlug(null);
    setPosts((prev) => prev.filter((p) => p.slug !== post.slug));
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
            Write the first one — it will appear here and on the site.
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
                <tr key={post.slug}>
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
                      disabled={deletingSlug === post.slug}
                    >
                      {deletingSlug === post.slug ? "Deleting…" : "Delete"}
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
