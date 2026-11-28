import { SITE_URL } from "../../lib/posts";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Stackloria collects, uses and protects information when you read the site, join the newsletter or contact us.",
  openGraph: {
    title: "Privacy Policy | Stackloria",
    description: "How Stackloria handles your information — in plain English.",
    url: `${SITE_URL}/privacy-policy`,
    siteName: "Stackloria",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Stackloria" }],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="page-head">
        <span className="kicker">Legal</span>
        <h1>Privacy Policy</h1>
        <p>Last updated: November 28, 2026. Written in plain English, because policies should be readable.</p>
      </div>
      <div className="prose">
        <h2>What we collect</h2>
        <p>
          Stackloria is a publication, not a data business. We collect the minimum we need to run
          the site:
        </p>
        <ul>
          <li>
            <strong>Newsletter:</strong> if you join the Sunday Toolkit, we store your email
            address so we can send it. Nothing else is required.
          </li>
          <li>
            <strong>Contact form:</strong> your name, email and message, so we can reply.
          </li>
          <li>
            <strong>Analytics:</strong> aggregated, anonymous statistics about which articles are
            read and roughly where readers are, so we know what to test next.
          </li>
          <li>
            <strong>Cookies:</strong> essential cookies for the site to function, and — where
            enabled — advertising and analytics cookies described below.
          </li>
        </ul>
        <h2>Advertising and cookies</h2>
        <p>
          Stackloria may display advertising served by third parties, including Google AdSense.
          Advertising partners may use cookies to serve ads based on your prior visits to this and
          other websites. You can opt out of personalised advertising through your browser settings
          or Google&apos;s ad settings at any time. Blocking cookies will not block you from
          reading the site.
        </p>
        <h2>Affiliate links</h2>
        <p>
          Some outbound links are affiliate links. Clicking one may set a cookie on the
          merchant&apos;s site so a purchase can be attributed to us. We do not receive your
          payment details, and merchants do not share your personal information with us. See our
          affiliate disclosure for how this affects — and does not affect — our reviews.
        </p>
        <h2>What we never do</h2>
        <ul>
          <li>We never sell your personal information.</li>
          <li>We never share your email address with tool vendors or sponsors.</li>
          <li>We never require an account to read an article.</li>
        </ul>
        <h2>Your choices</h2>
        <p>
          You can unsubscribe from the newsletter with one click in any email. You can ask us to
          delete the information you sent through the contact form, or a copy of what we hold about
          you, by writing to us through the contact page. We respond to deletion requests within 30
          days.
        </p>
        <h2>Changes to this policy</h2>
        <p>
          If this policy changes in a way that matters, we will update this page and change the
          date at the top. Continuing to use the site after a change means you accept the updated
          policy.
        </p>
      </div>
    </>
  );
}
