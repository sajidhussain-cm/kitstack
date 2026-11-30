import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost, getRelatedPosts, SITE_URL } from "../../../lib/posts";
import { PostCard, Avatar } from "../../../components/Cards";
import { CompareHighlights, ReviewSummary } from "../../../components/ReviewBlocks";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  if (!post) return {};
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    alternates: {
      canonical: `${SITE_URL}/posts/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      url: `${SITE_URL}/posts/${post.slug}`,
      siteName: "Stackloria",
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt || post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: [post.image],
    },
  };
}

export default async function PostPage({ params }) {
  const post = await getPost(params.slug);
  if (!post) notFound();
  const related = await getRelatedPosts(post, 3);

  const url = `${SITE_URL}/posts/${post.slug}`;
  const imageUrl = post.image?.startsWith("http") ? post.image : `${SITE_URL}${post.image}`;
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: imageUrl,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Sajid Hussain",
      jobTitle: "Founder & Editor",
    },
    publisher: {
      "@type": "Organization",
      name: "Stackloria",
      url: SITE_URL,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: post.categoryLabel,
        item: `${SITE_URL}/category/${post.category}`,
      },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="article-head">
        <span className={`chip ${post.chip}`}>{post.categoryLabel}</span>
        <h1>{post.title}</h1>
        <p className="standfirst">{post.excerpt}</p>
        <div className="article-meta">
          <Avatar post={post} />
          <span className="aname">{post.author}</span>
          <span>· {post.authorRole}</span>
          <span>·</span>
          <span>{post.displayDate}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
      </div>

      <div className="article-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt={post.imageAlt || ""} />
      </div>

      <CompareHighlights post={post} />
      <ReviewSummary post={post} />

      <div className="article-body" dangerouslySetInnerHTML={{ __html: post.html }} />

      {(post.score || post.verdict) && (
        <div className="verdict-box">
          <div className="verdict-in">
            {post.score && (
              <div className="verdict-score">
                <div className="of">Our rating</div>
                <div className="score">{post.score}</div>
                <div className="of">out of 10</div>
              </div>
            )}
            <div>
              <h3>Our verdict</h3>
              <p>{post.verdict}</p>
              <p style={{ marginTop: 8, fontSize: 13, fontWeight: 700 }}>
                Prices checked Nov 2026 · Editorial ratings — never sponsored
              </p>
            </div>
          </div>
        </div>
      )}

      {post.affiliate && (
        <div className="disclosure">
          <p className="disclosure-in">
            <strong>A quick note on links:</strong> some links in this article are affiliate links.
            If you buy through them, Stackloria may earn a commission at no extra cost to you. It
            never changes a score or a verdict — read our full{" "}
            <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
          </p>
        </div>
      )}

      <section className="author-card" aria-label="About the author">
        <Avatar post={post} size={56} />
        <div className="author-card-body">
          <span className="author-kicker">Written by</span>
          <h3>{post.author}</h3>
          <p>
            {post.authorRole} of Stackloria. Every article here is researched from official
            documentation, published pricing and real-world reports — then rated in the open,
            never sponsored. <Link href="/about#how-we-test">How we compare tools →</Link>
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related">
          <div className="section-head">
            <div>
              <span className="kicker">Keep reading</span>
              <h2>Related stories</h2>
            </div>
            <Link href="/category/latest">View all →</Link>
          </div>
          <div className="related-grid">
            {related.map((rel) => (
              <PostCard key={rel.slug} post={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
