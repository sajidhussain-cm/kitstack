import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryPosts, SITE_URL } from "../../../lib/posts";
import { PostCard } from "../../../components/Cards";

const DESCRIPTIONS = {
  reviews:
    "Every review starts the same way: official documentation, published pricing and real-world reports, weighed into an honest editorial rating. No sponsored scores.",
  comparisons:
    "Head-to-head comparisons on the same jobs, the same criteria and the same pricing checks — so the only variable is the tool.",
  tutorials:
    "Step-by-step workflows for the jobs creators actually ship: B-roll, clipping, repurposing and the business of freelance video work.",
  "free-tools":
    "Free tiers judged at export time, where the watermarks hide. If a tool is listed here, the free plan is genuinely usable.",
  latest:
    "Everything new on Stackloria — reviews, comparisons, tutorials and free-tool finds, in the order we published them.",
};

export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const cat = CATEGORIES[params.slug];
  if (!cat) return {};
  return {
    title: `${cat.label} — AI Tools for Creators`,
    description: DESCRIPTIONS[params.slug],
    openGraph: {
      title: `${cat.label} | Stackloria`,
      description: DESCRIPTIONS[params.slug],
      url: `${SITE_URL}/category/${params.slug}`,
      siteName: "Stackloria",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Stackloria" }],
    },
  };
}

export const revalidate = 60;

export default async function CategoryPage({ params }) {
  const cat = CATEGORIES[params.slug];
  if (!cat) notFound();
  const posts = await getCategoryPosts(params.slug);

  return (
    <div className="container">
      <div className="cat-head">
        <span className="kicker">Category</span>
        <h1>{cat.label}</h1>
        <p>{DESCRIPTIONS[params.slug]}</p>
      </div>
      {posts.length === 0 ? (
        <p className="cat-empty">Nothing here yet — the next test is already on the bench.</p>
      ) : (
        <div className="cat-grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
