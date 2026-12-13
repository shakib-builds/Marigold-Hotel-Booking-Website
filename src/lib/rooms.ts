/**
 * Room data shared by Rooms & Suites, Room details and the booking flow.
 *
 * Prices are USD per night (user decision 2026-12-13: one currency, $).
 * Nightly "from" rates come from the Figma booking flow (Booking 1, 103:410):
 * its 3-night totals ÷ 3 — Garden $690, Sea View $882, Terrace $1,170,
 * Junior $1,380, Marigold $1,500, Cliff $2,400.
 */

export type RoomKind = "room" | "suite";

export type Room = {
  slug: string;
  name: string;
  /** Second word(s) set in olive italic in page titles. */
  titleSplit: [string, string];
  tag: string;
  kind: RoomKind;
  seaView: boolean;
  terrace: boolean;
  fromUsd: number;
  size: string;
  bed: string;
  view: string;
  guests: string;
  maxAdults: number;
  details: string;
  image: string;
};

export const rooms: Room[] = [
  {
    slug: "garden-room",
    name: "Garden Room",
    titleSplit: ["Garden", "Room"],
    tag: "Garden view",
    kind: "room",
    seaView: false,
    terrace: false,
    fromUsd: 230,
    size: "24 m²",
    bed: "Queen, 160 × 200",
    view: "Garden",
    guests: "Up to 2 adults",
    maxAdults: 2,
    details: "24 m²  ·  Queen bed  ·  Garden view  ·  Sleeps 2",
    image: "/images/room-garden.jpg",
  },
  {
    slug: "sea-view-room",
    name: "Sea View Room",
    titleSplit: ["Sea View", "Room"],
    tag: "Sea view",
    kind: "room",
    seaView: true,
    terrace: false,
    fromUsd: 294,
    size: "30 m²",
    bed: "King, 180 × 200",
    view: "Sea & garden",
    guests: "Up to 2 adults",
    maxAdults: 2,
    details: "30 m²  ·  King bed  ·  Private balcony  ·  Sleeps 2",
    image: "/images/room-sea-view.jpg",
  },
  {
    slug: "terrace-room",
    name: "Terrace Room",
    titleSplit: ["Terrace", "Room"],
    tag: "Terrace",
    kind: "room",
    seaView: true,
    terrace: true,
    fromUsd: 390,
    size: "34 m²",
    bed: "King, 180 × 200",
    view: "Sea, from the terrace",
    guests: "Up to 2 adults",
    maxAdults: 2,
    details: "34 m²  ·  King bed  ·  Sea-view terrace  ·  Sleeps 2",
    image: "/images/room-terrace-chairs.jpg",
  },
  {
    slug: "junior-suite",
    name: "Junior Suite",
    titleSplit: ["Junior", "Suite"],
    tag: "Suite",
    kind: "suite",
    seaView: false,
    terrace: false,
    fromUsd: 460,
    size: "40 m²",
    bed: "King, 180 × 200",
    view: "Garden",
    guests: "Up to 3 guests",
    maxAdults: 3,
    details: "40 m²  ·  King bed  ·  Lounge corner  ·  Sleeps 3",
    image: "/images/room-junior-suite-lounge.jpg",
  },
  {
    slug: "marigold-suite",
    name: "Marigold Suite",
    titleSplit: ["Marigold", "Suite"],
    tag: "Signature suite",
    kind: "suite",
    seaView: true,
    terrace: false,
    fromUsd: 500,
    size: "48 m²",
    bed: "King, 180 × 200",
    view: "Panoramic sea",
    guests: "Up to 2 adults",
    maxAdults: 2,
    details: "48 m²  ·  Soaking tub  ·  Panoramic sea view  ·  Sleeps 2",
    image: "/images/room-marigold-suite.jpg",
  },
  {
    slug: "cliff-penthouse",
    name: "Cliff Penthouse",
    titleSplit: ["Cliff", "Penthouse"],
    tag: "Penthouse",
    kind: "suite",
    seaView: true,
    terrace: true,
    fromUsd: 800,
    size: "72 m²",
    bed: "Two bedrooms",
    view: "Sea, from the rooftop",
    guests: "Up to 4 guests",
    maxAdults: 4,
    details: "72 m²  ·  Two bedrooms  ·  Rooftop terrace  ·  Sleeps 4",
    image: "/images/room-cliff-penthouse-balcony.jpg",
  },
];

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);

export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
