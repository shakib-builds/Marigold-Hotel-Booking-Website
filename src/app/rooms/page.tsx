import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { BookDirect } from "@/components/BookDirect";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { RoomsBrowser } from "@/components/rooms/RoomsBrowser";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMeta("Rooms & Suites — Marigold House", "Forty-six rooms and suites facing the garden or the Øresund strait, breakfast included.", "/images/room-sea-view.jpg");


/** Figma "Rooms & Suites — Desktop 1440" (76:3), 1440 × 3965. */
export default function RoomsPage() {
  return (
    <div id="top">
      <Nav />

      {/* 01 — Page Header (76:18) */}
      <section className="flex flex-col gap-[20px] px-[48px] pb-[24px] pt-[32px]">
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

      <RoomsBrowser />
      <BookDirect />
      <Footer />
    </div>
  );
}
