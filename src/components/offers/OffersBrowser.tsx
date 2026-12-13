"use client";

import Image from "@/components/Img";
import { useState } from "react";
import { RoomCard } from "@/components/RoomCard";
import { offerCategories, offers, type OfferCategory } from "@/lib/offers";
import { routes } from "@/lib/routes";

const sorts = [
  { id: "ending", label: "Ending soon" },
  { id: "price", label: "Price, low to high" },
] as const;

/** Figma "02 — Filters" + "03 — Offer grid" (116:551, 116:568). */
export function OffersBrowser() {
  const [filter, setFilter] = useState<OfferCategory | "all">("all");
  const [sort, setSort] = useState<(typeof sorts)[number]["id"]>("ending");

  const list = offers
    .filter((o) => filter === "all" || o.category === filter)
    .sort((a, b) => (sort === "ending" ? a.endsIn - b.endsIn : a.sortPrice - b.sortPrice));
  const sortLabel = sorts.find((s) => s.id === sort)!.label;

  return (
    <>
      <div className="flex items-center justify-between px-[48px] py-[24px]">
        <div className="flex items-start gap-[10px]" role="group" aria-label="Filter offers">
          {offerCategories.map((c) => {
            const on = filter === c.id;
            const count = c.id === "all" ? offers.length : offers.filter((o) => o.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c.id)}
                className={`cursor-pointer whitespace-pre rounded-full px-[18px] py-[10px] t-caption ${
                  on ? "bg-surface-inverse text-on-dark" : "border border-line text-text hover:border-line-strong"
                }`}
              >
                {`${c.label}  ${count}`}
              </button>
            );
          })}
        </div>
        <label className="relative flex cursor-pointer items-center gap-[8px]">
          <span className="t-caption text-text-secondary">Sort by</span>
          <span className="t-name text-text">{sortLabel}</span>
          <Image src="/icons/chevron-down.svg" alt="" width={16} height={16} />
          <select
            aria-label="Sort offers"
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            {sorts.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {list.length === 0 && (
        <section aria-label="Offers" className="px-[48px] pb-[140px] pt-[24px]">
          <div role="status" className="flex flex-col items-start gap-[16px] rounded-[8px] border border-line px-[40px] py-[56px]">
            <p className="t-h4 text-text">No offers here right now</p>
            <p className="t-body text-text-secondary">New offers arrive with each season. Have a look at all of them in the meantime.</p>
            <button type="button" onClick={() => setFilter("all")} className="t-link link-underline cursor-pointer text-text">
              Show all offers
            </button>
          </div>
        </section>
      )}

      <section aria-label="Offers" className={`flex flex-wrap gap-x-[32px] gap-y-[72px] px-[48px] pb-[140px] pt-[24px] ${list.length ? "" : "hidden"}`}>
        {list.map((o, i) => (
          <RoomCard
            key={o.slug}
            name={o.name}
            tag={o.tag}
            image={o.image}
            href={routes.offer(o.slug)}
            bookHref={`${routes.offer(o.slug)}#book`}
            details={o.details}
            priceLead={o.price.lead}
            price={o.price.value}
            priceUnit={o.price.unit}
            viewLabel="View offer"
            bookLabel="Book this offer"
            eager={i < 2}
          />
        ))}
      </section>
    </>
  );
}
