import Link from "next/link";
import { SITE_URL } from "../../lib/posts";

export const metadata = {
  title: "About Us",
  description:
    "RenderWire is an independent publication reviewing AI tools for video creators and freelancers. We buy every tool and test it on real client work.",
  openGraph: {
    title: "About Us | RenderWire",
    description:
      "Independent, hands-on reviews of AI tools for creators and freelancers. Bought with our own money, tested on real client work.",
    url: `${SITE_URL}/about`,
    siteName: "RenderWire",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "RenderWire" }],
  },
};

export default function AboutPage() {
  return (
    <>
      <div className="page-head">
        <span className="kicker">About RenderWire</span>
        <h1>Reviews you can check, from people who do the work</h1>
        <p>
          RenderWire is an independent publication for video creators and freelancers. We test AI
          tools the slow way — on paid client jobs, against real deadlines — and publish everything
          we measure.
        </p>
      </div>

      <div className="prose">
        <p>
          Most AI tool coverage is written from press releases and launch videos. We started
          RenderWire because we kept buying tools that won those roundups and lost on actual
          projects: the editor that mangled captions, the clipper that missed every hook, the
          &quot;free&quot; plan that watermarked the export at the last click.
        </p>
        <p>
          So we review the way we would want to be reviewed. Every tool on this site was bought
          with our own money. Every score comes from timed tests on real work — client edits,
          podcast episodes, Shorts pipelines — and we publish the numbers behind the verdict:
          timings, error counts, export quality and the price on the day we checked it.
        </p>
        <h2>Who we write for</h2>
        <p>
          Freelance editors, small studios, podcasters and solo creators who bill for video work.
          If a tool saves you ten hours a week, that is money. If it wastes a deadline, that is
          more money. Our job is to tell you which one you are buying before you pay.
        </p>
        <h2>How we make money</h2>
        <p>
          Some links on RenderWire are affiliate links, and the site will carry advertising. That
          revenue never buys a score: vendors do not see reviews before publication, cannot pay
          for placement in rankings, and are told the same thing we tell readers — the numbers are
          the numbers. Our full policy is on the{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link> page.
        </p>
      </div>

      <div className="steps-static" id="how-we-test">
        <div className="step">
          <span className="num">01</span>
          <div>
            <h4>We buy every tool</h4>
            <p>No review units, no sponsored placements. If a tool is on this site, we paid for it — at the same price you would.</p>
          </div>
        </div>
        <div className="step">
          <span className="num">02</span>
          <div>
            <h4>We test on real jobs</h4>
            <p>Paid client work with real deadlines — messy audio, picky clients and all — not the polished demos from launch videos.</p>
          </div>
        </div>
        <div className="step">
          <span className="num">03</span>
          <div>
            <h4>We publish the numbers</h4>
            <p>Timings, error counts and scores, all on the page. When a tool improves or a price changes, we re-test and say so.</p>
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
