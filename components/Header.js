"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "../lib/site";

export function LogoMark() {
  return (
    <span className="logo-mark">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 4.8v14.4c0 .9 1 1.5 1.8 1L20 13a1.2 1.2 0 0 0 0-2L8.8 3.9C8 3.4 7 4 7 4.8Z"
          fill="#10182e"
        />
      </svg>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const isActive = (item) => {
    if (item.slug === "latest") return pathname === "/" || pathname === "/category/latest";
    return pathname === item.href || pathname.startsWith(item.href + "/");
  };

  return (
    <header className="site-header">
      <div className="container header-in">
        <Link className="logo" href="/">
          <LogoMark />
          <span className="logo-text">
            Render<em>Wire</em>
          </span>
        </Link>
        <nav className="main-nav">
          {NAV.map((item) => (
            <Link key={item.slug} href={item.href} className={isActive(item) ? "active" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="icon-btn" href="/category/latest" title="Search" aria-label="Search">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="M16 16 21 21" />
            </svg>
          </Link>
          <Link className="btn btn-gold" href="/#newsletter">
            Subscribe free
          </Link>
        </div>
      </div>
      <div className="ticker">
        <div className="container">
          <span className="tlabel">TRENDING NOW</span>
          <span>
            <b>Descript&apos;s new AI co-editor</b> — our first test
          </span>
          <span className="sep">•</span>
          <span>
            Opus Clip price rise: <b>5 alternatives ranked</b>
          </span>
          <span className="sep">•</span>
          <span>
            Caption accuracy chart <b>updated for Nov 2026</b>
          </span>
          <span className="sep">•</span>
          <span>
            <b>9 thumbnail tools</b> that are still truly free
          </span>
        </div>
      </div>
    </header>
  );
}
