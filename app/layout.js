import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/posts";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KitStack — AI Tool News, Tests & Rankings for Creators",
    template: "%s | KitStack",
  },
  description:
    "Independent reviews and comparisons of AI tools for video creators and freelancers — researched from official documentation, pricing pages and real-world reports, with our editorial ratings in the open.",
  openGraph: {
    title: "KitStack — AI Tool News, Tests & Rankings for Creators",
    description:
      "AI tool reviews, comparisons and tutorials for creators and freelancers. Researched from official sources, rated in the open.",
    url: `${SITE_URL}/`,
    siteName: "KitStack",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "KitStack — AI tools for creators, compared honestly",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KitStack — AI Tool News, Tests & Rankings for Creators",
    description:
      "AI tool reviews, comparisons and tutorials for creators and freelancers.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
