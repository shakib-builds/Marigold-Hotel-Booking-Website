"use client";

import Image from "@/components/Img";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { BREAKFAST_PER_GUEST_NIGHT, isSoldOut, rateLines } from "@/lib/booking";
import { Button } from "@/components/Button";
import { routes } from "@/lib/routes";
import { usd, type Room } from "@/lib/rooms";

/**
 * Figma "Stay Planner (availability)" (80:329): month calendar with nightly
 * prices, stay summary and price breakdown. Fully interactive:
 * click an arrival day, then a departure day.
 *
 * Prices come from the booking flow (rateLines, "Breakfast included" rate), so the
 * total here is the same as step 1 of booking for the same dates and guests.
 */

const UNAVAILABLE = new Set(["2026-12-12", "2026-12-24", "2026-12-31", "2027-01-09", "2027-01-23"]);

const key = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const sameDay = (a: Date | null, b: Date | null) => !!a && !!b && key(a) === key(b);
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT_MONTH = MONTHS.map((m) => m.slice(0, 3));

/**
 * Today's date, read in the browser only: the page is prerendered, so the server
 * render has no "today" (null) and nothing is greyed out until the page loads.
 */
const noop = () => () => {};
function useToday() {
  const k = useSyncExternalStore(noop, () => key(new Date()), () => null);
  return useMemo(() => (k ? new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)) : null), [k]);
}

