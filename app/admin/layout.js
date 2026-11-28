"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import { isSupabaseConfigured } from "../../lib/supabase/config";
import { LogoMark } from "../../components/Header";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";
  const configured = isSupabaseConfigured();

  const [state, setState] = useState("checking"); // checking | ready | signed-out
  const [email, setEmail] = useState("");

  // The admin has its own chrome — hide the public site header/footer.
  useEffect(() => {
    document.body.classList.add("adm-mode");
    return () => document.body.classList.remove("adm-mode");
  }, []);

  useEffect(() => {
    if (isLoginPage || !configured) return;
    const supabase = getSupabaseBrowserClient();
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data.session) {
        setEmail(data.session.user.email || "");
        setState("ready");
      } else {
        setState("signed-out");
        router.replace("/admin/login");
      }
    });
    return () => {
      active = false;
    };
  }, [isLoginPage, configured, router]);

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (isLoginPage) {
    return <div className="adm-login-wrap">{children}</div>;
  }

  if (!configured) {
    return (
      <div className="adm-shell">
        <div className="adm-main">
          <div className="adm-notice">
            <h1>The admin panel is not switched on yet</h1>
            <p>
              This site is still running on its local post files. To turn the
              admin panel on, connect the site to Supabase — the steps are in
              the <strong>ADMIN-SETUP.md</strong> file in the project folder.
              It takes about ten minutes and only has to be done once.
            </p>
            <Link className="btn btn-gold" href="/">
              ← Back to the site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (state !== "ready") {
    return (
      <div className="adm-shell">
        <div className="adm-main">
          <p className="adm-loading">Loading the admin panel…</p>
        </div>
      </div>
    );
  }

  const navClass = (key) => {
    if (key === "dashboard") return pathname === "/admin" ? "on" : "";
    if (key === "new") return pathname === "/admin/posts/new" ? "on" : "";
    // posts: the list and the edit screens
    return pathname === "/admin/posts" ||
      (pathname.startsWith("/admin/posts/") && pathname !== "/admin/posts/new")
      ? "on"
      : "";
  };

  return (
    <div className="adm-shell">
      <aside className="adm-sidebar">
        <Link href="/admin" className="adm-brand">
          <LogoMark />
          <span className="logo-text">
            Stack<em>loria</em>
          </span>
        </Link>
        <span className="adm-brand-tag">Admin</span>

        <nav className="adm-side-nav">
          <Link href="/admin" className={navClass("dashboard")}>
            Dashboard
          </Link>
          <Link href="/admin/posts" className={navClass("posts")}>
            Posts
          </Link>
          <Link href="/admin/posts/new" className={navClass("new")}>
            New Post
          </Link>
          <Link href="/">View Site ↗</Link>
        </nav>

        <div className="adm-side-user">
          <span className="adm-user-email">{email}</span>
          <button type="button" className="adm-signout" onClick={signOut}>
            Logout
          </button>
        </div>
      </aside>

      <div className="adm-content">
        <div className="adm-main">{children}</div>
      </div>
    </div>
  );
}
