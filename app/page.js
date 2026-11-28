import Link from "next/link";
import { getAllPosts, getTallPosts } from "../lib/posts";
import { TOOLS, TOOL_CATEGORIES, toolInitials } from "../lib/tools";
import { PostCard, TallCard } from "../components/Cards";
import ToolCard from "../components/ToolCard";
import { Stars } from "../components/ReviewBlocks";
import NewsletterBox from "../components/NewsletterBox";

export const revalidate = 60;

const HERO_CHIPS = [
  { label: "Video Editing", href: "/tools?c=video" },
  { label: "Voice & Audio", href: "/tools?c=voice" },
  { label: "Captions", href: "/tools?c=captions" },
  { label: "Thumbnails & Design", href: "/tools?c=design" },
  { label: "Writing & Scripts", href: "/tools?c=writing" },
  { label: "Podcast", href: "/tools?c=podcast" },
  { label: "Free Tools", href: "/tools?c=free" },
];

const FEATURED_TOOL_NAMES = [
  "Descript",
  "ElevenLabs",
  "CapCut",
  "DaVinci Resolve",
  "Midjourney",
  "Canva",
  "Opus Clip",
  "Captions",
  "Claude",
  "Runway",
  "Riverside",
  "Submagic",
];

const CATEGORY_CARDS = [
  {
    slug: "reviews",
    label: "Reviews",
    href: "/category/reviews",
    blurb: "One tool at a time, rated in the open — strengths, weak spots and the real price.",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" />
      </svg>
    ),
  },
  {
    slug: "comparisons",
    label: "Comparisons",
    href: "/category/comparisons",
    blurb: "Head-to-head matchups on the same jobs, with a clear winner for each use case.",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M8 3v18M16 3v18M3 8h5M3 16h5M16 8h5M16 16h5" />
      </svg>
    ),
  },
  {
    slug: "tutorials",
    label: "Tutorials",
    href: "/category/tutorials",
    blurb: "Step-by-step workflows you can follow along with, from first click to final export.",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 4.8v14.4c0 .9 1 1.5 1.8 1L20 13a1.2 1.2 0 0 0 0-2L8.8 3.9C8 3.4 7 4 7 4.8Z" />
      </svg>
    ),
  },
  {
    slug: "free-tools",
    label: "Free Tools",
    href: "/category/free-tools",
    blurb: "Tools that cost nothing — or have a free tier genuinely worth using. No watermark traps.",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
        <circle cx="7.5" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    slug: "latest",
    label: "Latest",
    href: "/category/latest",
    blurb: "Everything new on Stackloria, newest first — reviews, comparisons and guides.",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
    ),
  },
];

export default async function HomePage() {
  const tall = await getTallPosts();
  const latest = (await getAllPosts()).slice(0, 6);
  const featuredTools = FEATURED_TOOL_NAMES.map((name) =>
    TOOLS.find((t) => t.name === name)
  ).filter(Boolean);
  const topTools = [...TOOLS].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="home-hero">
        <div className="container">
          <div className="home-hero-in">
            <div className="home-hero-grid">
              <div className="home-hero-main">
                <span className="kicker">The AI tools directory for creators</span>
                <h1>
                  Find the right AI tool for the job — <em>without the hype.</em>
                </h1>
                <p className="lede">
                  Search {TOOLS.length} AI tools for video editing, voice, captions, design and
                  writing. Every one carries our editorial rating and its real pricing type —
                  researched from official documentation and pricing pages, never paid placements.
                </p>
                <form className="hero-search" action="/tools" method="get" role="search">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <circle cx="10.8" cy="10.8" r="6.8" />
                    <path d="M16 16 21 21" />
                  </svg>
                  <input
                    type="search"
                    name="q"
                    placeholder="Search tools — try “captions”, “voice”, “thumbnails”…"
                    aria-label="Search the tools directory"
                  />
                  <button type="submit">Search tools</button>
                </form>
                <div className="hero-chips">
                  <span className="hc-label">Popular:</span>
                  {HERO_CHIPS.map((chip) => (
                    <Link key={chip.href} href={chip.href}>
                      {chip.label}
                    </Link>
                  ))}
                </div>
                <p className="hero-note">
                  <b>How we rate:</b> we research every tool, compare it on real creator
                  workflows, and publish the pros, cons and price alongside the score.
                </p>
              </div>
              <aside className="hero-panel" aria-label="Top rated tools">
                <h2 className="hero-panel-title">Top rated by our editors</h2>
                <div className="hero-panel-list">
                  {topTools.map((tool) => (
                    <a
                      className="hero-panel-row"
                      key={tool.name}
                      href={tool.url}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                    >
                      <span className="tool-tile" style={{ background: tool.color }}>
                        {toolInitials(tool.name)}
                      </span>
                      <span className="hero-panel-meta">
                        <span className="hero-panel-name">{tool.name}</span>
                        <span className="hero-panel-cat">
                          {TOOL_CATEGORIES.find((c) => c.slug === tool.category)?.label}
                        </span>
                      </span>
                      <span className="hero-panel-score">
                        <Stars rating={tool.rating} size={13} />
                        <span className="hero-panel-num">{tool.rating.toFixed(1)}</span>
                      </span>
                      <span className={`tool-badge ${tool.pricing.toLowerCase()}`}>
                        {tool.pricing}
                      </span>
                    </a>
                  ))}
                </div>
                <Link className="hero-panel-more" href="/tools">
                  Browse all {TOOLS.length} tools →
                </Link>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* ================= FEATURED TOOLS ================= */}
        <section className="section">
          <div className="section-head">
            <div>
              <span className="kicker">Start with the best</span>
              <h2>Featured tools</h2>
            </div>
            <Link href="/tools">Browse all {TOOLS.length} tools →</Link>
          </div>
          <div className="tools-grid">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>
        </section>

        {/* ================= TRENDING ================= */}
        <section className="section">
          <div className="section-head">
            <div>
              <span className="kicker">On the site now</span>
              <h2>Trending guides</h2>
            </div>
            <Link href="/category/latest">All guides →</Link>
          </div>
          <div className="tall-row">
            {tall.map((post) => (
              <TallCard key={post.slug} post={post} />
            ))}
          </div>
        </section>

        {/* ================= LATEST ARTICLES ================= */}
        <section className="section">
          <div className="section-head">
            <div>
              <span className="kicker">Fresh off the wire</span>
              <h2>Latest articles</h2>
            </div>
            <Link href="/category/latest">View all →</Link>
          </div>
          <div className="cat-grid" style={{ paddingTop: 0 }}>
            {latest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>

        {/* ================= CATEGORIES ================= */}
        <section className="section">
          <div className="section-head">
            <div>
              <span className="kicker">Dig deeper</span>
              <h2>Browse by category</h2>
            </div>
          </div>
          <div className="cat-cards">
            {CATEGORY_CARDS.map((cat) => (
              <Link className="cat-card" key={cat.slug} href={cat.href}>
                <span className="cc-top">
                  <span className="cc-ic">{cat.icon}</span>
                </span>
                <h3>{cat.label}</h3>
                <p>{cat.blurb}</p>
                <span className="cc-link">Browse {cat.label} →</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ================= NEWSLETTER ================= */}
        <div className="home-news">
          <NewsletterBox />
        </div>
      </div>
    </>
  );
}
