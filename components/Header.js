"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "../lib/site";

export function LogoMark() {
  return (
    <span className="logo-mark">
      <svg width="21" height="21" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M32 11a13.5 13.5 0 0 1 7.9 24.5c-1.6 1.2-2.9 2.8-2.9 5v1H27v-1c0-2.2-1.3-3.8-2.9-5A13.5 13.5 0 0 1 32 11Z"
          fill="#FAF6EF"
        />
        <path
          d="M28.2 31.5 30.8 24l2.4 4.6 2.4-4.6 2.6 7.5"
          stroke="#C8102E"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="26" y="44" width="12" height="3.4" rx="1.7" fill="#FAF6EF" opacity=".85" />
        <rect x="27.8" y="49.4" width="8.4" height="3.4" rx="1.7" fill="#FAF6EF" opacity=".85" />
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
            Stack<em>loria</em>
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
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="M16 16 21 21" />
            </svg>
          </Link>
          <Link className="btn btn-blue" href="/#newsletter">
            Subscribe free
          </Link>
        </div>
      </div>
      <div className="ticker">
        <div className="container">
          <span className="tlabel">TRENDING NOW</span>
          <span>
            <b>Descript&apos;s new AI co-editor</b> — what changed
          </span>
          <span className="sep">•</span>
          <span>
            Opus Clip price rise: <b>5 alternatives ranked</b>
          </span>
          <span className="sep">•</span>
          <span>
            Caption tools compared <b>for Nov 2026</b>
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
