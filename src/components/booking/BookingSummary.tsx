"use client";

import Image from "@/components/Img";
import type { ReactNode } from "react";
import { extraSummaryLabel, fmtShort, rates, summarise, type Booking } from "@/lib/booking";
import { usd } from "@/lib/rooms";

/**
 * Figma "Booking Summary" (103:571): 400px card with room photo, dates, price lines and total.
 * `action` is the primary button (steps 1–3); `paid` switches the total label for Booking 5.
 */
export function BookingSummary({
  booking,
  action,
  paid,
  image,
  hideFreeExtras,
}: {
  booking: Booking;
  action?: ReactNode;
  paid?: string;
  image?: string;
  /** Booking 1 lists only the room; the free late check-out line appears from Extras on. */
  hideFreeExtras?: boolean;
}) {
  const s = summarise(booking);
  const rate = rates.find((r) => r.id === booking.rate)!;
  const rateNote = s.flexible ? `${rate.id === "pool-club" ? "Pool Club stay" : "Breakfast included"} · Free cancellation` : "Room only · Non-refundable";

  return (
    <div className="w-full overflow-hidden rounded-[8px] border border-line bg-surface">
      <div className="relative h-[170px]">
        <Image src={image ?? s.room.image} alt="" fill sizes="400px" className="object-cover" loading="eager" />
      </div>
      <div className="flex flex-col gap-[18px] p-[24px]">
        <div className="flex flex-col gap-[6px] whitespace-nowrap">
          <p className="t-label text-text-secondary">Your stay</p>
          <p className="t-h4 text-text">{s.room.name}</p>
          <p className="t-caption text-text-secondary">{rateNote}</p>
        </div>

        <div className="flex items-center justify-between border-y border-line py-[16px] whitespace-nowrap">
          <div className="flex flex-col gap-[2px]">
            <p className="t-label text-text-secondary">Arrive</p>
            <p className="t-name text-text">{fmtShort(booking.checkIn)}</p>
            <p className="t-caption text-text-secondary">{booking.extras["early-checkin"] ? "from 12:00" : "from 15:00"}</p>
          </div>
          <Image src="/icons/arrow-right-grey.svg" alt="to" width={20} height={20} unoptimized />
          <div className="flex flex-col items-end gap-[2px]">
            <p className="t-label text-text-secondary">Leave</p>
            <p className="t-name text-text">{fmtShort(booking.checkOut)}</p>
            <p className="t-caption text-text-secondary">by 11:00</p>
          </div>
        </div>

        <p className="whitespace-pre t-body-s text-text">
          {s.nights} {s.nights === 1 ? "night" : "nights"}  ·  {booking.guests} {booking.guests === 1 ? "adult" : "adults"}
        </p>

        <ul className="flex w-full flex-col gap-[10px] whitespace-nowrap t-body-s">
          {s.lines.map((l) => (
            <SummaryLine key={l.label} label={l.label} value={usd(l.amount)} />
          ))}
          {s.extraLines.filter(({ extra }) => !(hideFreeExtras && extra.per === "free")).map(({ extra, choice, amount }) => (
            <SummaryLine
              key={extra.id}
              label={extraSummaryLabel(extra, choice, s.nights)}
              value={extra.per === "free" ? "Free" : usd(amount)}
              accent={extra.per === "free"}
            />
          ))}
        </ul>

        <div className="flex items-baseline justify-between border-t border-line pt-[16px] whitespace-nowrap">
          <div className="flex flex-col gap-[2px]">
            <p className="t-name text-text">{paid ? "Total paid" : "Total"}</p>
            <p className="whitespace-pre t-caption text-text-secondary">{paid ?? "Taxes & fees included"}</p>
          </div>
          <p className="t-h3 text-text" aria-live="polite">{usd(s.total)}</p>
        </div>

        {action}

        <p className="flex items-center gap-[8px] t-caption text-text-secondary">
          <Image src="/icons/check-grey.svg" alt="" width={16} height={16} unoptimized />
          {s.flexible ? `Free cancellation until ${fmtShort(s.cancelBy)}, 15:00` : "Non-refundable: this rate can’t be cancelled"}
        </p>
      </div>
    </div>
  );
}

function SummaryLine({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <li className="flex justify-between">
      <span className="text-text-secondary">{label}</span>
      <span className={accent ? "text-text-accent" : "text-text"}>{value}</span>
    </li>
  );
}
