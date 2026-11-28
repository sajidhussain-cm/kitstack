import ToolsDirectory from "../../components/ToolsDirectory";
import { SITE_URL } from "../../lib/site";
import { TOOLS } from "../../lib/tools";

export const metadata = {
  title: "AI Tools Directory — Every Tool We Cover, Rated",
  description:
    "Browse the AI tools Stackloria covers for video creators and freelancers: search, filter by category and pricing, and see our editorial rating for every tool.",
  alternates: { canonical: `${SITE_URL}/tools` },
  openGraph: {
    title: "AI Tools Directory | Stackloria",
    description:
      "Every AI tool we cover for creators and freelancers — searchable, filterable, and rated in the open.",
    url: `${SITE_URL}/tools`,
    siteName: "Stackloria",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Stackloria" }],
  },
};

export default async function ToolsPage({ searchParams }) {
  const params = (await searchParams) || {};
  const initialQuery = typeof params.q === "string" ? params.q : "";
  const initialCategory = typeof params.c === "string" ? params.c : "all";
  return (
    <div className="container">
      <section className="tools-hero">
        <span className="kicker">The directory</span>
        <h1>
          Explore {TOOLS.length} AI tools for creators, <em>rated honestly</em>
        </h1>
        <p>
          Every tool our reviews and comparisons cover — video editing, voice, captions,
          design, writing and podcasting. Ratings are our editorial ratings from the
          articles themselves, never paid placements.
        </p>
      </section>
      <ToolsDirectory initialQuery={initialQuery} initialCategory={initialCategory} />
      <p className="tools-note">
        Some “View Tool” links are affiliate links — they never change a rating. Read our{" "}
        <a href="/affiliate-disclosure">affiliate disclosure</a>. Prices and plans checked
        Nov 2026; confirm the current tier before you pay.
      </p>
    </div>
  );
}
