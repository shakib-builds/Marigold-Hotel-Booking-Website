import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description = "A boutique hotel on the Øresund in Helsingør, Denmark. Rooms & suites, wellness, dining and meetings.";

export const metadata: Metadata = {
  // Absolute URLs for share previews. Set NEXT_PUBLIC_SITE_URL to the live address when deployed.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3010"),
  title: "Marigold House — Quiet rooms by the sea",
  description,
  openGraph: {
    type: "website",
    siteName: "Marigold House",
    locale: "en_GB",
    title: "Marigold House — Quiet rooms by the sea",
    description,
    images: [{ url: "/images/hero-landing.jpg", alt: "Marigold House seen from the pool terrace" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/hero-landing.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${instrumentSerif.variable} ${interTight.variable}`}>
      <body>{children}</body>
    </html>
  );
}
