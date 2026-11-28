"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import { isSupabaseConfigured } from "../../lib/supabase/config";
import { LogoMark } from "../Header";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);
    if (signInError) {
      setError(
        "That email and password did not match. Please check them and try again."
      );
      return;
    }
    const next = searchParams.get("next");
    router.replace(next && next.startsWith("/admin") ? next : "/admin");
    router.refresh();
  }

  return (
    <div className="adm-login-card">
      <div className="adm-login-brand">
        <LogoMark />
        <span className="logo-text">
          Stack<em>loria</em>
        </span>
      </div>
      <h1>Admin sign in</h1>

      {configured ? (
        <>
          <p className="adm-login-sub">
            Sign in with the admin account to manage posts.
          </p>
          <form onSubmit={onSubmit} className="adm-form">
            <label className="adm-field">
              <span>Email</span>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label className="adm-field">
              <span>Password</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
              />
            </label>
            {error && <p className="adm-error">{error}</p>}
            <button
              type="submit"
              className="btn btn-gold adm-login-btn"
              disabled={busy}
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </>
      ) : (
        <p className="adm-login-sub">
          The admin panel is not switched on yet. Connect the site to Supabase
          first — the steps are in the <strong>ADMIN-SETUP.md</strong> file in
          the project folder. Once that is done, this page becomes the sign-in
          screen.
        </p>
      )}

      <Link className="adm-login-back" href="/">
        ← Back to the site
      </Link>
    </div>
  );
}
