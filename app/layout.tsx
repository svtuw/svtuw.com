import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { TEAM_NAME, UNIVERSITY } from "@/lib/site";

// One variable family. The width axis carries the hierarchy: expanded black
// caps for display and numbers, normal width for reading.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Link previews (Discord, iMessage, Slack...) need absolute image URLs, and the
// pages are prerendered, so the public origin must be known at build time.
// Set SITE_URL in the deploy environment; Coolify's own COOLIFY_URL is the
// fallback.
const SITE_URL =
  process.env.SITE_URL ?? process.env.COOLIFY_URL?.split(",")[0] ?? "http://localhost:3000";

const DESCRIPTION = `${TEAM_NAME} is a student team at the ${UNIVERSITY} that designs, builds, and races a solar car. In 2026 we were the top American team in the SOV class at the American Solar Challenge, finishing 4th in the class.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${TEAM_NAME} — ${UNIVERSITY}`,
    template: `%s — ${TEAM_NAME}`,
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: TEAM_NAME,
    // No og:title/og:description here: they'd pin every page's preview to the
    // home page's copy. Previews fall back to each page's own <title> and
    // description instead.
    images: [{ url: "/og-logo.png", width: 512, height: 512, alt: `${TEAM_NAME} logo` }],
  },
  // "summary" renders the square logo as a small thumbnail beside the text,
  // rather than stretching it into a full-width banner.
  twitter: {
    card: "summary",
    images: ["/og-logo.png"],
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#0b0b0e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-purple focus:px-4 focus:py-2 focus:text-white focus:font-semibold"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