export function StayPlanner({ room }: { room: Room }) {
  const [month, setMonth] = useState(new Date(2026, 11, 1));
  // Nothing is picked until the guest chooses an arrival and a departure day.
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(Math.min(2, room.maxAdults));

  const today = useToday();
  // Also the nights the booking flow has as sold out for this room.
  const isUnavailable = (d: Date) => UNAVAILABLE.has(key(d)) || isSoldOut(room.slug, key(d), key(addDays(d, 1)));

  // Open on the current month once the browser knows today's date.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (today) setMonth(new Date(today.getFullYear(), today.getMonth(), 1));
  }, [today]);

  const isPast = (d: Date) => !!today && d < today;

  // 6 weeks starting on the Monday on/before the 1st, trimmed to the rows we need
  const weeks = useMemo(() => {
    const first = month;
    const start = addDays(first, -((first.getDay() + 6) % 7));
    const rows: Date[][] = [];
    for (let w = 0; w < 6; w++) {
      const row = Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i));
      if (w > 0 && row[0].getMonth() !== month.getMonth()) break;
      rows.push(row);
    }
    return rows;
  }, [month]);

  function pick(d: Date) {
    if (isPast(d)) return;
    if (!checkIn || checkOut || d <= checkIn) {
      if (isUnavailable(d)) return;
      setCheckIn(d);
      setCheckOut(null);
      return;
    }
    // every night between arrival and departure must be free
    for (let n = checkIn; n < d; n = addDays(n, 1)) if (isUnavailable(n)) return;
    setCheckOut(d);
  }

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return [];
    const out: Date[] = [];
    for (let n = checkIn; n < checkOut; n = addDays(n, 1)) out.push(n);
    return out;
  }, [checkIn, checkOut]);

  // Same lines and total as booking step 1, "Breakfast included" rate.
  const lines = nights.length ? rateLines(room, "breakfast", nights.length, guests) : [];
  const total = lines.reduce((s, l) => s + l.amount, 0);
  // Always two rows, so the card keeps the same height before and after dates are picked.
  const rows = lines.length
    ? lines.map((l) => ({ label: l.label, amount: usd(l.amount) }))
    : [
        { label: `${room.name}  ·  per night`, amount: usd(room.fromUsd) },
        { label: `Breakfast for ${guests}`, amount: `${usd(BREAKFAST_PER_GUEST_NIGHT * guests)} / night` },
      ];

  const canPrev = !today || month > new Date(today.getFullYear(), today.getMonth(), 1);
  const fmt = (d: Date) => `${d.getDate()} ${SHORT_MONTH[d.getMonth()]}`;
  const reserveHref =
    checkIn && checkOut
      ? `${routes.booking.extras}?room=${room.slug}&in=${key(checkIn)}&out=${key(checkOut)}&guests=${guests}`
      : undefined;

  return (
    <aside
      id="stay-planner"
      // The whole card fits in the window: calendar rows shrink with the window height
      // (32–60px). On very short windows the card scrolls inside itself instead of being cut off.
      style={{ "--cell": "clamp(32px, calc((100dvh - 524px) / 6), 60px)" } as React.CSSProperties}
      className="sticky top-[16px] flex max-h-[calc(100dvh-32px)] w-[480px] shrink-0 scroll-mt-[16px] flex-col self-start overflow-y-auto overscroll-contain border border-line bg-surface shadow-[0px_12px_40px_0px_#1c21260f]"
    >
      {/* Calendar */}
      <div className="flex flex-col gap-[10px] bg-surface-inverse px-[24px] pb-[16px] pt-[20px]">
        <div className="flex items-center justify-between">
          <p className="flex items-baseline gap-[8px] t-h4">
            <span className="text-on-dark">{MONTHS[month.getMonth()]}</span>
            <em className="italic text-on-dark-muted">{month.getFullYear()}</em>
          </p>
          <div className="flex gap-[8px]">
            <button
              type="button"
              aria-label={`Previous month, ${MONTHS[(month.getMonth() + 11) % 12]}`}
              disabled={!canPrev}
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
              className={`flex size-[36px] items-center justify-center rounded-full border ${
                canPrev ? "cursor-pointer border-on-dark" : "border-[#ffffff26]"
              }`}
            >
              <Image src={canPrev ? "/icons/cal-next.svg" : "/icons/cal-prev.svg"} alt="" width={20} height={20} className={canPrev ? "rotate-180" : ""} />
            </button>
            <button
              type="button"
              aria-label={`Next month, ${MONTHS[(month.getMonth() + 1) % 12]}`}
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
              className="flex size-[36px] cursor-pointer items-center justify-center rounded-full border border-on-dark hover:bg-white/10"
            >
              <Image src="/icons/cal-next.svg" alt="" width={20} height={20} />
            </button>
          </div>
        </div>

        <div className="flex text-center t-label text-on-dark-muted">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="w-[61px]">
              {d}
            </span>
          ))}
        </div>
        <div className="h-px w-full bg-[#ffffff26]" />

        <div className="flex flex-col gap-[2px]" role="grid" aria-label={`${MONTHS[month.getMonth()]} ${month.getFullYear()}`}>
          {weeks.map((row, w) => (
            <div key={w} className="flex" role="row">
              {row.map((d) => {
                const k = key(d);
                const otherMonth = d.getMonth() !== month.getMonth();
                const past = isPast(d);
                const booked = isUnavailable(d);
                const start = sameDay(d, checkIn);
                const end = sameDay(d, checkOut);
                const inRange = !!checkIn && !!checkOut && d > checkIn && d < checkOut;
                const showPrice = !past && !booked;
                return (
                  <button
                    key={k}
                    type="button"
                    role="gridcell"
                    aria-selected={start || end || inRange}
                    aria-label={`${d.getDate()} ${MONTHS[d.getMonth()]}${booked ? ", fully booked" : showPrice ? `, ${usd(room.fromUsd)}` : ""}`}
                    disabled={past}
                    title={past ? "Past date" : booked ? "Fully booked, not available" : undefined}
                    onClick={() => pick(d)}
                    className={`relative h-[var(--cell)] w-[61px] ${past ? "cursor-default" : booked ? "cursor-not-allowed" : "cursor-pointer"} ${
                      otherMonth && !past ? "opacity-60" : ""
                    }`}
                  >
                    {inRange && <span className="fade-in absolute inset-x-0 inset-y-[2px] bg-action/20" />}
                    {start && checkOut && <span className="fade-in absolute inset-y-[2px] right-0 w-1/2 bg-action/20" />}
                    {end && <span className="fade-in absolute inset-y-[2px] left-0 w-1/2 bg-action/20" />}
                    {(start || end) && <span className="absolute inset-y-[2px] left-1/2 aspect-square -translate-x-1/2">
                        <span className="pop block size-full rounded-full bg-action" />
                      </span>}
                    <span className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center font-medium">
                      <span
                        className={`text-[16px] leading-[18px] ${
                          past ? "text-grey-600" : booked ? "text-on-dark-muted line-through" : "text-on-dark"
                        }`}
                      >
                        {d.getDate()}
                      </span>
                      {showPrice && (
                        <span className={`text-[12px] leading-[13px] tracking-[0.24px] ${start || end ? "text-on-dark" : "text-on-dark-muted"}`}>
                          {usd(room.fromUsd)}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-[4px] t-caption text-on-dark-muted">
          <div className="flex items-center gap-[16px]">
            <Image src="/icons/dot-olive.svg" alt="" width={10} height={10} />
            <span>Your stay</span>
            <span className="line-through">24</span>
            <span>Fully booked</span>
          </div>
          {/* Says what to do next while picking; otherwise the Figma note. */}
          <span aria-live="polite" className={checkIn && !checkOut ? "text-on-dark" : ""}>
            {checkIn && !checkOut ? "Now pick your departure day" : !checkIn ? "Pick your arrival day" : "Per night · USD"}
          </span>
        </div>
      </div>

      {/* Stay summary (80:330), compact: arrive → leave on one row */}
      <div className="flex items-end gap-[16px] border-t border-black px-[24px] py-[14px]">
        <div className="flex min-w-px flex-1 flex-col">
          <p className="t-label text-text-secondary">Arrive</p>
          <p className="t-h4 whitespace-nowrap text-text">{checkIn ? fmt(checkIn) : "—"}</p>
          <p className="t-caption whitespace-pre text-text-secondary">
            {checkIn ? `${DAY_NAMES[checkIn.getDay()]}  ·  from 15:00` : "Pick a day"}
          </p>
        </div>
        <Image src="/icons/arrow-long.svg" alt="" width={40} height={12} className="mb-[30px]" />
        <div className="flex min-w-px flex-1 flex-col items-end">
          <p className="t-label text-text-secondary">Leave</p>
          <p className="t-h4 whitespace-nowrap text-text">{checkOut ? fmt(checkOut) : "—"}</p>
          <p className="t-caption whitespace-pre text-text-secondary">
            {checkOut ? `${DAY_NAMES[checkOut.getDay()]}  ·  by 11:00` : "Pick a day"}
          </p>
        </div>
      </div>

      {/* Summary & Book (80:688) */}
      <div className="flex flex-col gap-[10px] border-t border-line px-[24px] pb-[16px] pt-[14px]">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <p className="t-body-s text-text">Guests</p>
            <p className="t-caption text-text-secondary">{`Max ${room.maxAdults} ${room.maxAdults === 2 ? "adults" : "guests"} in this room`}</p>
          </div>
          <div className="flex items-center gap-[16px]">
            <button
              type="button"
              aria-label="Fewer guests"
              disabled={guests <= 1}
              onClick={() => setGuests((g) => g - 1)}
              className={`flex size-[32px] items-center justify-center rounded-full border t-body ${
                guests > 1 ? "cursor-pointer border-line-strong text-text" : "border-line text-on-dark-muted"
              }`}
            >
              −
            </button>
            <span className="t-name text-text" aria-live="polite">
              {guests}
            </span>
            <button
              type="button"
              aria-label="More guests"
              disabled={guests >= room.maxAdults}
              onClick={() => setGuests((g) => g + 1)}
              className={`flex size-[32px] items-center justify-center rounded-full border t-body ${
                guests < room.maxAdults ? "cursor-pointer border-line-strong text-text" : "border-line text-on-dark-muted"
              }`}
            >
              +
            </button>
          </div>
        </div>
        <div className="h-px w-full bg-line" />
        {rows.map((l) => (
          <div key={l.label} className="flex items-start justify-between t-body-s">
            <p className="whitespace-pre text-text-secondary">{l.label}</p>
            <p className="text-text">{l.amount}</p>
          </div>
        ))}
        <div className="flex items-end justify-between text-text">
          <div className="flex flex-col">
            <p className="t-name">{nights.length ? `Total · ${nights.length} ${nights.length === 1 ? "night" : "nights"}` : "Total"}</p>
            <p className="t-caption text-text-secondary">
              {checkIn ? `Taxes included  ·  free cancellation until ${fmt(addDays(checkIn, -2))}` : "Taxes included  ·  free cancellation up to 48 h before"}
            </p>
          </div>
          <p className="t-h4">{nights.length ? usd(total) : "—"}</p>
        </div>
        {reserveHref ? (
          <Button href={reserveHref} className="pop w-full">
            Reserve these dates
          </Button>
        ) : (
          <span className="flex w-full items-center justify-center rounded-full bg-action/40 px-[28px] py-[14px] t-button text-on-action">
            {checkIn ? "Choose your departure day" : "Choose your arrival day"}
          </span>
        )}
      </div>
    </aside>
  );
}
