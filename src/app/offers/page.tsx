import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { BookDirect } from "@/components/BookDirect";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageSections";
import { OffersBrowser } from "@/components/offers/OffersBrowser";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMeta("Special offers — Marigold House", "Seasonal packages at Marigold House: spa escapes, longer stays, winter by the sea and dinner & stay.", "/images/offers-hero.jpg");

/** Figma "Special Offers — Desktop 1440" (116:524), 1440 × 3522. */
export default function OffersPage() {
  return (
    <div id="top">
      <Nav />
      <PageHero
        image="/images/offers-hero.jpg"
        alt="Two chairs on the shore at dusk"
        crumbs={[{ label: "Home", href: routes.home }, { label: "Special offers" }]}
        label="(01) Offers & packages"
        title={["Stay a little", "longer"]}
        twoLines
        text="Seasonal packages for slow weekends, spa days and long dinners. Every offer includes breakfast and free late check-out when you book direct."
        primary={{ label: "Check availability", href: routes.rooms }}
        secondary={{ label: "How offers work", href: "#book-direct" }}
      />
      <OffersBrowser />
      <div id="book-direct" className="scroll-mt-[24px]">
        <BookDirect />
      </div>
      <Footer />
    </div>
  );
}
