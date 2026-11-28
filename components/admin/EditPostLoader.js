"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import PostEditor from "./PostEditor";

export default function EditPostLoader({ slug }) {
  const [row, setRow] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    let active = true;
    supabase
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .single()
      .then(({ data, error }) => {
        if (!active) return;
        if (error || !data) {
          setMissing(true);
          return;
        }
        setRow(data);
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
