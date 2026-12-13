"use client";

import Image from "@/components/Img";
import { useState } from "react";

type Quote = { text: string; name: string; meta: string; avatar?: string; initials: string };

const quotes: Quote[] = [
  {
    text: "“We came for a weekend and stayed a week. Waking up to the strait, a long swim before breakfast, and staff who remembered how we take our coffee. Marigold is the calmest place we know.”",
    name: "Anna & Jonas L.",
    meta: "Copenhagen  ·  Sea View Room  ·  September 2026",
    avatar: "/images/avatar-anna-jonas.jpg",
    initials: "AJ",
  },
  {
    text: "“The kind of quiet you forget exists. Long walks on the shore, dinner by candlelight, and a room that smelled of linen and sea air.”",
    name: "Sofie M.",
    meta: "Aarhus  ·  Garden Room  ·  August 2026",
    initials: "SM",
  },
  {
    text: "“We held our board retreat here. Daylight in every room, a host who thought of everything, and the best bread any of us had ever eaten.”",
    name: "Henrik T.",
    meta: "Malmö  ·  Meetings & Events  ·  June 2026",
    initials: "HT",
  },
  {
    text: "“The pool at dusk with the ferries crossing to Sweden is something I still think about. We have already booked our return.”",
    name: "Claire D.",
    meta: "London  ·  Marigold Suite  ·  May 2026",
    initials: "CD",
  },
  {
    text: "“Every detail felt considered, never fussy. Breakfast on the veranda alone was worth the trip.”",
    name: "Lukas & Mia B.",
    meta: "Hamburg  ·  Terrace Room  ·  April 2026",
    initials: "LB",
  },
];

/** Figma "05 — Guest Testimonials" (49:162) featured quote + carousel controls. */
export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  const q = quotes[i];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex w-full items-start justify-between border-t border-line-on-dark pt-[64px]">
      <figure className="flex min-w-0 flex-col gap-[40px]" aria-live="polite">
        <blockquote className="t-quote h-[150px] max-w-[920px] text-on-dark">{q.text}</blockquote>
        <figcaption className="flex items-center gap-[14px]">
          <span className="relative flex size-[44px] items-center justify-center overflow-hidden rounded-full bg-[#2c3238] t-caption text-on-dark">
            {q.avatar ? <Image src={q.avatar} alt="" fill sizes="44px" className="object-cover" /> : q.initials}
          </span>
          <span className="flex flex-col gap-[2px]">
            <span className="t-name text-on-dark">{q.name}</span>
            <span className="t-caption whitespace-pre text-on-dark-muted">{q.meta}</span>
          </span>
        </figcaption>
      </figure>

      <div className="flex shrink-0 flex-col items-end gap-[20px]">
        <p className="t-label text-on-dark-muted">
          {pad(i + 1)} / {pad(quotes.length)}
        </p>
        <div className="flex gap-[12px]">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => setI((i - 1 + quotes.length) % quotes.length)}
            className="flex size-[56px] cursor-pointer items-center justify-center rounded-full border border-on-dark hover:bg-white/10"
          >
            <Image src="/icons/chevron-prev.svg" alt="" width={24} height={24} />
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => setI((i + 1) % quotes.length)}
            className="flex size-[56px] cursor-pointer items-center justify-center rounded-full bg-surface hover:opacity-90"
          >
            <Image src="/icons/chevron-next.svg" alt="" width={24} height={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
