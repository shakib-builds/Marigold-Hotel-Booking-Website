"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { isSoldOut, rateLines } from "@/lib/booking";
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
  const [checkIn, setCheckIn] = useState<Date | null>(new Date(2026, 11, 18));
  const [checkOut, setCheckOut] = useState<Date | null>(new Date(2026, 11, 21));
  const [guests, setGuests] = useState(Math.min(2, room.maxAdults));

  const today = useToday();
  // Also the nights the booking flow has as sold out for this room.
  const isUnavailable = (d: Date) => UNAVAILABLE.has(key(d)) || isSoldOut(room.slug, key(d), key(addDays(d, 1)));

  // The Figma sample stay is 18–21 Dec 2026. If that is in the past or not free in this
  // room, pre-select the first free 3-night stay from a week after today instead.
  useEffect(() => {
    if (!today || !checkIn || !checkOut) return;
    const free = (from: Date) => [0, 1, 2].every((i) => !isUnavailable(addDays(from, i)));
    const ok = checkIn >= today && [...Array(3)].every((_, i) => !isUnavailable(addDays(checkIn, i)));
    if (ok) return;
    let start = checkIn >= today ? checkIn : addDays(today, 7);
    for (let i = 0; i < 60 && !free(start); i++) start = addDays(start, 1);
    /* eslint-disable react-hooks/set-state-in-effect */
    setCheckIn(start);
    setCheckOut(addDays(start, 3));
    setMonth(new Date(start.getFullYear(), start.getMonth(), 1));
    /* eslint-enable react-hooks/set-state-in-effect */
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const canPrev = !today || month > new Date(today.getFullYear(), today.getMonth(), 1);
  const fmt = (d: Date) => `${d.getDate()} ${SHORT_MONTH[d.getMonth()]}`;
  const reserveHref =
    checkIn && checkOut
      ? `${routes.booking.extras}?room=${room.slug}&in=${key(checkIn)}&out=${key(checkOut)}&guests=${guests}`
      : undefined;

  return (
    <aside id="stay-planner" className="scroll-mt-[24px] sticky top-[24px] flex w-[480px] shrink-0 flex-col self-start overflow-hidden border border-line bg-surface shadow-[0px_12px_40px_0px_#1c21260f]">
      {/* Calendar */}
      <div className="flex flex-col gap-[14px] bg-surface-inverse px-[24px] pb-[20px] pt-[24px]">
        <div className="flex items-center justify-between">
          <p className="flex items-baseline gap-[8px] font-serif text-[30px] leading-[34px] tracking-[-0.5px]">
            <span className="text-on-dark">{MONTHS[month.getMonth()]}</span>
            <em className="italic text-on-dark-muted">{month.getFullYear()}</em>
          </p>
          <div className="flex gap-[8px]">
            <button
              type="button"
              aria-label={`Previous month, ${MONTHS[(month.getMonth() + 11) % 12]}`}
              disabled={!canPrev}
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
              className={`flex size-[40px] items-center justify-center rounded-full border ${
                canPrev ? "cursor-pointer border-on-dark" : "border-[#ffffff26]"
              }`}
            >
              <Image src={canPrev ? "/icons/cal-next.svg" : "/icons/cal-prev.svg"} alt="" width={20} height={20} className={canPrev ? "rotate-180" : ""} />
            </button>
            <button
              type="button"
              aria-label={`Next month, ${MONTHS[(month.getMonth() + 1) % 12]}`}
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
              className="flex size-[40px] cursor-pointer items-center justify-center rounded-full border border-on-dark hover:bg-white/10"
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

        <div className="flex flex-col gap-[4px]" role="grid" aria-label={`${MONTHS[month.getMonth()]} ${month.getFullYear()}`}>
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
                    className={`relative h-[60px] w-[61px] ${past ? "cursor-default" : booked ? "cursor-not-allowed" : "cursor-pointer"} ${
                      otherMonth && !past ? "opacity-60" : ""
                    }`}
                  >
                    {inRange && <span className="absolute inset-x-0 top-[4px] h-[52px] bg-action/20" />}
                    {start && checkOut && <span className="absolute right-0 top-[4px] h-[52px] w-[30.5px] bg-action/20" />}
                    {end && <span className="absolute left-0 top-[4px] h-[52px] w-[30.5px] bg-action/20" />}
                    {(start || end) && <span className="absolute left-[4.5px] top-[4px] size-[52px] rounded-full bg-action" />}
                    <span className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center font-medium">
                      <span
                        className={`text-[16px] leading-[22px] ${
                          past ? "text-grey-600" : booked ? "text-on-dark-muted line-through" : "text-on-dark"
                        }`}
                      >
                        {d.getDate()}
                      </span>
                      {showPrice && (
                        <span className={`text-[12px] leading-[16px] tracking-[0.24px] ${start || end ? "text-on-dark" : "text-on-dark-muted"}`}>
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

        <div className="flex items-center justify-between pt-[6px] t-caption text-on-dark-muted">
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

      {/* Stay summary (80:330) */}
      <div className="flex flex-col gap-[12px] border-t border-black px-[28px] py-[20px]">
        <div className="flex items-center justify-between">
          <p className="t-label text-text-secondary">Your stay</p>
          <span className="rounded-full bg-action px-[12px] py-[5px] t-label text-on-action">
            {nights.length ? `${nights.length} ${nights.length === 1 ? "night" : "nights"}` : "Pick dates"}
          </span>
        </div>
        <div className="flex items-center gap-[16px]">
          <div className="flex min-w-px flex-1 flex-col gap-[2px]">
            <p className="t-label text-text-secondary">Arrive</p>
            <p className="t-quote text-text">{checkIn ? fmt(checkIn) : "—"}</p>
            <p className="t-caption whitespace-pre text-text-secondary">
              {checkIn ? `${DAY_NAMES[checkIn.getDay()]}  ·  from 15:00` : "Choose a day"}
            </p>
          </div>
          <Image src="/icons/arrow-long.svg" alt="" width={40} height={12} />
          <div className="flex min-w-px flex-1 flex-col items-end gap-[2px]">
            <p className="t-label text-text-secondary">Leave</p>
            <p className="t-quote text-text">{checkOut ? fmt(checkOut) : "—"}</p>
            <p className="t-caption whitespace-pre text-text-secondary">
              {checkOut ? `${DAY_NAMES[checkOut.getDay()]}  ·  by 11:00` : "Choose a day"}
            </p>
          </div>
        </div>
      </div>

      {/* Summary & Book (80:688) */}
      <div className="flex flex-col gap-[14px] border-t border-line px-[24px] pb-[24px] pt-[20px]">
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
        {lines.map((l) => (
          <div key={l.label} className="flex items-start justify-between t-body-s">
            <p className="whitespace-pre text-text-secondary">{l.label}</p>
            <p className="text-text">{usd(l.amount)}</p>
          </div>
        ))}
        {!lines.length && (
          <div className="flex items-start justify-between t-body-s">
            <p className="text-text-secondary">{`Breakfast for ${guests}`}</p>
            <p className="text-text-accent">Included</p>
          </div>
        )}
        <div className="flex items-start justify-between t-body-s">
          <p className="text-text-secondary">Taxes and fees</p>
          <p className="text-text-accent">Included</p>
        </div>
        <div className="flex items-baseline justify-between pt-[6px] text-text">
          <p className="t-name">Total</p>
          <p className="font-serif text-[30px] leading-[34px] tracking-[-0.5px]">{nights.length ? usd(total) : "—"}</p>
        </div>
        {reserveHref ? (
          <Link
            href={reserveHref}
            className="flex w-full items-center justify-center rounded-full bg-action px-[28px] py-[14px] t-button text-on-action hover:opacity-90"
          >
            Reserve these dates
          </Link>
        ) : (
          <span className="flex w-full items-center justify-center rounded-full bg-action/40 px-[28px] py-[14px] t-button text-on-action">
            Choose your departure day
          </span>
        )}
        <div className="flex items-center justify-between t-caption">
          <p className="text-text-secondary">
            {checkIn ? `Free cancellation until ${fmt(addDays(checkIn, -2))}` : "Free cancellation up to 48 hours before arrival"}
          </p>
          <Link href={routes.offers} className="link-underline text-text">
            Have a code?
          </Link>
        </div>
      </div>
    </aside>
  );
}
