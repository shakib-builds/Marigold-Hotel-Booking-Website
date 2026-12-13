import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { LegalTabs } from "@/components/legal/LegalTabs";

export const metadata: Metadata = pageMeta("Privacy, terms & cookies — Marigold House", "How Marigold House handles your data, our booking terms and the cookies this website uses.", "/images/hero-landing.jpg");

/** Figma "Legal — Privacy, Terms, Cookies — Desktop 1440" (115:522). */
export default function LegalPage() {
  return (
    <div id="top">
      <Nav />
      <LegalTabs />
      <Footer />
    </div>
  );
}
