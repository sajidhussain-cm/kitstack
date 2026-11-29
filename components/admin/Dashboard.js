"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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

export default function Dashboard() {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState("");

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

  if (posts === null) {
    return <p className="adm-loading">Loading the dashboard…</p>;
  }

  const published = posts.filter((p) => p.published).length;
  const drafts = posts.length - published;
  const featured = posts.filter((p) => p.featured).length;
  const recent = posts.slice(0, 5);

  const stats = [
    { label: "Total posts", value: posts.length },
    { label: "Published", value: published },
    { label: "Drafts", value: drafts },
    { label: "Featured", value: featured },
  ];

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="adm-page-sub">Your Stackloria content at a glance.</p>
        </div>
        <Link className="btn btn-blue" href="/admin/posts/new">
          + New post
        </Link>
      </div>

      {error && <p className="adm-error adm-banner">{error}</p>}

      <div className="adm-stats">
        {stats.map((s) => (
          <div className="adm-stat-card" key={s.label}>
            <span className="adm-stat-num">{s.value}</span>
            <span className="adm-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="adm-dash-panel">
        <div className="adm-dash-panel-head">
          <h2>Recent posts</h2>
          <Link href="/admin/posts">All posts →</Link>
        </div>
        {recent.length === 0 ? (
          <p className="adm-help" style={{ margin: 0 }}>
            No posts yet. Write the first one with the button above.
          </p>
        ) : (
          <ul className="adm-recent">
            {recent.map((post) => (
              <li key={post.id}>
                <Link href={`/admin/posts/${post.slug}/edit`}>{post.title}</Link>
                <span className="adm-recent-meta">
                  {formatDate(post.date)} ·{" "}
                  <span className={`adm-badge ${post.published ? "pub" : "draft"}`}>
                    {post.published ? "Published" : "Draft"}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
