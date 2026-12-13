import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { DidYouMean } from "@/components/DidYouMean";
import { PageHero } from "@/components/PageSections";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "Page not found — Marigold House", robots: { index: false } };

const next = [
  { title: "Rooms & Suites", text: "Forty-six rooms facing the garden or the strait.", href: routes.rooms },
  { title: "Wellness & Pool Club", text: "A heated pool, heat rooms and six treatment rooms.", href: routes.wellness },
  { title: "Dining", text: "Seasonal Nordic cooking on the veranda.", href: routes.dining },
  { title: "Contact", text: "Directions, opening hours and how to reach us.", href: routes.contact },
];

/** Figma "404 — Page not found — Desktop 1440" (115:431), 1440 × 1888. */
export default function NotFound() {
  return (
    <div id="top">
      <Nav />
      <PageHero
        image="/images/not-found-sea.jpg"
        alt="An empty wooden chair at the edge of the sea"
        crumbs={[{ label: "Home", href: routes.home }, { label: "Page not found" }]}
        label="Error 404"
        title={["This page has", "drifted off"]}
        twoLines
        text="The page you’re looking for has moved, or never existed. Let’s get you back to somewhere calmer."
        primary={{ label: "Back to home", href: routes.home }}
        secondary={{ label: "Find my booking", href: routes.findBooking }}
      />
      <section className="flex flex-col gap-[56px] px-[48px] pb-[140px] pt-[120px]">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-[20px]">
            <p className="t-label uppercase text-text-secondary">(01) Popular pages</p>
            <h2 className="t-h2 text-text">
              Where to <em className="text-text-accent">next</em>
            </h2>
          </div>
          <div className="flex w-[460px] flex-col gap-[8px]">
            <p className="t-body-l text-text-secondary">Or call the front desk on +45 49 00 00 00 — we answer day and night.</p>
            <DidYouMean />
          </div>
        </div>
        <div className="flex items-start gap-[32px]">
          {next.map((n) => (
            <Link key={n.title} href={n.href} className="group flex min-w-0 flex-1 flex-col items-start gap-[10px] border-t border-line pt-[24px]">
              <h3 className="t-h4 text-text">{n.title}</h3>
              <p className="t-body-s text-text-secondary">{n.text}</p>
              <span className="t-link whitespace-pre text-text group-hover:underline">
                {"Go there  "}
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-[4px]">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
