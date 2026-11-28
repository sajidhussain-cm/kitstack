import "./globals.css";
import { Fraunces, Inter } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/posts";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "800"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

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
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
