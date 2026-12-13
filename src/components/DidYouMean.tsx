"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { offers } from "@/lib/offers";
import { routes } from "@/lib/routes";
import { rooms } from "@/lib/rooms";

const pages: { label: string; href: string }[] = [
  { label: "Rooms & Suites", href: routes.rooms },
  { label: "Wellness", href: routes.wellness },
  { label: "Dining", href: routes.dining },
  { label: "Meetings & events", href: routes.meetings },
  { label: "Special offers", href: routes.offers },
  { label: "Our story", href: routes.ourStory },
  { label: "Contact", href: routes.contact },
  { label: "Find my booking", href: routes.findBooking },
  { label: "Privacy, terms & cookies", href: routes.legal },
  ...rooms.map((r) => ({ label: r.name, href: routes.room(r.slug) })),
  ...offers.map((o) => ({ label: o.name, href: routes.offer(o.slug) })),
];

/** Edit distance between two strings (how many letters to add, remove or change). */
function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** 404 helper: suggests the page whose address is closest to the mistyped one ("/welness" → Wellness). */
export function DidYouMean() {
  const path = usePathname().toLowerCase().replace(/\/+$/, "");
  const last = path.split("/").pop() ?? "";
  let best: (typeof pages)[number] | null = null;
  let score = Infinity;
  for (const p of pages) {
    const target = p.href.split("/").pop() ?? "";
    const s = Math.min(distance(path, p.href), distance(last, target));
    if (s < score) [best, score] = [p, s];
  }
  // Only suggest when it is a near miss (a few letters off).
  if (!best || !last || score > Math.max(2, Math.floor(last.length / 3))) return null;
  return (
    <p className="t-body text-text">
      Did you mean{" "}
      <Link href={best.href} className="link-underline">
        {best.label}
      </Link>
      ?
    </p>
  );
}
