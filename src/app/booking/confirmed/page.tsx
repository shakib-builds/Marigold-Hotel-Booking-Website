"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { BookingSummary } from "@/components/booking/BookingSummary";
import { ReviewTable } from "@/components/booking/ReviewTable";
import { OutlineButton, SectionTitle } from "@/components/booking/ui";
import {
  addDays,
  chosenExtras,
  findBooking,
  fmtLong,
  sampleConfirmed,
  STORAGE,
  summarise,
  type ConfirmedBooking,
} from "@/lib/booking";
import { routes } from "@/lib/routes";
import { usd } from "@/lib/rooms";

const paidWith = (b: ConfirmedBooking) =>
  b.payment.method === "card"
    ? `${b.payment.brand} ending ${b.payment.last4}`
    : b.payment.method === "apple-pay"
      ? "Apple Pay"
      : "MobilePay";

/** Figma "Booking 5 — Confirmed" (112:416). Shows ?ref=…, else the last booking, else the Figma sample. */
export default function ConfirmedPage() {
  const [b, setB] = useState<ConfirmedBooking>(sampleConfirmed);

  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref") ?? sessionStorage.getItem(STORAGE.last);
    const found = ref ? findBooking(ref) : undefined;
    // Reads browser storage, so it can only run after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (found) setB(found);
  }, []);

  const s = summarise(b);
  const g = b.guest;

  return (
    <>
      <div className="flex min-w-0 max-w-[880px] flex-1 flex-col gap-[48px]">
        <div className="flex flex-col gap-[16px]">
          <p className="flex items-center gap-[10px] t-label text-text-accent">
            <span className="flex size-[24px] items-center justify-center rounded-full bg-action">
              <Image src="/icons/check-white-small.svg" alt="" width={12} height={12} unoptimized />
            </span>
            Booking confirmed
          </p>
          <h1 className="whitespace-nowrap t-h2 text-text">
            See you <em className="text-text-accent">soon</em>, {g.firstName}
          </h1>
          <p className="t-body-l text-text-secondary">
            Your stay at Marigold House is booked and paid. We’ve sent the confirmation and receipt to {g.email}.
          </p>
        </div>

        <div className="flex items-center justify-between rounded-[8px] bg-surface-accent px-[28px] py-[24px]">
          <dl className="flex items-end gap-[48px] whitespace-nowrap">
            <div className="flex flex-col gap-[6px]">
              <dt className="t-label text-text-secondary">Booking reference</dt>
              <dd className="t-h4 text-text">{b.ref}</dd>
            </div>
            <div className="flex flex-col gap-[6px]">
              <dt className="t-label text-text-secondary">Status</dt>
              <dd className="t-name text-text">Confirmed · Paid</dd>
            </div>
            <div className="flex flex-col gap-[6px]">
              <dt className="t-label text-text-secondary">Booked on</dt>
              <dd className="t-name text-text">{fmtLong(b.bookedOn)}</dd>
            </div>
          </dl>
          <div className="flex gap-[12px]">
            <OutlineButton onClick={() => downloadIcs(b)}>Add to calendar</OutlineButton>
            <OutlineButton onClick={() => window.print()}>Download PDF</OutlineButton>
          </div>
        </div>

        <div className="relative h-[400px] w-full">
          <Image src="/images/confirmed-dusk.jpg" alt="The strait at dusk from a Marigold House room" fill sizes="880px" className="object-cover" loading="eager" />
        </div>

        <section className="flex flex-col gap-[20px]">
          <SectionTitle
            n="01"
            aside={
              <Link href={routes.findBooking} className="link-underline t-caption text-text hover:opacity-70">
                Manage booking →
              </Link>
            }
          >
            Your booking
          </SectionTitle>
          <ReviewTable
            booking={b}
            payment={{ title: `${usd(s.total)} paid with ${paidWith(b)}`, sub: `Charged ${fmtLong(b.bookedOn)}  ·  Receipt sent to ${g.email}` }}
          />
        </section>

        <section className="flex flex-col gap-[20px]">
          <SectionTitle n="02">Your plans for the stay</SectionTitle>
          <ol className="overflow-hidden rounded-[8px] border border-line">
            {itinerary(b).map((r, i) => (
              <li key={i} className={`flex items-start gap-[24px] px-[24px] py-[20px] ${i ? "border-t border-line" : ""}`}>
                <p className="w-[120px] shrink-0 t-caption text-text-secondary">{r.day}</p>
                <p className="w-[56px] shrink-0 t-name text-text-accent">{r.time}</p>
                <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                  <p className="t-name text-text">{r.title}</p>
                  <p className="whitespace-pre-wrap t-caption text-text-secondary">{r.sub}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-[20px]">
          <SectionTitle n="03">Before you arrive</SectionTitle>
          <div className="flex items-start gap-[24px]">
            <ArriveCard
              image="/images/confirmed-harbour.jpg"
              label="Getting here"
              title="45 minutes up the coast"
              text="Follow Strandvejen north along the water from Copenhagen, or take the coastal train to Helsingør. Parking is free for guests."
              link={{ label: "Get directions →", href: "https://www.google.com/maps/search/?api=1&query=Helsing%C3%B8r" }}
            />
            <ArriveCard
              image="/images/confirmed-breakfast.jpg"
              label="Breakfast"
              title="Served on the veranda"
              text="Every morning from 07:00 to 10:30, included in your rate. Tell us about allergies and we’ll plan around them."
              link={{ label: "Add dietary needs →", href: `mailto:stay@marigoldhouse.dk?subject=Dietary%20needs%20${b.ref}` }}
            />
            <ArriveCard
              image="/images/confirmed-pool.jpg"
              label="Pool Club"
              title="Yours from check-in"
              text="The heated pool, sauna and garden terrace are open 07:00–21:00. Robes and towels are waiting in your room."
              link={{ label: "See the Pool Club →", href: routes.wellness }}
            />
          </div>
        </section>

        <section className="flex flex-col gap-[20px]">
          <SectionTitle n="04">Need to change something?</SectionTitle>
          <div className="flex flex-col gap-[20px] rounded-[8px] bg-surface-accent p-[28px]">
            <div className="flex flex-col gap-[6px]">
              <p className="t-name text-text">
                {s.flexible ? `Free cancellation until ${fmtLong(s.cancelBy)}, 15:00` : "This booking is non-refundable"}
              </p>
              <p className="t-body-s text-text-secondary">
                {s.flexible ? `After that, the first night (${usd(s.firstNight)}) is charged. ` : ""}
                You can change your dates, guests or extras online at any time, or write to us and we’ll sort it out.
              </p>
            </div>
            <div className="flex gap-[12px]">
              <Button href={routes.findBooking}>Manage booking</Button>
              <OutlineButton href={routes.contact}>Contact the hotel</OutlineButton>
            </div>
          </div>
        </section>
      </div>

      <aside className="sticky top-[24px] flex w-[clamp(320px,27.8vw,400px)] shrink-0 flex-col gap-[24px]">
        <BookingSummary booking={b} paid={`${paidWith(b)}  ·  Taxes included`} image={b.room === "sea-view-room" ? "/images/confirmed-room.jpg" : undefined} />
        <div className="flex flex-col gap-[12px] rounded-[8px] border border-line bg-surface p-[24px]">
          <p className="t-label text-text-secondary">Need help?</p>
          <p className="t-h5 text-text">We’re here around the clock</p>
          <p className="t-body-s text-text-secondary">A special request, a question about getting here or a change of plans — just ask.</p>
          <div className="flex flex-col gap-[4px] pt-[4px] t-body-s text-text">
            <a href="tel:+4549000000" className="font-medium">+45 49 00 00 00</a>
            <a href="mailto:stay@marigoldhouse.dk" className="link-underline">stay@marigoldhouse.dk</a>
          </div>
        </div>
      </aside>
    </>
  );
}

function ArriveCard({ image, label, title, text, link }: { image: string; label: string; title: string; text: string; link: { label: string; href: string } }) {
  return (
    <article className="flex min-w-0 flex-1 flex-col gap-[20px]">
      <div className="relative h-[200px] w-full">
        <Image src={image} alt="" fill sizes="280px" className="object-cover" />
      </div>
      <div className="flex flex-col gap-[8px]">
        <p className="t-label text-text-secondary">{label}</p>
        <h3 className="t-h6 text-text">{title}</h3>
        <p className="t-body-s text-text-secondary">{text}</p>
        <Link href={link.href} className="link-underline t-caption text-text hover:opacity-70">{link.label}</Link>
      </div>
    </article>
  );
}

function itinerary(b: ConfirmedBooking) {
  const early = !!b.extras["early-checkin"];
  const arrive = early ? "12:00" : "15:00";
  const rows = [
    {
      date: b.checkIn,
      time: arrive,
      title: "Arrival and check-in",
      sub: `Your room is ready from ${arrive}.${b.guest.requests.trim() ? " We’ve noted your request and will do our best to arrange it." : ""}`,
    },
  ];
  for (const { extra, choice } of chosenExtras(b)) {
    if (extra.times && choice.date) {
      const who = extra.per === "person" ? ` for ${choice.qty ?? 1}` : "";
      rows.push({ date: choice.date, time: choice.time!, title: `${extra.short}${who}`, sub: extra.where ?? "" });
    }
  }
  if (b.extras["airport-transfer"]) {
    rows.push({ date: b.checkIn, time: early ? "11:00" : "14:00", title: "Airport transfer", sub: "Your driver meets you in Arrivals at Copenhagen Airport" });
  }
  rows.push({
    date: b.checkOut,
    time: "13:00",
    title: "Late check-out",
    sub: "Included with your booking  ·  Leave your bags at reception any time",
  });
  return rows
    .sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time))
    .map((r) => ({ ...r, day: fmtLong(r.date).slice(0, -5) }));
}

function downloadIcs(b: ConfirmedBooking) {
  const d = (s: string) => s.replaceAll("-", "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Marigold House//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${b.ref}@marigoldhouse.dk`,
    `DTSTART;VALUE=DATE:${d(b.checkIn)}`,
    `DTEND;VALUE=DATE:${d(addDays(b.checkOut, 0))}`,
    `SUMMARY:Marigold House — ${summarise(b).room.name}`,
    `DESCRIPTION:Booking reference ${b.ref}`,
    "LOCATION:Marigold House\\, Helsingør",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `marigold-${b.ref}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}
