import Link from "next/link";
import { getAllPosts, getFeaturedPost, getTallPosts } from "../lib/posts";
import { PostCard, TallCard, Avatar } from "../components/Cards";
import NewsletterBox from "../components/NewsletterBox";

const LATEST_UPDATES = [
  {
    title: "Descript's AI co-editor, explained",
    when: "Review · Nov 2026",
    image: "/img/editing-timeline.jpg",
    alt: "Editing timeline",
    slug: "descript-revisited",
  },
  {
    title: "6 caption tools compared: which need the least fixing?",
    when: "Review · Nov 2026",
    image: "/img/phone-setup.jpg",
    alt: "Phone setup",
    slug: "ai-caption-tools-ranked-by-accuracy",
  },
  {
    title: "Runway Gen-4 tutorial: your first AI B-roll, step by step",
    when: "Tutorial · Nov 2026",
    image: "/img/gear-flatlay.jpg",
    alt: "Camera gear",
    slug: "runway-gen-4-tutorial",
  },
  {
    title: "9 free thumbnail tools that don't watermark your work",
    when: "Guide · Nov 2026",
    image: "/img/tablet-sketch.jpg",
    alt: "Tablet sketching",
    slug: "free-ai-thumbnail-tools-no-watermark",
  },
];

const TOP5 = [
  { title: "7 AI video editors compared", reads: "Editor's pick", slug: "we-tested-7-ai-video-editors" },
  { title: "ElevenLabs vs Murf: which voice sounds human?", reads: "Comparison", slug: "elevenlabs-vs-murf" },
  { title: "9 free thumbnail tools, zero watermarks", reads: "Free tools guide", slug: "free-ai-thumbnail-tools-no-watermark" },
  { title: "Caption tools ranked: which need the least fixing?", reads: "Review", slug: "ai-caption-tools-ranked-by-accuracy" },
  { title: "ChatGPT vs Claude for video scripts", reads: "Comparison", slug: "chatgpt-vs-claude-video-scripts" },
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
              Read the full comparison →
            </Link>
            <span className="note">Our rating: 9.2 / 10 for the winner · Prices checked Nov 2026</span>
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
              <h4>We research every tool</h4>
              <p>Official documentation, pricing pages and changelogs — checked directly, never copied from a press release.</p>
            </div>
          </div>
          <div className="step">
            <span className="num">02</span>
            <div>
              <h4>We compare on real workflows</h4>
              <p>The jobs creators actually do — rough cuts, captions, voice-over, clips — not the polished demos from launch videos.</p>
            </div>
          </div>
          <div className="step">
            <span className="num">03</span>
            <div>
              <h4>We show our working</h4>
              <p>Pros, cons, prices and our editorial rating, all on the page. Vendors don&apos;t get to preview verdicts.</p>
            </div>
          </div>
        </div>

        {/* ================= TOOLS DIRECTORY TEASER ================= */}
        <section className="tools-strip">
          <div className="tools-strip-in">
            <div>
              <span className="kicker">The directory</span>
              <h2>Every tool we cover, in one searchable list</h2>
              <p>
                Video editors, voice tools, caption apps, thumbnail makers and more — each
                with our editorial rating and its real pricing type.
              </p>
            </div>
            <Link className="btn btn-gold" href="/tools">
              Browse the Tools Directory →
            </Link>
          </div>
        </section>

        {/* ================= TALL CARDS ================= */}
        <section className="section">
          <div className="section-head">
            <div>
              <span className="kicker">Start here</span>
              <h2>Essential guides</h2>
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
              <h4>Editor's picks</h4>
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
