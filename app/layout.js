import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/posts";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RenderWire — AI Tool News, Tests & Rankings for Creators",
    template: "%s | RenderWire",
  },
  description:
    "Independent, hands-on reviews of AI tools for video creators and freelancers. Every tool is bought with our own money and tested on real client work — timings, error counts and scores published.",
  openGraph: {
    title: "RenderWire — AI Tool News, Tests & Rankings for Creators",
    description:
      "Hands-on AI tool reviews, comparisons and tutorials for creators and freelancers. Tested on real client work, scored in the open.",
    url: `${SITE_URL}/`,
    siteName: "RenderWire",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "RenderWire — AI tools for creators, tested on real work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RenderWire — AI Tool News, Tests & Rankings for Creators",
    description:
      "Hands-on AI tool reviews, comparisons and tutorials for creators and freelancers.",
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
