import Link from "next/link";
import { SITE_URL } from "../../lib/posts";

export const metadata = {
  title: "Affiliate Disclosure",
  description:
    "How Stackloria earns money from affiliate links — and the rules that keep commissions from ever changing a score or a verdict.",
  openGraph: {
    title: "Affiliate Disclosure | Stackloria",
    description: "How affiliate links work on Stackloria, and why they never change our scores.",
    url: `${SITE_URL}/affiliate-disclosure`,
    siteName: "Stackloria",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Stackloria" }],
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <>
      <div className="page-head">
        <span className="kicker">Transparency</span>
        <h1>Affiliate Disclosure</h1>
        <p>Last updated: November 28, 2026.</p>
      </div>
      <div className="prose">
        <p>
          Stackloria is reader-supported. Some links on this site — in reviews, comparisons and
          tutorials — are affiliate links. If you click one and buy a subscription or product, the
          merchant may pay us a commission. It costs you nothing extra: you pay the same price you
          would pay going direct, and sometimes less when a merchant runs a reader offer.
        </p>
        <h2>The rules commissions can never break</h2>
        <ul>
          <li>
            <strong>Scores come first, links second.</strong> Every verdict and score is decided
            from our research and editorial judgement before any affiliate link is added to the page.
          </li>
          <li>
            <strong>No paid coverage.</strong> We do not accept payment or free licences in exchange
            for a review, a score, or a place in a ranking.
          </li>
          <li>
            <strong>No paid placement.</strong> A vendor cannot pay to appear in a ranking, to move
            up one, or to see a review before it is published.
          </li>
          <li>
            <strong>Losers keep their links off.</strong> If a tool scores badly, we say so — and
            we do not soften a verdict because a programme pays well.
          </li>
          <li>
            <strong>Prices are checked, not copied.</strong> Prices in articles are checked against
            the merchant&apos;s site on the date shown on the page, and updated when readers or our
            re-tests catch a change.
          </li>
        </ul>
        <h2>How to spot an affiliate link</h2>
        <p>
          Articles that contain affiliate links carry a short disclosure note near the verdict, and
          this page is linked from every article and from the footer. If you would rather not use
          an affiliate link, you can always search for the tool by name and buy direct — our
          verdict stays the same either way.
        </p>
        <h2>Questions</h2>
        <p>
          If you think a commercial relationship has influenced a review, we want to hear it.
          Write to us through the <Link href="/contact">contact page</Link> and we will publish a
          correction if you are right.
        </p>
      </div>
    </>
  );
}
