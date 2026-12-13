"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { ButtonAction } from "@/components/Button";
import { Field } from "@/components/experience/EnquiryForm";
import { addDays, fmtComma, parseIso } from "@/lib/booking";
import type { Offer } from "@/lib/offers";
import { routes } from "@/lib/routes";
import { rooms } from "@/lib/rooms";

const short = (s: string) => fmtComma(s).replace(/ \d{4}$/, "");

/**
 * Figma "Booking card" (117:610). Picks room, arrival, nights and guests and
 * opens the booking flow with them; the offer's own extra (e.g. ritual time) is a note.
 */
export function OfferBooking({ offer }: { offer: Offer }) {
  const router = useRouter();
  const b = offer.booking;

  const arrivals = useMemo(() => {
    const out: string[] = [];
    for (let d = b.firstArrival; out.length < b.arrivalCount; d = addDays(d, 1)) {
      if (b.weekdays.includes(parseIso(d).getDay())) out.push(d);
    }
    return out;
  }, [b]);

  const nightOptions = Array.from({ length: 4 }, (_, i) => b.nights + i);
  const [room, setRoom] = useState(b.room);
  const [arrival, setArrival] = useState(b.defaultArrival);
  const [nights, setNights] = useState(b.nights);
  const [guests, setGuests] = useState(2);
  const [extra, setExtra] = useState(b.extra.options[b.extra.selected ?? 0]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams({ room, in: arrival, out: addDays(arrival, nights), guests: String(guests) });
    router.push(`${routes.booking.extras}?${q}`);
  }

  const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

  return (
    <form
      id="book"
      onSubmit={submit}
      className="flex w-[560px] shrink-0 scroll-mt-[24px] flex-col items-start gap-[16px] rounded-[8px] border border-line bg-surface p-[32px] shadow-[0_12px_40px_0_#1c21260f]"
    >
      <h3 className="t-h3 whitespace-nowrap text-text">
        Book this <em className="text-text-accent">offer</em>
      </h3>
      <div className="h-[4px]" />
      <div className="flex w-full">
        <Field
          f={{ id: "room", label: "Room", options: rooms.map((r) => r.name) }}
          value={rooms.find((r) => r.slug === room)!.name}
          onChange={(v) => setRoom(rooms.find((r) => r.name === v)!.slug)}
        />
      </div>
      <div className="flex w-full gap-[12px]">
        <Field
          f={{ id: "arrival", label: "Arrival", options: arrivals.map(short) }}
          value={short(arrival)}
          onChange={(v) => setArrival(arrivals.find((a) => short(a) === v)!)}
        />
        <Field
          f={{ id: "nights", label: "Nights", options: nightOptions.map((n) => plural(n, "night")) }}
          value={plural(nights, "night")}
          onChange={(v) => setNights(parseInt(v, 10))}
        />
      </div>
      <div className="flex w-full gap-[12px]">
        <Field
          f={{ id: "guests", label: "Guests", options: ["1 adult", "2 adults"] }}
          value={plural(guests, "adult")}
          onChange={(v) => setGuests(parseInt(v, 10))}
        />
        <Field f={{ ...b.extra, noChevron: true }} value={extra} onChange={setExtra} />
      </div>
      <div className="h-[4px]" />
      <ButtonAction type="submit" className="w-full">
        Check availability
      </ButtonAction>
      <p className="t-caption text-text-secondary">Free cancellation up to 48 hours before arrival.</p>
    </form>
  );
}
