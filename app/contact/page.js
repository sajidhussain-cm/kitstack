import ContactForm from "../../components/ContactForm";
import { SITE_URL } from "../../lib/posts";

export const metadata = {
  title: "Contact",
  description:
    "Contact the Stackloria desk — corrections, review suggestions and tips about AI tools for creators and freelancers.",
  openGraph: {
    title: "Contact | Stackloria",
    description: "Corrections, tips and review suggestions — reach the Stackloria desk.",
    url: `${SITE_URL}/contact`,
    siteName: "Stackloria",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Stackloria" }],
  },
};

export default function ContactPage() {
  return (
    <>
      <div className="page-head">
        <span className="kicker">Contact</span>
        <h1>Talk to the desk</h1>
        <p>
          Spotted a price that moved, a tool we should put on the bench, or a verdict you think we
          got wrong? This is the fastest way to reach us.
        </p>
      </div>

      <div className="prose">
        <p>
          <strong>Corrections and tips:</strong> if a tool has changed since our review — new price,
          new plan, new feature — tell us and we will re-check it. Reader corrections are credited
          on the article.
        </p>
        <p>
          <strong>Review requests:</strong> we read every suggestion, but we only review tools we
          can research properly — official sources, pricing and real-world reports. Sending a request does not buy a review, a score or a
          publication date.
        </p>
        <p>
          <strong>Everything else:</strong> partnerships, corrections to your own listing, or just
          a better workflow than the one we published — the form below reaches a human.
        </p>
      </div>

      <div className="contact-form">
        <ContactForm />
      </div>
    </>
  );
}
