"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogoMark, Wordmark } from "../../components/Header";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [state, setState] = useState("checking"); // checking | ready
  const [siteName, setSiteName] = useState("Stackloria");
  const [usingDefaultPassword, setUsingDefaultPassword] = useState(false);

  // The admin has its own chrome — hide the public site header/footer.
  useEffect(() => {
    document.body.classList.add("adm-mode");
    return () => document.body.classList.remove("adm-mode");
  }, []);

  useEffect(() => {
    if (isLoginPage) return;
    let active = true;
    fetch("/api/admin/session")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.authed) {
          setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
          setState("ready");
        } else {
          router.replace("/admin/login");
        }
      })
      .catch(() => {
        if (active) router.replace("/admin/login");
      });
    return () => {
      active = false;
    };
  }, [isLoginPage, router]);

  useEffect(() => {
    if (isLoginPage || state !== "ready") return;
    let active = true;
    fetch("/api/admin/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.settings?.siteName) {
          setSiteName(data.settings.siteName);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isLoginPage, state, pathname]);

  async function signOut() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    router.replace("/admin/login");
    router.refresh();
  }

  if (isLoginPage) {
    return <div className="adm-login-wrap">{children}</div>;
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
    if (key === "settings") return pathname === "/admin/settings" ? "on" : "";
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
          <Wordmark name={siteName} />
          <LogoMark />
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
          <Link href="/admin/settings" className={navClass("settings")}>
            Site Settings
          </Link>
          <Link href="/">View Site ↗</Link>
        </nav>

        <div className="adm-side-user">
          {usingDefaultPassword && (
            <span className="adm-user-email">
              Default password in use — set ADMIN_PASSWORD in Vercel to change
              it.
            </span>
          )}
          <span className="adm-user-email">Signed in as Admin</span>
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
