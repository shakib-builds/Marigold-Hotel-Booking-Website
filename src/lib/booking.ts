/**
 * Booking flow data and pricing (Figma Booking 1–5: 103:410, 103:613, 104:413, 104:632, 112:416).
 *
 * All prices USD. The Figma sample stay — Sea View Room, Fri 18 → Mon 21 Dec 2026,
 * 2 adults, breakfast rate, couples ritual + tasting menu for 2 — totals $1,500,
 * and these rules reproduce it exactly:
 *   room only      = nightly rate × nights                          ($882)
 *   flexible room  = room only ÷ 0.9 (non-refundable saves 10%)      ($980)
 *   breakfast      = $15 per guest per night                          ($90)
 *   Pool Club      = breakfast rate + $40 per night                   ($1,190)
 */

import { getRoom, rooms, type Room } from "./rooms";

/* ---------- dates ---------- */

export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parseIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (s: string, n: number) => {
  const d = parseIso(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
export const nightsBetween = (a: string, b: string) =>
  Math.round((parseIso(b).getTime() - parseIso(a).getTime()) / 86_400_000);
/** Every date from `a` to `b`, both included. */
export const daysBetween = (a: string, b: string) =>
  Array.from({ length: nightsBetween(a, b) + 1 }, (_, i) => addDays(a, i));

const W = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "Fri 18 Dec" */
export const fmtShort = (s: string) => {
  const d = parseIso(s);
  return `${W[d.getDay()]} ${d.getDate()} ${M[d.getMonth()]}`;
};
/** "Fri, 18 Dec 2026" */
export const fmtComma = (s: string) => {
  const d = parseIso(s);
  return `${W[d.getDay()]}, ${d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`;
};
/** "Fri 18 Dec 2026" */
export const fmtLong = (s: string) => `${fmtShort(s)} ${parseIso(s).getFullYear()}`;
/** "15–18 Dec" */
export const fmtRange = (a: string, b: string) => {
  const x = parseIso(a), y = parseIso(b);
  return x.getMonth() === y.getMonth()
    ? `${x.getDate()}–${y.getDate()} ${M[y.getMonth()]}`
    : `${x.getDate()} ${M[x.getMonth()]} – ${y.getDate()} ${M[y.getMonth()]}`;
};

/* ---------- rooms in the booking flow ---------- */

/** Short spec line and blurb used in Booking 1. Sea View copy is from Figma; the rest is placeholder. */
export const bookingRoomCopy: Record<string, { short: string; blurb: string; left?: number }> = {
  "garden-room": {
    short: "24 m²  ·  Queen bed  ·  Garden view",
    blurb: "Linen-white walls open onto the cypress garden. Queen bed, rain shower and a writing desk by the window.",
  },
  "sea-view-room": {
    short: "30 m²  ·  King bed  ·  Private balcony",
    blurb: "Painted shutters open onto the strait. Rain shower, Danish linen and a deep armchair by the window.",
    left: 2,
  },
  "terrace-room": {
    short: "34 m²  ·  King bed  ·  Sea-view terrace",
    blurb: "A private terrace above the water with two loungers. King bed, stone bathroom and a reading corner.",
  },
  "junior-suite": {
    short: "40 m²  ·  Lounge corner  ·  Sleeps 3",
    blurb: "A separate lounge corner with a daybed for a third guest. Walk-in shower and views over the garden to the sea.",
  },
  "marigold-suite": {
    short: "48 m²  ·  Soaking tub  ·  Panoramic view",
    blurb: "Our corner suite with windows on two sides and a soaking tub facing the strait.",
  },
  "cliff-penthouse": {
    short: "72 m²  ·  Two bedrooms  ·  Rooftop terrace",
    blurb: "Two bedrooms under the eaves and a rooftop terrace with the whole coast in view.",
  },
};

/** Marigold Suite is fully booked on the nights of 18–20 Dec 2026, as in Figma. */
const soldOutNights: Record<string, string[]> = {
  "marigold-suite": ["2026-12-18", "2026-12-19", "2026-12-20"],
};
export const isSoldOut = (slug: string, checkIn: string, checkOut: string) => {
  const nights = daysBetween(checkIn, checkOut).slice(0, -1);
  return (soldOutNights[slug] ?? []).some((n) => nights.includes(n));
};
/** The alternative dates Figma offers for a sold-out room: the same length, ending on arrival day. */
export const alternativeDates = (checkIn: string, checkOut: string) => {
  const n = nightsBetween(checkIn, checkOut);
  return { checkIn: addDays(checkIn, -n), checkOut: checkIn };
};

/* ---------- rates ---------- */

export type RateId = "room-only" | "breakfast" | "pool-club";

export const rates: { id: RateId; name: string; sub: (b: Booking) => string; badge?: string }[] = [
  { id: "room-only", name: "Room only", sub: () => "Non-refundable  ·  Pay now and save 10%" },
  {
    id: "breakfast",
    name: "Breakfast included",
    badge: "Recommended",
    sub: (b) => `Breakfast for ${b.guests}  ·  Free cancellation until ${fmtShort(addDays(b.checkIn, -1))}`,
  },
  { id: "pool-club", name: "Pool Club stay", sub: () => "Breakfast  ·  $60 spa credit  ·  Check-out at 14:00" },
];

export const BREAKFAST_PER_GUEST_NIGHT = 15;
const POOL_CLUB_PER_NIGHT = 40;

export function rateLines(room: Room, rate: RateId, nights: number, guests: number) {
  const base = room.fromUsd * nights;
  const flex = Math.round(base / 0.9);
  const plural = nights === 1 ? "night" : "nights";
  if (rate === "room-only") return [{ label: `${room.name} × ${nights} ${plural}`, amount: base }];
  const lines = [
    { label: `${room.name} × ${nights} ${plural}`, amount: flex },
    { label: `Breakfast for ${guests}`, amount: BREAKFAST_PER_GUEST_NIGHT * guests * nights },
  ];
  if (rate === "pool-club") lines.push({ label: "Pool Club perks", amount: POOL_CLUB_PER_NIGHT * nights });
  return lines;
}
export const rateTotal = (room: Room, rate: RateId, nights: number, guests: number) =>
  rateLines(room, rate, nights, guests).reduce((s, l) => s + l.amount, 0);

/* ---------- extras ---------- */

export type ExtraGroup = "Wellness" | "Dining" | "Arrival & departure" | "Special touches";
export type ExtraId =
  | "couples-ritual"
  | "signature-massage"
  | "tasting-menu"
  | "breakfast-in-bed"
  | "late-checkout"
  | "early-checkin"
  | "airport-transfer"
  | "parking"
  | "flowers";

export type Extra = {
  id: ExtraId;
  group: ExtraGroup;
  icon: string;
  name: string;
  /** Shorter name for summaries ("Tasting menu"). */
  short: string;
  desc: string;
  price: number;
  priceLabel: string;
  /** How the price multiplies. */
  per: "stay" | "person" | "night" | "way" | "free";
  /** Bookable times; when set the guest picks a day and time. */
  times?: string[];
  /** Days it can happen on: whole stay, mornings after a night, or arrival day only. */
  days?: "nights" | "mornings" | "arrival";
  /** Quantity stepper (people or ways). */
  qty?: { min: number; max: (guests: number) => number; label: (n: number) => string };
  /** Where it happens, for the confirmation itinerary. */
  where?: string;
};

export const extras: Extra[] = [
  {
    id: "couples-ritual", group: "Wellness", icon: "spa", name: "Couples ritual", short: "Couples ritual",
    desc: "Massage side by side, then sauna time together. 90 min.", price: 240, priceLabel: "$240", per: "stay",
    times: ["11:00", "13:00", "15:00", "17:00"], days: "nights",
    where: "Pool Club  ·  90 minutes  ·  Please arrive 15 minutes early",
  },
  {
    id: "signature-massage", group: "Wellness", icon: "spa", name: "Signature massage", short: "Signature massage",
    desc: "Warm oil and stones, 75 min, for one person.", price: 120, priceLabel: "$120", per: "stay",
    times: ["11:00", "13:00", "15:00", "17:00"], days: "nights",
    where: "Pool Club  ·  75 minutes  ·  Please arrive 15 minutes early",
  },
  {
    id: "tasting-menu", group: "Dining", icon: "dinner", name: "Five-course tasting menu", short: "Tasting menu",
    desc: "Our chef’s seasonal menu in the restaurant.", price: 95, priceLabel: "$95 / person", per: "person",
    times: ["18:30", "19:30", "20:30"], days: "nights",
    qty: { min: 1, max: (g) => Math.max(g, 2) + 2, label: (n) => `${n}` },
    where: "The Veranda  ·  Seven courses from the Nordic coast",
  },
  {
    id: "breakfast-in-bed", group: "Dining", icon: "coffee-small", name: "Breakfast in bed", short: "Breakfast in bed",
    desc: "Served to your room between 07:00 and 10:30.", price: 18, priceLabel: "$18 / person", per: "person",
    times: ["07:30", "08:30", "09:30", "10:30"], days: "mornings",
    qty: { min: 1, max: (g) => g, label: (n) => `${n}` },
    where: "In your room  ·  Coffee, pastries and fruit",
  },
  {
    id: "late-checkout", group: "Arrival & departure", icon: "clock", name: "Late check-out until 13:00",
    short: "Late check-out 13:00", desc: "Our book-direct gift, subject to availability.", price: 0,
    priceLabel: "Free", per: "free",
  },
  {
    id: "early-checkin", group: "Arrival & departure", icon: "clock", name: "Early check-in from 12:00",
    short: "Early check-in 12:00", desc: "Start your stay a few hours earlier.", price: 40, priceLabel: "$40",
    per: "stay", days: "arrival",
  },
  {
    id: "airport-transfer", group: "Arrival & departure", icon: "car", name: "Airport transfer", short: "Airport transfer",
    desc: "Private car from Copenhagen Airport, about 45 min.", price: 85, priceLabel: "$85 each way", per: "way",
    days: "arrival", qty: { min: 1, max: () => 2, label: (n) => `${n}` },
  },
  {
    id: "parking", group: "Arrival & departure", icon: "parking", name: "Parking", short: "Parking",
    desc: "Secure parking next to the hotel.", price: 20, priceLabel: "$20 / night", per: "night",
  },
  {
    id: "flowers", group: "Special touches", icon: "flower", name: "Flowers & champagne", short: "Flowers & champagne",
    desc: "Waiting in your room when you arrive.", price: 65, priceLabel: "$65", per: "stay", days: "arrival",
  },
];
export const extraGroups: ExtraGroup[] = ["Wellness", "Dining", "Arrival & departure", "Special touches"];
export const getExtra = (id: ExtraId) => extras.find((e) => e.id === id)!;

export type ExtraChoice = { date?: string; time?: string; qty?: number };

/** Days an extra can be booked on during this stay. */
export function extraDays(e: Extra, b: Pick<Booking, "checkIn" | "checkOut">) {
  const all = daysBetween(b.checkIn, b.checkOut);
  if (e.days === "arrival") return [b.checkIn];
  if (e.days === "mornings") return all.slice(1);
  return all.slice(0, -1);
}

export function extraAmount(e: Extra, c: ExtraChoice, nights: number) {
  switch (e.per) {
    case "free": return 0;
    case "person":
    case "way": return e.price * (c.qty ?? 1);
    case "night": return e.price * nights;
    default: return e.price;
  }
}

/** Default choice when a guest taps Add: the first full day of the stay at the usual time. */
export function defaultChoice(e: Extra, b: Booking): ExtraChoice {
  const days = extraDays(e, b);
  const date = e.days === "arrival" ? b.checkIn : days[Math.min(1, days.length - 1)] ?? b.checkIn;
  return {
    date: e.times || e.days ? date : undefined,
    time: e.times ? e.times[Math.floor(e.times.length / 2)] : undefined,
    qty: e.qty ? (e.per === "person" ? Math.min(b.guests, e.qty.max(b.guests)) : 1) : undefined,
  };
}

/** Selected extras in display order, with the free late check-out last. */
export function chosenExtras(b: Booking) {
  const nights = nightsBetween(b.checkIn, b.checkOut);
  const list = extras
    .filter((e) => e.id !== "late-checkout" && b.extras[e.id])
    .map((e) => ({ extra: e, choice: b.extras[e.id]!, amount: extraAmount(e, b.extras[e.id]!, nights) }));
  const late = getExtra("late-checkout");
  return [...list, { extra: late, choice: {}, amount: 0 }];
}

/** "Couples ritual · Sat 19 Dec", "Tasting menu × 2 · Sat 19 Dec", "Parking × 3 nights" */
export function extraSummaryLabel(e: Extra, c: ExtraChoice, nights: number) {
  if (e.per === "free") return e.short;
  if (e.per === "night") return `${e.short} × ${nights} ${nights === 1 ? "night" : "nights"}`;
  const qty = e.qty && (c.qty ?? 1) > 1 ? ` × ${c.qty}` : "";
  const day = e.times && c.date ? ` · ${fmtShort(c.date)}` : "";
  return `${e.short}${qty}${day}`;
}

/** "Couples ritual, Sat 19 Dec at 15:00", "Tasting menu for 2, Sat 19 Dec at 19:30" */
export function extraSentence(e: Extra, c: ExtraChoice) {
  if (e.per === "free") return e.short;
  const who = e.per === "person" ? ` for ${c.qty ?? 1}` : e.per === "way" ? ((c.qty ?? 1) > 1 ? ", both ways" : ", one way") : "";
  const when = e.times && c.date ? `, ${fmtShort(c.date)} at ${c.time}` : "";
  return `${e.short}${who}${when}`;
}

/* ---------- guest details ---------- */

export type Transport = "car" | "train" | "airport";
export type Guest = {
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneCode: string;
  phone: string;
  country: string;
  forSomeoneElse: boolean;
  bookerName: string;
  arrivalTime: string;
  transport: Transport;
  requests: string;
  saveDetails: boolean;
  offers: boolean;
};

export const arrivalTimes = ["12:00 – 13:00", "13:00 – 14:00", "14:00 – 15:00", "15:00 – 16:00", "16:00 – 17:00", "17:00 – 18:00", "18:00 – 20:00", "After 20:00"];
export const titles = ["Ms", "Mrs", "Mr", "Mx", "Dr"];
export const phoneCodes = [
  { code: "+45", flag: "🇩🇰" }, { code: "+46", flag: "🇸🇪" }, { code: "+47", flag: "🇳🇴" },
  { code: "+49", flag: "🇩🇪" }, { code: "+44", flag: "🇬🇧" }, { code: "+1", flag: "🇺🇸" },
];
export const countries = ["Denmark", "Sweden", "Norway", "Germany", "United Kingdom", "United States", "Other"];
export const transportCopy: Record<Transport, { name: string; sub: string; icon: string; review: string }> = {
  car: { name: "By car", sub: "Parking added at check-in", icon: "car", review: "By car" },
  train: { name: "By train", sub: "10 min walk from station", icon: "train", review: "By train" },
  airport: { name: "From the airport", sub: "Add a transfer", icon: "plane", review: "From the airport" },
};

/* ---------- the booking ---------- */

export type Booking = {
  room: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rate: RateId;
  extras: Partial<Record<ExtraId, ExtraChoice>>;
  guest: Guest;
};

export type PaymentMethod = "card" | "apple-pay" | "mobilepay";
export type ConfirmedBooking = Booking & {
  ref: string;
  bookedOn: string;
  payment: { method: PaymentMethod; brand?: string; last4?: string };
};

/** Figma's sample stay (Booking 1): the starting point of the flow, before any extras. */
export const defaultBooking: Booking = {
  room: "sea-view-room",
  checkIn: "2026-12-18",
  checkOut: "2026-12-21",
  guests: 2,
  rate: "breakfast",
  extras: {},
  guest: {
    title: "Ms",
    firstName: "Anna",
    lastName: "Jensen",
    email: "anna.jensen@email.com",
    phoneCode: "+45",
    phone: "20 12 34 56",
    country: "Denmark",
    forSomeoneElse: false,
    bookerName: "",
    arrivalTime: "15:00 – 16:00",
    transport: "car",
    requests: "We’re celebrating our anniversary — a quiet room would be lovely.",
    saveDetails: true,
    offers: false,
  },
};

/** The booking shown in Figma's Booking 5, findable from Find my booking. */
export const sampleConfirmed: ConfirmedBooking = {
  ...defaultBooking,
  extras: {
    "couples-ritual": { date: "2026-12-19", time: "15:00" },
    "tasting-menu": { date: "2026-12-19", time: "19:30", qty: 2 },
  },
  ref: "MH-2612-4821",
  bookedOn: "2026-12-11",
  payment: { method: "card", brand: "Visa", last4: "4242" },
};

export function summarise(b: Booking) {
  const room = getRoom(b.room) ?? rooms[1];
  const nights = Math.max(1, nightsBetween(b.checkIn, b.checkOut));
  const lines = rateLines(room, b.rate, nights, b.guests);
  const extraLines = chosenExtras(b);
  const total = lines.reduce((s, l) => s + l.amount, 0) + extraLines.reduce((s, l) => s + l.amount, 0);
  const flexible = b.rate !== "room-only";
  const cancelBy = addDays(b.checkIn, -1);
  const firstNight = Math.round(rateTotal(room, b.rate, nights, b.guests) / nights);
  return { room, nights, lines, extraLines, total, flexible, cancelBy, firstNight };
}

/** Keep the booking consistent after dates, guests or room change. */
export function normalise(b: Booking): Booking {
  const room = getRoom(b.room) ?? rooms[1];
  const guests = Math.min(Math.max(1, b.guests), room.maxAdults);
  const next: Booking = { ...b, guests, extras: {} };
  for (const e of extras) {
    const c = b.extras[e.id];
    if (!c || e.id === "late-checkout") continue;
    const days = extraDays(e, next);
    if (!days.length) continue;
    const fixed = { ...c };
    if (fixed.date && !days.includes(fixed.date)) fixed.date = days[Math.min(1, days.length - 1)];
    if (e.qty && fixed.qty) fixed.qty = Math.min(fixed.qty, e.qty.max(guests));
    next.extras[e.id] = fixed;
  }
  return next;
}

export function bookingReference(checkIn: string) {
  const d = parseIso(checkIn);
  const yymm = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}`;
  return `MH-${yymm}-${String(Math.floor(1000 + Math.random() * 9000))}`;
}

export const STORAGE = { draft: "marigold.booking", bookings: "marigold.bookings", last: "marigold.lastRef" };

export function savedBookings(): ConfirmedBooking[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE.bookings) ?? "[]");
  } catch {
    return [];
  }
}
export function findBooking(ref: string, email?: string) {
  const r = ref.trim().toUpperCase();
  const all = [...savedBookings(), sampleConfirmed];
  return all.find((b) => b.ref === r && (email === undefined || b.guest.email.toLowerCase() === email.trim().toLowerCase()));
}
