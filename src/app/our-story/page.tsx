import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { BookDirect } from "@/components/BookDirect";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { GalleryRow, KeyNumbers, PageHero } from "@/components/PageSections";
import { FeatureBlock, SectionHeading } from "@/components/experience/ExperiencePage";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMeta("Our story — Marigold House", "How a seaside house in Helsingør became a quiet hotel on the Øresund.", "/images/story-hero.jpg");

const timeline = [
  { year: "1902", title: "A summer villa on Strandvej", text: "Built for the Holm family, with two verandas and a walled kitchen garden." },
  { year: "1931", title: "Twelve rooms for guests", text: "The family opens the house to summer visitors from Copenhagen." },
  { year: "1978", title: "The pool club arrives", text: "The old boathouse becomes a heated pool facing the water." },
  { year: "2019", title: "A careful restoration", text: "Local craftspeople restore floors, stoves and windows; the garden is replanted." },
  { year: "Today", title: "Forty-six rooms, one kitchen", text: "Still family-run, still open all year, still the same view." },
];

/** Figma "Our Story — Desktop 1440" (118:602), 1440 × 5739. */
export default function OurStoryPage() {
  return (
    <div id="top">
      <Nav />
      <PageHero
        image="/images/story-hero.jpg"
        alt="Marigold House by the water"
        crumbs={[{ label: "Home", href: routes.home }, { label: "Our story" }]}
        label="(01) Since 1902"
        title={["A house by", "the water"]}
        twoLines
        text="For more than a century, Marigold House has welcomed guests on the edge of the Øresund. This is how a summer villa became a place to rest."
        primary={{ label: "Explore the rooms", href: routes.rooms }}
        secondary={{ label: "Plan your visit", href: routes.contact }}
      />
      <KeyNumbers
        items={[
          { value: "1902", label: "The year the villa was built" },
          { value: "46", label: "Rooms and suites" },
          { value: "4", label: "Generations of hosts" },
          { value: "3 ha", label: "Of gardens and orchard" },
        ]}
      />

      {/* 03 — Intro */}
      <section className="flex items-start gap-[64px] px-[48px] py-[140px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[20px]">
          <SectionHeading h={{ label: "(02) Our story", title: ["Built for", "long summers"] }} />
        </div>
        <p className="t-body-l w-[600px] shrink-0 pt-[48px] text-text-secondary">
          In 1902 a Copenhagen merchant built a summer villa on the coast road north of the city, with long verandas, a walled garden and a view
          across the strait to Sweden. Four generations later, we keep the house the way it was meant to be: full of light, quiet, and close to
          the sea.
        </p>
      </section>

      {/* 04 — Timeline */}
      <section className="flex items-start gap-[64px] bg-surface-accent px-[48px] py-[120px]">
        <div className="flex w-[440px] shrink-0 flex-col gap-[20px]">
          <SectionHeading h={{ label: "(03) A short history", title: ["Four generations,", "one house"] }} />
          <p className="t-body-l text-text-secondary">Each generation added something. None of them took the view away.</p>
        </div>
        <ol className="flex min-w-0 flex-1 flex-col border-t border-line">
          {timeline.map((t) => (
            <li key={t.year} className="flex items-start gap-[32px] border-b border-line py-[22px]">
              <span className="w-[120px] shrink-0 font-serif text-[32px] leading-[36px] tracking-[-0.5px] text-text-accent">{t.year}</span>
              <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                <h3 className="t-name text-text">{t.title}</h3>
                <p className="t-body-s text-text-secondary">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <FeatureBlock
        imagesFirst
        className="py-[140px]"
        f={{
          heading: { label: "(04) The house", title: ["Restored,", "not replaced"] },
          text: "When we restored the house in 2019, we kept what was good: oak floors, tiled stoves, tall windows. Everything new was made by hand, close to home.",
          points: ["Original oak floors and tiled stoves", "Linen and wool from Danish weavers", "Furniture made within 50 km of the house"],
          cta: { label: "See the rooms", href: routes.rooms },
          image: { src: "/images/story-house.jpg", alt: "A restored room with oak floors and tall windows" },
        }}
      />
      <FeatureBlock
        className="pb-[140px]"
        f={{
          heading: { label: "(05) The kitchen", title: ["Cooked from", "the coast"] },
          text: "Our chefs work with fishermen in Gilleleje, farms on the north coast and the kitchen garden behind the house. The menu changes with what arrives each morning.",
          points: ["Fish landed a few kilometres north", "Vegetables and herbs from our own garden", "Bread baked before breakfast, every day"],
          cta: { label: "See the menus", href: `${routes.dining}#menu` },
          image: { src: "/images/story-kitchen.jpg", alt: "The kitchen preparing dinner" },
          inset: { src: "/images/story-kitchen-inset.jpg", alt: "Fresh produce from the garden", side: "left" },
        }}
      />

      <GalleryRow
        label="(06) A look around"
        heading={["Everyday ", "details"]}
        images={[
          { src: "/images/story-gallery-1.jpg", alt: "A detail of the house" },
          { src: "/images/story-gallery-2.jpg", alt: "The veranda" },
          { src: "/images/story-gallery-3.jpg", alt: "A corner of the garden" },
        ]}
      />
      <BookDirect />
      <Footer />
    </div>
  );
}
