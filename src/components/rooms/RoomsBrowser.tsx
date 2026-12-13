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

  const shown = useMemo(() => {
    const f = filters.find((x) => x.id === filter)!;
    return rooms.filter(f.test).sort((a, b) => (desc ? b.fromUsd - a.fromUsd : a.fromUsd - b.fromUsd));
  }, [filter, desc]);

  return (
    <>
      <div className="flex items-center justify-between px-[48px] py-[24px]">
        <div className="flex items-start gap-[10px]" role="group" aria-label="Filter rooms">
          {filters.map((f) => {
            const on = f.id === filter;
            const count = rooms.filter(f.test).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={`cursor-pointer whitespace-pre rounded-full px-[18px] py-[10px] t-caption ${
                  on ? "bg-surface-inverse text-on-dark" : "border border-line text-text hover:border-line-strong"
                }`}
              >
                {`${f.label}  ${count}`}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setDesc((d) => !d)}
          className="flex cursor-pointer items-center gap-[8px]"
          aria-label={`Sort by price, ${desc ? "high to low" : "low to high"}. Click to reverse.`}
        >
          <span className="t-caption text-text-secondary">Sort by</span>
          <span className="t-name text-text">{desc ? "Price, high to low" : "Price, low to high"}</span>
          <Image src="/icons/chevron-down.svg" alt="" width={16} height={16} className={desc ? "rotate-180" : ""} />
        </button>
      </div>

      <section className="flex flex-col px-[48px] pb-[140px] pt-[24px]">
        <p className="t-caption whitespace-pre text-text-secondary">
          {`Showing ${shown.length} ${shown.length === 1 ? "room" : "rooms"} for 18–21 Dec  ·  prices per night incl. breakfast`}
        </p>
        <div className="h-[32px]" />
        <div className="flex flex-wrap gap-x-[32px] gap-y-[88px]">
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
            />
          ))}
        </div>
      </section>
    </>
  );
}
