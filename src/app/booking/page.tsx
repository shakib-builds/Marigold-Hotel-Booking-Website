"use client";

import Image from "next/image";
import Link from "next/link";
import { ButtonAction, Button } from "@/components/Button";
import { BookingSummary } from "@/components/booking/BookingSummary";
import { useBooking } from "@/components/booking/BookingProvider";
import { BackLink, OutlineButton, Radio, StepTitle } from "@/components/booking/ui";
import {
  alternativeDates,
  bookingRoomCopy,
  fmtComma,
  fmtRange,
  isSoldOut,
  normalise,
  rates,
  rateTotal,
  summarise,
} from "@/lib/booking";
import { routes } from "@/lib/routes";
import { rooms, usd } from "@/lib/rooms";

/** Figma "Booking 1 — Choose your room" (103:410). */
export default function ChooseRoomPage() {
  const { booking, update } = useBooking();
  const { room, nights } = summarise(booking);
  const copy = bookingRoomCopy[room.slug];
  const others = rooms.filter((r) => r.slug !== room.slug);

  const pickRoom = (slug: string, dates?: { checkIn: string; checkOut: string }) => {
    update((b) => normalise({ ...b, ...dates, room: slug }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="flex w-[880px] flex-col gap-[40px]">
        <div className="flex flex-col gap-[16px]">
          <BackLink href={routes.room(room.slug)}>Back to {room.name}</BackLink>
          <StepTitle lead="Choose your " accent="room" />
        </div>

        {/* Search Summary */}
        <div className="flex items-center gap-[24px] rounded-[8px] border border-line py-[12px] pl-[24px] pr-[12px]">
          <SearchCell label="Arrive" value={fmtComma(booking.checkIn)} />
          <span className="h-[36px] w-px bg-line" />
          <SearchCell label="Leave" value={fmtComma(booking.checkOut)} />
          <span className="h-[36px] w-px bg-line" />
          <SearchCell label="Guests" value={`1 room, ${booking.guests} ${booking.guests === 1 ? "adult" : "adults"}`} />
          <OutlineButton href={`${routes.room(room.slug)}#stay-planner`}>Edit search</OutlineButton>
        </div>

        <p className="flex items-center gap-[10px] rounded-[6px] bg-surface-accent px-[16px] py-[12px] t-body-s text-text">
          <Image src="/icons/info.svg" alt="" width={18} height={18} unoptimized />
          Booking direct? Every rate includes Wi-Fi, pool club access and late check-out until 13:00.
        </p>

        {/* Selected room with its rates */}
        <section aria-label={`${room.name} rates`} className="overflow-hidden rounded-[8px] border border-line-strong">
          <div className="flex items-start gap-[24px] py-[16px] pl-[16px] pr-[24px]">
            <div className="relative h-[190px] w-[260px] shrink-0 overflow-hidden rounded-[4px]">
              <Image src={room.image} alt={room.name} fill sizes="260px" className="object-cover" loading="eager" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-[10px] pt-[8px]">
              <div className="flex items-center gap-[12px]">
                <h2 className="whitespace-nowrap t-h3 text-text">{room.name}</h2>
                {copy.left && (
                  <span className="rounded-full bg-surface-accent px-[10px] py-[5px] t-label text-text">Only {copy.left} left</span>
                )}
              </div>
              <p className="whitespace-pre t-body-s text-text-secondary">{room.details}</p>
              <p className="t-body-s text-text-secondary">{copy.blurb}</p>
              <Link href={routes.room(room.slug)} className="link-underline t-link text-text hover:opacity-70">
                Room details
              </Link>
            </div>
          </div>

          <div>
            {rates.map((r) => {
              const on = booking.rate === r.id;
              const total = rateTotal(room, r.id, nights, booking.guests);
              const select = () => update((b) => ({ ...b, rate: r.id }));
              return (
                <div
                  key={r.id}
                  onClick={select}
                  className={`flex cursor-pointer items-center gap-[20px] px-[24px] py-[20px] ${
                    on ? "border-l-[3px] border-action bg-surface-accent" : "border-t border-line hover:bg-blush/40"
                  }`}
                >
                  <Radio on={on} />
                  <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                    <p className="flex items-center gap-[10px] t-name text-text">
                      {r.name}
                      {r.badge && <span className="rounded-full bg-action px-[10px] py-[5px] t-label text-on-action">{r.badge}</span>}
                    </p>
                    <p className="whitespace-pre t-caption text-text-secondary">{r.sub(booking)}</p>
                  </div>
                  <div className="flex flex-col items-end gap-[2px] whitespace-nowrap">
                    <p className="t-h4 text-text">{usd(total)}</p>
                    <p className="t-caption text-text-secondary">{usd(Math.round(total / nights))} / night</p>
                  </div>
                  {on ? (
                    <ButtonAction aria-pressed>Selected</ButtonAction>
                  ) : (
                    <OutlineButton size="sm" onClick={(e) => { e.stopPropagation(); select(); }}>
                      Select
                    </OutlineButton>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Other rooms */}
        <section aria-labelledby="other-rooms">
          <div className="flex items-end justify-between whitespace-nowrap pb-[16px]">
            <h2 id="other-rooms" className="t-h4 text-text">Other rooms for your dates</h2>
            <p className="t-caption text-text-secondary">Total for {nights} {nights === 1 ? "night" : "nights"}</p>
          </div>
          {others.map((r) => {
            const soldOut = isSoldOut(r.slug, booking.checkIn, booking.checkOut);
            const alt = alternativeDates(booking.checkIn, booking.checkOut);
            return (
              <div key={r.slug} className="flex items-center gap-[20px] border-t border-line py-[16px]">
                <div className={`relative h-[96px] w-[132px] shrink-0 overflow-hidden rounded-[4px] ${soldOut ? "opacity-50" : ""}`}>
                  <Image src={r.image} alt="" fill sizes="132px" className="object-cover" />
                </div>
                <div className={`flex min-w-0 flex-1 flex-col gap-[4px] ${soldOut ? "text-text-secondary" : "text-text"}`}>
                  <h3 className="whitespace-nowrap t-h4">
                    <Link href={routes.room(r.slug)} className="hover:opacity-70">{r.name}</Link>
                  </h3>
                  <p className={`whitespace-pre t-caption ${soldOut ? "" : "text-text-secondary"}`}>{bookingRoomCopy[r.slug].short}</p>
                </div>
                {soldOut ? (
                  <div className="flex flex-col items-end gap-[4px] whitespace-pre">
                    <p className="t-caption text-text-secondary">Sold out for these dates</p>
                    <button type="button" onClick={() => pickRoom(r.slug, alt)} className="link-underline cursor-pointer t-link text-text hover:opacity-70">
                      See {fmtRange(alt.checkIn, alt.checkOut)}  →
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col items-end gap-[2px] whitespace-nowrap">
                      <p className="t-caption text-text-secondary">from</p>
                      <p className="t-name text-text">{usd(r.fromUsd * nights)}</p>
                    </div>
                    <OutlineButton size="sm" onClick={() => pickRoom(r.slug)} aria-label={`View rates for ${r.name}`}>
                      View rates
                    </OutlineButton>
                  </>
                )}
              </div>
            );
          })}
        </section>
      </div>

      <aside className="sticky top-[24px]">
        <BookingSummary booking={booking} hideFreeExtras action={<Button href={routes.booking.extras} className="w-full">Continue to extras</Button>} />
      </aside>
    </>
  );
}

function SearchCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[4px] whitespace-nowrap">
      <p className="t-label text-text-secondary">{label}</p>
      <p className="t-body text-text">{value}</p>
    </div>
  );
}
