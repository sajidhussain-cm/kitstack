import { SITE_URL } from "../../lib/posts";

export const metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply when you read Stackloria, join the newsletter or use our tool comparisons — in plain English.",
  openGraph: {
    title: "Terms of Service | Stackloria",
    description: "The terms that apply when you use Stackloria — in plain English.",
    url: `${SITE_URL}/terms`,
    siteName: "Stackloria",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Stackloria" }],
  },
};

export default function TermsPage() {
  return (
    <>
      <div className="page-head">
        <span className="kicker">Legal</span>
        <h1>Terms of Service</h1>
        <p>Last updated: December 6, 2026. Written in plain English, like everything else here.</p>
      </div>
      <div className="prose">
        <h2>What Stackloria is</h2>
        <p>
          Stackloria is an independent publication that reviews and compares AI tools for creators
          and freelancers. Reading the site is free and does not require an account. By using the
          site you agree to these terms and to our privacy policy.
        </p>
        <h2>Our reviews</h2>
        <p>
          Reviews, scores and comparisons are our editorial opinion, based on official
          documentation, pricing pages and real-world reports at the time of writing. Tools change
          their features and prices often; we update articles as we spot changes, but we cannot
          guarantee every detail is current on the day you read it. Always check the vendor&apos;s
          own site before buying.
        </p>
        <h2>Affiliate links</h2>
        <p>
          Some links on the site are affiliate links: if you buy through one, we may earn a
          commission at no extra cost to you. Affiliate relationships never change our scores or
          rankings, as explained in our affiliate disclosure.
        </p>
        <h2>Acceptable use</h2>
        <ul>
          <li>Read and share articles freely, with a link back when you quote them.</li>
          <li>Do not scrape the site at scale, attempt to disrupt it, or misrepresent our reviews as your own.</li>
          <li>Do not submit spam or unlawful content through the contact form or newsletter.</li>
        </ul>
        <h2>Newsletter</h2>
        <p>
          The Sunday Toolkit is free. You can unsubscribe with one click in any email, at any time,
          and unsubscribing removes you from future sends.
        </p>
        <h2>Liability</h2>
        <p>
          The site is provided &quot;as is&quot;. To the maximum extent permitted by law, we are not
          liable for losses arising from decisions made based on our articles, or from third-party
          tools and websites we link to.
        </p>
        <h2>Changes to these terms</h2>
        <p>
          If these terms change in a way that matters, we will update this page and change the date
          at the top. Continuing to use the site after a change means you accept the updated terms.
        </p>
      </div>
    </>
  );
}
