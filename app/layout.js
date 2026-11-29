import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE_URL } from "../lib/posts";
import { getSettings } from "../lib/admin-store";

export async function generateMetadata() {
  const settings = await getSettings();
  const title = `${settings.siteName} — ${settings.tagline}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${settings.siteName}`,
    },
    description: settings.description,
    openGraph: {
      title,
      description: settings.description,
      url: `${SITE_URL}/`,
      siteName: settings.siteName,
      type: "website",
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: `${settings.siteName} — AI tools for creators, compared honestly`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: settings.description,
      images: ["/og.jpg"],
    },
  };
}

export default async function RootLayout({ children }) {
  const settings = await getSettings();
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
        <Header siteName={settings.siteName} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
