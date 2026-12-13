"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { Button } from "@/components/Button";
import { BookingSummary } from "@/components/booking/BookingSummary";
import { useBooking } from "@/components/booking/BookingProvider";
import { BackLink, OutlineButton, StepTitle, Stepper } from "@/components/booking/ui";
import {
  defaultChoice,
  extraDays,
  extraGroups,
  extras,
  fmtShort,
  nightsBetween,
  type Booking,
  type Extra,
  type ExtraChoice,
} from "@/lib/booking";
import { routes } from "@/lib/routes";

/** Figma "Booking 2 — Extras" (103:613). */
export default function ExtrasPage() {
  const { booking, update } = useBooking();

  const setChoice = (id: Extra["id"], c: ExtraChoice | undefined) =>
    update((b) => {
      const next = { ...b.extras };
      if (c) next[id] = c;
      else delete next[id];
      return { ...b, extras: next };
    });

  return (
    <>
      <div className="flex min-w-0 max-w-[880px] flex-1 flex-col gap-[40px]">
        <div className="flex flex-col gap-[16px]">
          <BackLink href={`${routes.room(booking.room)}#stay-planner`}>Back to room</BackLink>
          <StepTitle lead="Make it " accent="yours" />
          <p className="t-body-l text-text-secondary">
            Add a few things to your stay now, or later from Find my booking. Nothing is charged until you confirm.
          </p>
        </div>

        {extraGroups.map((g) => (
          <section key={g} aria-label={g} className="flex flex-col gap-[16px]">
            <h2 className="t-label text-text-secondary">{g}</h2>
            <div className="flex flex-wrap items-start gap-[16px]">
              {extras
                .filter((e) => e.group === g)
                .map((e) => (
                  <ExtraCard key={e.id} extra={e} booking={booking} onChange={(c) => setChoice(e.id, c)} />
                ))}
            </div>
          </section>
        ))}

        <Link href={routes.booking.details} className="flex items-center gap-[8px] link-underline t-link text-text hover:opacity-70">
          Skip extras for now
          <Image src="/icons/arrow-right.svg" alt="" width={16} height={16} unoptimized />
        </Link>
      </div>

      <aside className="sticky top-[24px] w-[clamp(320px,27.8vw,400px)] shrink-0">
        <BookingSummary booking={booking} action={<Button href={routes.booking.details} className="w-full">Continue to your details</Button>} />
      </aside>
    </>
  );
}

/** Figma "Extra / …": 432px card, selected = blush fill with 1.5px olive border. */
function ExtraCard({ extra: e, booking, onChange }: { extra: Extra; booking: Booking; onChange: (c?: ExtraChoice) => void }) {
  const included = e.per === "free";
  const choice = included ? {} : booking.extras[e.id];
  const selected = !!choice;
  const nights = nightsBetween(booking.checkIn, booking.checkOut);

  return (
    <article
      className={`flex w-[432px] flex-col gap-[14px] rounded-[8px] p-[20px] ${
        selected ? "border-[1.5px] border-action bg-surface-accent" : "border border-line"
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="flex size-[44px] items-center justify-center rounded-full bg-surface-accent">
          <Image src={`/icons/${e.icon}.svg`} alt="" width={20} height={20} unoptimized />
        </span>
        <p className={`t-name ${included ? "text-text-accent" : "text-text"}`}>{e.priceLabel}</p>
      </div>
      <div className="flex flex-col gap-[4px]">
        <h3 className="t-name text-text">{e.name}</h3>
        <p className="t-caption text-text-secondary">{e.desc}</p>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-[12px]">
        {!selected ? (
          <>
            <p className="t-caption text-text-secondary">Choose date at next step</p>
            <OutlineButton size="sm" onClick={() => onChange(defaultChoice(e, booking))} aria-label={`Add ${e.name}`}>
              Add
            </OutlineButton>
          </>
        ) : (
          <>
            <p className="flex items-center gap-[8px] whitespace-pre t-caption text-text-accent">
              <Image src="/icons/check-olive.svg" alt="" width={16} height={16} unoptimized />
              {selectedNote(e, choice!, nights)}
            </p>
            {included ? null : e.qty ? (
              <Stepper
                label={e.per === "way" ? "Journeys" : "Guests"}
                value={choice!.qty ?? 1}
                min={0}
                max={e.qty.max(booking.guests)}
                onChange={(n) => onChange(n < 1 ? undefined : { ...choice, qty: n })}
              />
            ) : e.times ? (
              <ChangeMenu extra={e} booking={booking} choice={choice!} onChange={onChange} />
            ) : (
              <button type="button" onClick={() => onChange(undefined)} className="cursor-pointer link-underline t-caption text-text hover:opacity-70">
                Remove
              </button>
            )}
          </>
        )}
      </div>
    </article>
  );
}

function selectedNote(e: Extra, c: ExtraChoice, nights: number) {
  if (e.per === "free") return "Included with your booking";
  if (e.per === "night") return `${nights} ${nights === 1 ? "night" : "nights"}  ·  from arrival`;
  if (e.per === "way") return `${fmtShort(c.date!)}  ·  ${(c.qty ?? 1) > 1 ? "Both ways" : "To the hotel"}`;
  if (e.times) return `${fmtShort(c.date!)}  ·  ${c.time}`;
  if (e.id === "early-checkin") return `${fmtShort(c.date!)}  ·  12:00`;
  return `${fmtShort(c.date!)}  ·  On arrival`;
}

/**
 * "Change" link from Figma. A native select laid over the link lists every day × time
 * of the stay, plus Remove — no extra space taken in the card.
 */
function ChangeMenu({
  extra: e,
  booking,
  choice,
  onChange,
}: {
  extra: Extra;
  booking: Booking;
  choice: ExtraChoice;
  onChange: (c?: ExtraChoice) => void;
}) {
  const value = `${choice.date}|${choice.time}`;
  return (
    <span className="relative block t-caption">
      <span className="link-underline text-text" aria-hidden>
        Change
      </span>
      <select
        aria-label={`Change ${e.name} day and time`}
        value={value}
        onChange={(ev) => {
          if (ev.target.value === "remove") return onChange(undefined);
          const [date, time] = ev.target.value.split("|");
          onChange({ ...choice, date, time });
        }}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {extraDays(e, booking).map((d) =>
          e.times!.map((t) => (
            <option key={`${d}|${t}`} value={`${d}|${t}`}>
              {fmtShort(d)} · {t}
            </option>
          )),
        )}
        <option value="remove">Remove from my stay</option>
      </select>
    </span>
  );
}
