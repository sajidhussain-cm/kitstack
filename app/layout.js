import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/posts";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stackloria — AI Tool News, Tests & Rankings for Creators",
    template: "%s | Stackloria",
  },
  description:
    "Independent reviews and comparisons of AI tools for video creators and freelancers — researched from official documentation, pricing pages and real-world reports, with our editorial ratings in the open.",
  openGraph: {
    title: "Stackloria — AI Tool News, Tests & Rankings for Creators",
    description:
      "AI tool reviews, comparisons and tutorials for creators and freelancers. Researched from official sources, rated in the open.",
    url: `${SITE_URL}/`,
    siteName: "Stackloria",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Stackloria — AI tools for creators, compared honestly",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stackloria — AI Tool News, Tests & Rankings for Creators",
    description:
      "AI tool reviews, comparisons and tutorials for creators and freelancers.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,800;1,9..144,600&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
