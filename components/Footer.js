import Link from "next/link";
import { LogoMark, Wordmark } from "./Header";
import { getSettings } from "../lib/admin-store";

export default async function Footer() {
  const settings = await getSettings();
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div>
            <Link className="logo" href="/">
              <Wordmark name={settings.siteName} />
              <LogoMark />
            </Link>
            <p className="foot-about">
              Independent reviews and comparisons of AI tools for video creators and freelancers,
              researched from official documentation, pricing pages and real-world reports.
            </p>
            <div className="socials">
              <span aria-label="X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                  <path d="M17.7 3H21l-7.3 8.3L22.2 21h-6.7l-5.2-6.3L4.4 21H1l7.8-8.9L1.5 3h6.9l4.7 5.7L17.7 3Zm-1.2 16h1.9L6.5 4.9H4.5L16.5 19Z" />
                </svg>
              </span>
              <span aria-label="YouTube">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="#fff">
                  <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22.4 12 31 31 0 0 0 22 8.2ZM10 15V9l5.2 3L10 15Z" />
                </svg>
              </span>
              <span aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1.3" fill="#fff" stroke="none" />
                </svg>
              </span>
              <span aria-label="TikTok">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                  <path d="M16.6 3c.4 2.3-.4 3.9-1.9 5 .7.1 1.5-.1 2.2-.5-.4 1.5-1.3 2.6-2.7 3.2.1 2.5-1.1 5.4-3.6 6.4-1.9.8-4 .3-5.4-1 .8.1 1.7 0 2.4-.4-1.7-.6-2.8-2-2.9-3.8.5.3 1 .4 1.6.4C4.4 11.1 3.7 9.4 4 7.8c1.9 2.3 4.6 3.7 7.5 3.9C11.2 8.5 13 5.6 16.6 3z" />
                </svg>
              </span>
            </div>
          </div>
          <div>
            <h5>Categories</h5>
            <ul>
              <li><Link href="/category/reviews">Reviews</Link></li>
              <li><Link href="/category/comparisons">Comparisons</Link></li>
              <li><Link href="/category/tutorials">Tutorials</Link></li>
              <li><Link href="/category/free-tools">Free Tools</Link></li>
              <li><Link href="/category/latest">Latest</Link></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/about#how-we-test">How we compare</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/affiliate-disclosure">Affiliate Disclosure</Link></li>
            </ul>
          </div>
          <div className="foot-news">
            <h5>Get the Sunday Toolkit</h5>
            <p>The week&apos;s best AI tools for creators, compared — in your inbox every Sunday morning.</p>
            <form className="row" action="/#newsletter">
              <input type="email" placeholder="Email address" aria-label="Email address" />
              <button type="submit">Join</button>
            </form>
          </div>
        </div>
        <div className="foot-bar">
          <span>© 2026 {settings.siteName}. All rights reserved.</span>
          <span>Some links are affiliate links — they never change our scores.</span>
          <span className="right">Made for creators, by creators.</span>
        </div>
      </div>
    </footer>
  );
}
