import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { LegalTabs } from "@/components/legal/LegalTabs";

export const metadata: Metadata = { title: "Privacy, terms & cookies — Marigold House" };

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
