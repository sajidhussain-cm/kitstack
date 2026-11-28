import Link from "next/link";
import { getAllPosts, getFeaturedPost, getTallPosts } from "../lib/posts";
import { PostCard, TallCard, Avatar } from "../components/Cards";
import NewsletterBox from "../components/NewsletterBox";

const LATEST_UPDATES = [
  {
    title: "Descript's AI co-editor: our first hands-on test",
    when: "2 hours ago",
    image: "/img/editing-timeline.jpg",
    alt: "Editing timeline",
    slug: "descript-revisited",
  },
  {
    title: "CapCut just made auto-captions free again — what changed",
    when: "5 hours ago",
    image: "/img/phone-setup.jpg",
    alt: "Phone setup",
    slug: "ai-caption-tools-ranked-by-accuracy",
  },
  {
    title: "Runway Gen-4.5 is out: is the upgrade worth it?",
    when: "Yesterday",
    image: "/img/gear-flatlay.jpg",
    alt: "Camera gear",
    slug: "runway-gen-4-tutorial",
  },
  {
    title: "Ideogram 3.0 for thumbnails: first impressions",
    when: "Yesterday",
    image: "/img/tablet-sketch.jpg",
    alt: "Tablet sketching",
    slug: "free-ai-thumbnail-tools-no-watermark",
  },
];

const TOP5 = [
  { title: "We Tested 7 AI Video Editors on Real Client Work", reads: "52.1k reads", slug: "we-tested-7-ai-video-editors" },
  { title: "ElevenLabs vs Murf: the blind voice test", reads: "44.7k reads", slug: "elevenlabs-vs-murf" },
  { title: "9 free thumbnail tools, zero watermarks", reads: "38.3k reads", slug: "free-ai-thumbnail-tools-no-watermark" },
  { title: "Caption tools ranked by real accuracy", reads: "31.5k reads", slug: "ai-caption-tools-ranked-by-accuracy" },
  { title: "ChatGPT vs Claude for video scripts", reads: "27.9k reads", slug: "chatgpt-vs-claude-video-scripts" },
];

const TAGS = [
  "#video-editing", "#voice-over", "#captions", "#thumbnails", "#shorts",
  "#podcasting", "#free-tools", "#scriptwriting", "#b-roll", "#pricing",
];

const FILTERS = [
  { label: "All", href: null },
  { label: "Reviews", href: "/category/reviews" },
  { label: "Comparisons", href: "/category/comparisons" },
  { label: "Tutorials", href: "/category/tutorials" },
  { label: "Free Tools", href: "/category/free-tools" },
  { label: "Alternatives", href: "/category/comparisons" },
];

export const revalidate = 60;

export default async function HomePage() {
  const featured = await getFeaturedPost();
  const tall = await getTallPosts();
  const grid = (await getAllPosts()).filter((p) => p.slug !== featured.slug).slice(0, 6);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-img" src={featured.image} alt={featured.imageAlt || ""} />
        <div className="container hero-in">
          <span className="chip gold">★ Featured Review · Video Editing</span>
          <h1>
            <Link href={`/posts/${featured.slug}`}>{featured.title}</Link>
          </h1>
          <p>{featured.excerpt}</p>
          <div className="hero-cta">
            <Link className="btn btn-gold" href={`/posts/${featured.slug}`}>
              Read the full test →
            </Link>
            <span className="note">Winner scored 9.2 / 10 · Prices checked Nov 2026</span>
          </div>
          <div className="meta">
            <Avatar post={featured} />
            <span className="aname">{featured.author}</span>
            <span>· {featured.authorRole}</span>
            <span>·</span>
            <span>{featured.displayDate}</span>
            <span>·</span>
            <span>{featured.readTime}</span>
          </div>
        </div>
      </section>

      <div className="container">
        {/* ================= STEPS ================= */}
        <div className="steps">
          <div className="step">
            <span className="num">01</span>
            <div>
              <h4>We buy every tool</h4>
              <p>No review units, no sponsored placements. If a tool is on this site, we paid for it.</p>
            </div>
          </div>
          <div className="step">
            <span className="num">02</span>
            <div>
              <h4>We test on real jobs</h4>
              <p>Paid client work with real deadlines — not the polished demos from launch videos.</p>
            </div>
          </div>
          <div className="step">
            <span className="num">03</span>
            <div>
              <h4>We publish the numbers</h4>
              <p>Timings, error counts and scores, all on the page. Vendors don&apos;t get to preview verdicts.</p>
            </div>
          </div>
        </div>

        {/* ================= TALL CARDS ================= */}
        <section className="section">
          <div className="section-head">
            <div>
              <span className="kicker">Start here</span>
              <h2>Most-read guides this week</h2>
            </div>
            <Link href="/category/latest">All guides →</Link>
          </div>
          <div className="tall-row">
            {tall.map((post) => (
              <TallCard key={post.slug} post={post} />
            ))}
          </div>
        </section>

        {/* ================= MAIN + RAIL ================= */}
        <div className="layout">
          <main>
            <div className="section-head" style={{ marginBottom: 18 }}>
              <div>
                <span className="kicker">The latest</span>
                <h2>Fresh off the wire</h2>
              </div>
              <Link href="/category/latest">View all →</Link>
            </div>
            <div className="filter-row">
              {FILTERS.map((f) =>
                f.href ? (
                  <Link key={f.label} href={f.href}>
                    {f.label}
                  </Link>
                ) : (
                  <span key={f.label} className="on">
                    {f.label}
                  </span>
                )
              )}
            </div>

            <div className="grid">
              {grid.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>

            <div className="load-row">
              <Link className="btn btn-outline" href="/category/latest">
                Load more stories ↓
              </Link>
            </div>
          </main>

          {/* ================= RAIL ================= */}
          <aside>
            <div className="rail-box">
              <h4>
                <span className="pulse"></span>Latest updates
              </h4>
              {LATEST_UPDATES.map((item) => (
                <div className="latest-item" key={item.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.alt} />
                  <div>
                    <h5>
                      <Link href={`/posts/${item.slug}`}>{item.title}</Link>
                    </h5>
                    <p className="when">{item.when}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rail-box">
              <h4>Top 5 this week</h4>
              {TOP5.map((item, idx) => (
                <div className="rank-item" key={item.slug}>
                  <span className="rk">{idx + 1}</span>
                  <div>
                    <h5>
                      <Link href={`/posts/${item.slug}`}>{item.title}</Link>
                    </h5>
                    <p className="tmeta">{item.reads}</p>
                  </div>
                </div>
              ))}
            </div>

            <NewsletterBox />

            <div className="rail-box">
              <h4>Popular tags</h4>
              <div className="tags">
                {TAGS.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
