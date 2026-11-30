"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE_NAME, wordmarkParts } from "../lib/site";

export function Wordmark({ name }) {
  const parts = wordmarkParts(name || SITE_NAME);
  return (
    <span className="logo-text">
      {parts.head}
      {parts.tail ? <em>{parts.tail}</em> : null}
    </span>
  );
}

export function LogoMark() {
  return (
    <span className="logo-mark">
      <svg width="22" height="28" viewBox="8 3 48 60" fill="none" aria-hidden="true">
        <g fill="#C8102E">
          <path d="M32 8a15 15 0 0 1 8.8 27.2c-1.8 1.3-3.2 3.1-3.2 5.5v1.1H26.4v-1.1c0-2.4-1.4-4.2-3.2-5.5A15 15 0 0 1 32 8Z" />
          <rect x="25" y="44.6" width="14" height="3.8" rx="1.9" />
          <rect x="27" y="50.6" width="10" height="3.8" rx="1.9" />
          <circle cx="32" cy="57.6" r="2.1" />
        </g>
      </svg>
    </span>
  );
}

export default function Header({ siteName }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (item) => {
    if (item.slug === "latest") return pathname === "/" || pathname === "/category/latest";
    return pathname === item.href || pathname.startsWith(item.href + "/");
  };

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container header-in">
        <Link className="logo" href="/">
          <Wordmark name={siteName} />
          <LogoMark />
        </Link>
        <nav className="main-nav" aria-label="Main">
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
          <Link className="btn btn-blue subscribe-btn" href="/#newsletter">
            Subscribe free
          </Link>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
          {NAV.map((item) => (
            <Link key={item.slug} href={item.href} className={isActive(item) ? "active" : undefined}>
              {item.label}
            </Link>
          ))}
          <Link href="/#newsletter" className="mobile-nav-sub">
            Subscribe free — the Sunday Toolkit
          </Link>
        </nav>
      )}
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
