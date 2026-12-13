"use client";

import Image from "@/components/Img";
import { useMemo, useState } from "react";
import { RoomCard } from "@/components/RoomCard";
import { routes } from "@/lib/routes";
import { rooms, usd, type Room } from "@/lib/rooms";

const filters: { id: string; label: string; test: (r: Room) => boolean }[] = [
  { id: "all", label: "All rooms", test: () => true },
  { id: "rooms", label: "Rooms", test: (r) => r.kind === "room" },
  { id: "suites", label: "Suites", test: (r) => r.kind === "suite" },
  { id: "sea", label: "Sea view", test: (r) => r.seaView },
  { id: "terrace", label: "Terrace", test: (r) => r.terrace },
];

/** Figma "02 — Search & Filters" (76:25) filters row + "03 — Room Grid" (76:58). */
export function RoomsBrowser() {
  const [filter, setFilter] = useState("all");
  const [desc, setDesc] = useState(false);
  // Only animate after the guest changes the list, not on page load.
  const [touched, setTouched] = useState(false);

  const shown = useMemo(() => {
    const f = filters.find((x) => x.id === filter)!;
    return rooms.filter(f.test).sort((a, b) => (desc ? b.fromUsd - a.fromUsd : a.fromUsd - b.fromUsd));
  }, [filter, desc]);

  return (
    <>
      <div className="flex items-center justify-between px-[48px] py-[12px]">
        <div className="flex items-start gap-[10px]" role="group" aria-label="Filter rooms">
          {filters.map((f) => {
            const on = f.id === filter;
            const count = rooms.filter(f.test).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setTouched(true);
                  setFilter(f.id);
                }}
                className={`cursor-pointer whitespace-pre rounded-full px-[18px] py-[10px] t-caption ${
                  on ? "bg-surface-inverse text-on-dark" : "border border-line text-text hover:border-line-strong"
                }`}
              >
                {`${f.label}  ${count}`}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-[24px]">
        <p className="t-caption whitespace-pre text-text-secondary">
          {`${shown.length} ${shown.length === 1 ? "room" : "rooms"}  ·  per night incl. breakfast`}
        </p>
        <button
          type="button"
          onClick={() => {
            setTouched(true);
            setDesc((d) => !d);
          }}
          className="flex cursor-pointer items-center gap-[8px]"
          aria-label={`Sort by price, ${desc ? "high to low" : "low to high"}. Click to reverse.`}
        >
          <span className="t-caption text-text-secondary">Sort by</span>
          <span className="t-name text-text">{desc ? "Price, high to low" : "Price, low to high"}</span>
          <Image src="/icons/chevron-down.svg" alt="" width={16} height={16} className={desc ? "rotate-180" : ""} />
        </button>
        </div>
      </div>

      <section className="flex flex-col px-[48px] pb-[140px] pt-[20px]">
        {/* Re-mounts on each filter/sort change so the cards fade up one after another. */}
        <div key={`${filter}-${desc}`} className={`flex flex-wrap gap-x-[32px] gap-y-[88px] ${touched ? "stagger" : ""}`}>
          {shown.map((r, i) => (
            <RoomCard
              key={r.slug}
              eager={i < 2}
              name={r.name}
              tag={r.tag}
              price={usd(r.fromUsd)}
              details={r.details}
              image={r.image}
              href={routes.room(r.slug)}
              bookHref={`${routes.room(r.slug)}#stay-planner`}
              // The first row's photos fit the screen below the page heading (320–440px).
              imageHeight="clamp(320px, calc(100svh - 368px), 440px)"
            />
          ))}
        </div>
      </section>
    </>
  );
}
