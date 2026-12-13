import Image from "@/components/Img";
import Link from "next/link";
import { chosenExtras, extraSentence, fmtLong, fmtShort, rates, summarise, transportCopy, type Booking } from "@/lib/booking";
import { routes } from "@/lib/routes";

/** The bordered Stay / Main guest / Extras / Arrival (/ Payment) table used in Booking 4 and 5. */
export function ReviewTable({ booking, editable, payment }: { booking: Booking; editable?: boolean; payment?: { title: string; sub: string } }) {
  const s = summarise(booking);
  const g = booking.guest;
  const rate = rates.find((r) => r.id === booking.rate)!;
  const ex = chosenExtras(booking).map(({ extra, choice }) => extraSentence(extra, choice));
  const rows = [
    {
      label: "Stay",
      title: `${s.room.name}  ·  ${rate.name}`,
      sub: `${fmtShort(booking.checkIn)} – ${fmtLong(booking.checkOut)}  ·  ${s.nights} ${s.nights === 1 ? "night" : "nights"}  ·  ${booking.guests} ${booking.guests === 1 ? "adult" : "adults"}`,
      href: `${routes.room(booking.room)}#stay-planner`,
    },
    {
      label: "Main guest",
      title: `${g.title} ${g.firstName} ${g.lastName}`,
      sub: `${g.email}  ·  ${g.phoneCode} ${g.phone}`,
      href: routes.booking.details,
    },
    { label: "Extras", title: ex[0], sub: ex.slice(1).join("  ·  "), href: routes.booking.extras },
    {
      label: "Arrival",
      title: `${transportCopy[g.transport].review}, around ${g.arrivalTime}`,
      sub: g.requests.trim() ? `“${g.requests.trim()}”` : "No special requests",
      href: routes.booking.details,
    },
    ...(payment ? [{ label: "Payment", ...payment, href: "" }] : []),
  ];
  return (
    <dl className="overflow-hidden rounded-[8px] border border-line">
      {rows.map((r, i) => (
        <div key={r.label} className={`flex items-start gap-[24px] px-[24px] py-[20px] ${i ? "border-t border-line" : ""}`}>
          <dt className="w-[120px] shrink-0 t-caption text-text-secondary">{r.label}</dt>
          <dd className="flex min-w-0 flex-1 flex-col gap-[4px] whitespace-pre-wrap">
            <span className="t-name text-text">{r.title}</span>
            {r.sub && <span className="t-caption text-text-secondary">{r.sub}</span>}
          </dd>
          {editable && r.href && (
            <Link href={r.href} className="flex items-center gap-[6px] t-caption text-text hover:opacity-70" aria-label={`Edit ${r.label.toLowerCase()}`}>
              <Image src="/icons/edit.svg" alt="" width={14} height={14} unoptimized />
              <span className="link-underline">Edit</span>
            </Link>
          )}
        </div>
      ))}
    </dl>
  );
}
