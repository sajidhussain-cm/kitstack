"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PostEditor from "./PostEditor";

export default function EditPostLoader({ slug }) {
  const [row, setRow] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/posts/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (res.status === 404) return null;
        return res.ok ? res.json() : Promise.reject(new Error("load"));
      })
      .then((data) => {
        if (!active) return;
        if (!data?.post) {
          setMissing(true);
          return;
        }
        setRow(data.post);
      })
      .catch(() => {
        if (active) setMissing(true);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (missing) {
    return (
      <div className="adm-empty">
        <h2>That post could not be found</h2>
        <p>It may have been deleted. Head back to the list to pick another.</p>
        <Link className="btn btn-blue" href="/admin/posts">
          ← Back to posts
        </Link>
      </div>
    );
  }

  if (!row) {
    return <p className="adm-loading">Loading the post…</p>;
  }

  return <PostEditor mode="edit" initialRow={row} />;
}
