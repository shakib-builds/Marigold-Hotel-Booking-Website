import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { BookDirect } from "@/components/BookDirect";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { RoomsBrowser } from "@/components/rooms/RoomsBrowser";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMeta("Rooms & Suites — Marigold House", "Forty-six rooms and suites facing the garden or the Øresund strait, breakfast included.", "/images/room-sea-view.jpg");

const search = [
  { label: "Arrival", value: "Fri, 18 Dec" },
  { label: "Departure", value: "Mon, 21 Dec" },
  { label: "Guests", value: "1 room, 2 adults" },
];

/** Figma "Rooms & Suites — Desktop 1440" (76:3), 1440 × 3965. */
export default function RoomsPage() {
  return (
    <div id="top">
      <Nav />

      {/* 01 — Page Header (76:18) */}
      <section className="flex flex-col gap-[40px] px-[48px] pb-[56px] pt-[72px]">
        <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "Rooms & Suites" }]} />
        <div className="flex items-end justify-between">
          <h1 className="t-h1 whitespace-nowrap text-text">
            Rooms &amp;<em className="italic text-text-accent"> Suites</em>
          </h1>
          <p className="t-body-l w-[460px] text-text-secondary">
            Forty-six rooms and suites, each with linen, natural light and a view of the garden or the strait.
            Breakfast is included in every stay when you book direct.
          </p>
        </div>
      </section>

      {/* 02 — Search bar (76:26) */}
      <div className="flex items-center justify-between border-y border-line px-[48px] py-[20px]">
        <div className="flex items-center gap-[32px]">
          {search.map((s, i) => (
            <div key={s.label} className="flex items-center gap-[32px]">
              {i > 0 && <div className="h-[36px] w-px bg-line" />}
              <div className="flex w-[180px] flex-col gap-[4px]">
                <p className="t-label text-text-secondary">{s.label}</p>
                <p className="t-body text-text">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
        <Button href={routes.rooms}>Update search</Button>
      </div>

      <RoomsBrowser />
      <BookDirect />
      <Footer />
    </div>
  );
}
