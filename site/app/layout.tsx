import type { Metadata, Viewport } from "next";
import { TikTok_Sans } from "next/font/google";
import "./globals.css";

// TikTok Sans (Grilli Type × Contrast Foundry): one family, width axis for scoreboard numerals, a real ₦.
const tiktok = TikTok_Sans({ variable: "--font-tiktok", subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap", adjustFontFallback: false, fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"] });

// Absolute URLs for link previews: the deployed address on Vercel, localhost in development.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3401";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Aktiv! · A prediction market, and how it was made",
  description:
    "Aktiv! is a prediction market for Nigeria, designed and built by Abdul Rasheed Brimah (Tekkarashi) as a design engineer take-home for Busha. The process, the decisions and the live product.",
  openGraph: {
    type: "website",
    title: "Aktiv! · A prediction market, and how it was made",
    description: "A design engineer take-home for Busha: the research, an audit of Signal, three directions, every decision, and the live product.",
    images: [{ url: "/og/case.jpg", width: 1200, height: 630, alt: "Aktiv! is a prediction market for people who call it before the headline." }],
  },
  twitter: { card: "summary_large_image", images: ["/og/case.jpg"] },
};

// The phone keyboard shrinks the page instead of covering it, so the trade sheet and its buy button stay above it.
export const viewport: Viewport = { themeColor: "#0A0A09", interactiveWidget: "resizes-content" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={tiktok.variable}
    >
      <body>{children}</body>
    </html>
  );
}
