import Link from "next/link";
import { SITE_URL } from "../../lib/posts";

export const metadata = {
  title: "About Us",
  description:
    "Stackloria is an independent publication reviewing AI tools for video creators and freelancers, researched from official documentation, pricing pages and real-world reports.",
  openGraph: {
    title: "About Us | Stackloria",
    description:
      "Independent reviews and comparisons of AI tools for creators and freelancers, researched from official sources.",
    url: `${SITE_URL}/about`,
    siteName: "Stackloria",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Stackloria" }],
  },
};

export default function AboutPage() {
  return (
    <>
      <div className="page-head">
        <span className="kicker">About Stackloria</span>
        <h1>Reviews you can check, from people who do the work</h1>
        <p>
          Stackloria is an independent publication for video creators and freelancers. We compare AI
          tools the slow way — official documentation, pricing pages and real-world reports — and
          show our working on every page.
        </p>
      </div>

      <div className="prose">
        <p>
          Most AI tool coverage is written from press releases and launch videos. We started
          Stackloria because we kept buying tools that won those roundups and lost on actual
          projects: the editor that mangled captions, the clipper that missed every hook, the
          &quot;free&quot; plan that watermarked the export at the last click.
        </p>
        <p>
          So we review the way we would want to be reviewed. Every rating on this site is an
          editorial judgement built from the tool's documented features, its published pricing,
          and what working creators consistently report — and we show the reasoning behind the
          verdict, including the price on the day we checked it.
        </p>
        <h2>Who we write for</h2>
        <p>
          Freelance editors, small studios, podcasters and solo creators who bill for video work.
          If a tool saves you ten hours a week, that is money. If it wastes a deadline, that is
          more money. Our job is to tell you which one you are buying before you pay.
        </p>
        <h2>How we make money</h2>
        <p>
          Some links on Stackloria are affiliate links, and the site will carry advertising. That
          revenue never buys a score: vendors do not see reviews before publication, cannot pay
          for placement in rankings, and are told the same thing we tell readers — the ratings are
          the ratings. Our full policy is on the{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link> page.
        </p>
      </div>

      <div className="steps-static" id="how-we-test">
        <div className="step">
          <span className="num">01</span>
          <div>
            <h4>We research every tool</h4>
            <p>Official documentation, pricing pages and changelogs — checked directly, never copied from a press release or a vendor's summary.</p>
          </div>
        </div>
        <div className="step">
          <span className="num">02</span>
          <div>
            <h4>We compare on real workflows</h4>
            <p>The jobs creators actually do — messy audio, tight deadlines and all — not the polished demos from launch videos.</p>
          </div>
        </div>
        <div className="step">
          <span className="num">03</span>
          <div>
            <h4>We show our working</h4>
            <p>Pros, cons, prices and our editorial rating, all on the page. When a tool improves or a price changes, we update the page and say so.</p>
          </div>
        </div>
      </div>

      <div className="prose">
        <h2>Corrections</h2>
        <p>
          Tools change fast, and so do prices. If you spot a number that has moved — or a claim
          you think we got wrong — tell us via the <Link href="/contact">contact page</Link> and we
          will re-check it. Corrections are noted on the article, not quietly edited away.
        </p>
      </div>
    </>
  );
}
