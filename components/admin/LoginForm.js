"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LogoMark, Wordmark } from "../Header";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Already signed in? Go straight to the panel.
  useEffect(() => {
    let active = true;
    fetch("/api/admin/session")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.authed) {
          const next = searchParams.get("next");
          router.replace(next && next.startsWith("/admin") ? next : "/admin");
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [router, searchParams]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "That password did not match. Try again.");
        setBusy(false);
        return;
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setBusy(false);
      return;
    }
    const next = searchParams.get("next");
    router.replace(next && next.startsWith("/admin") ? next : "/admin");
    router.refresh();
  }

  return (
    <div className="adm-login-card">
      <div className="adm-login-brand">
        <Wordmark />
        <LogoMark />
      </div>
      <h1>Admin sign in</h1>
      <p className="adm-login-sub">
        Enter the admin password to manage posts and site settings.
      </p>
      <form onSubmit={onSubmit} className="adm-form">
        <label className="adm-field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your admin password"
          />
        </label>
        {error && <p className="adm-error">{error}</p>}
        <button
          type="submit"
          className="btn btn-blue adm-login-btn"
          disabled={busy}
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <Link className="adm-login-back" href="/">
        ← Back to the site
      </Link>
    </div>
  );
}
