import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { TEAM_NAME, UNIVERSITY } from "@/lib/site";

// Condensed, athletic display face for headlines and big numbers.
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  weight: ["600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

// Variable — one file covers every body weight.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Telemetry-style labels and data readouts.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${TEAM_NAME} — ${UNIVERSITY}`,
    template: `%s — ${TEAM_NAME}`,
  },
  description: `${TEAM_NAME} is a student team at the ${UNIVERSITY} that designs, builds, and races a solar car. In 2026 we were the top American team in the SOV class at the American Solar Challenge, finishing 4th in the class.`,
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#fafafa",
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
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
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
