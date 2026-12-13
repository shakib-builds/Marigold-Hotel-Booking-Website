/**
 * Special offers, from Figma "Special Offers" (116:524) and "Offer — Spa escape" (117:549).
 * Figma prices are in DKK; they are shown here in USD (about 6.9 DKK to the dollar).
 * Only Spa escape has its own Figma page; the other three reuse its layout with
 * placeholder copy written to match the card text.
 */

export type OfferCategory = "spa" | "dining" | "long" | "seasonal";

export type Offer = {
  slug: string;
  name: string;
  category: OfferCategory;
  tag: string;
  image: string;
  /** Card price line: lead / value / unit. */
  price: { lead: string; value: string; unit: string };
  details: string;
  /** Days until the offer ends, for "Ending soon" sorting. */
  endsIn: number;
  /** Lowest price for sorting, USD. */
  sortPrice: number;
  hero: { label: string; title: [string, string]; text: string; alt: string };
  numbers: { value: string; label: string }[];
  included: { heading: [string, string]; rows: { label: string; value: string }[] };
  booking: {
    room: string;
    nights: number;
    /** First allowed arrival and how many to list. */
    firstArrival: string;
    arrivalCount: number;
    /** Weekdays allowed (0 = Sunday). */
    weekdays: number[];
    defaultArrival: string;
    extra: { id: string; label: string; options: string[]; selected?: number };
  };
  gallery: { heading: [string, string]; images: { src: string; alt: string }[] };
  smallPrint: { label: string; value: string }[];
};

export const offerCategories: { id: OfferCategory | "all"; label: string }[] = [
  { id: "all", label: "All offers" },
  { id: "spa", label: "Spa" },
  { id: "dining", label: "Dining" },
  { id: "long", label: "Long stays" },
  { id: "seasonal", label: "Seasonal" },
];

export const offers: Offer[] = [
  {
    slug: "spa-escape",
    name: "Spa escape",
    category: "spa",
    tag: "Spa",
    image: "/images/offer-spa-escape.jpg",
    price: { lead: "from", value: "$490", unit: "/ 2 guests" },
    details: "1 night  ·  Couples ritual  ·  Pool Club  ·  Breakfast",
    endsIn: 138,
    sortPrice: 490,
    hero: {
      label: "Spa escape  ·  1 night for two",
      title: ["A night to", "unwind"],
      text: "One night in a sea-view room, a 90-minute couples ritual and the Pool Club all day. Breakfast on the veranda the next morning.",
      alt: "A hot-stone massage with white flowers",
    },
    numbers: [
      { value: "$490", label: "For two, all included" },
      { value: "90 min", label: "Couples ritual with warm oils" },
      { value: "07–21", label: "Pool Club, pool and heat rooms" },
      { value: "13:00", label: "Late check-out on your last day" },
    ],
    included: {
      heading: ["Everything for", "a slow day"],
      rows: [
        { label: "Room", value: "Sea View Room for two, with balcony" },
        { label: "Treatment", value: "Couples ritual, 90 minutes" },
        { label: "Pool Club", value: "Pool, sauna, steam and cold plunge, all day" },
        { label: "Breakfast", value: "On the veranda, 07:00–10:30" },
        { label: "Check-out", value: "Late check-out until 13:00" },
      ],
    },
    booking: {
      room: "sea-view-room",
      nights: 1,
      firstArrival: "2027-01-04",
      arrivalCount: 30,
      weekdays: [0, 1, 2, 3, 4],
      defaultArrival: "2027-01-17",
      extra: { id: "ritual", label: "Ritual time", options: ["Mon, 10:00", "Mon, 11:00", "Mon, 14:00", "Mon, 16:00"], selected: 1 },
    },
    gallery: {
      heading: ["Slow ", "moments"],
      images: [
        { src: "/images/offer-gallery-1.jpg", alt: "Folded white towels" },
        { src: "/images/offer-gallery-2.jpg", alt: "Sunset over the strait" },
        { src: "/images/offer-gallery-3.jpg", alt: "Crisp white bed linen" },
      ],
    },
    smallPrint: [
      { label: "Valid", value: "Sunday to Thursday, 4 January – 30 April 2027" },
      { label: "Treatment", value: "On your first full day; we confirm the time by email" },
      { label: "Extra night", value: "Add a night for $240, breakfast included" },
      { label: "Combine", value: "Can’t be combined with other offers" },
    ],
  },
  {
    slug: "stay-longer",
    name: "Stay longer",
    category: "long",
    tag: "Long stays",
    image: "/images/offer-stay-longer.jpg",
    price: { lead: "save", value: "15%", unit: "on 3+ nights" },
    details: "3 nights or more  ·  Breakfast in bed on day one  ·  Late check-out",
    endsIn: 365,
    sortPrice: 650,
    hero: {
      label: "Stay longer  ·  3 nights or more",
      title: ["Slow down,", "stay on"],
      text: "Book three nights or more and save 15% on any room. Breakfast in bed on your first morning and late check-out when you leave.",
      alt: "Breakfast in bed on a tray",
    },
    numbers: [
      { value: "15%", label: "Off every night of your stay" },
      { value: "3+", label: "Nights, any room" },
      { value: "Day 1", label: "Breakfast in bed" },
      { value: "13:00", label: "Late check-out on your last day" },
    ],
    included: {
      heading: ["More time,", "for less"],
      rows: [
        { label: "Room", value: "Any room or suite, 3 nights or more" },
        { label: "Saving", value: "15% off the flexible rate" },
        { label: "First morning", value: "Breakfast in bed, served at a time you choose" },
        { label: "Breakfast", value: "On the veranda every other morning, 07:00–10:30" },
        { label: "Check-out", value: "Late check-out until 13:00" },
      ],
    },
    booking: {
      room: "sea-view-room",
      nights: 3,
      firstArrival: "2026-12-14",
      arrivalCount: 40,
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      defaultArrival: "2026-12-18",
      extra: { id: "breakfast", label: "Breakfast in bed", options: ["08:00", "08:30", "09:00", "09:30", "10:00"], selected: 2 },
    },
    gallery: {
      heading: ["Long ", "mornings"],
      images: [
        { src: "/images/confirmed-breakfast.jpg", alt: "Breakfast on the veranda" },
        { src: "/images/intro-sea-from-room.jpg", alt: "The sea seen from a room" },
        { src: "/images/room-stone-bathroom-bath.jpg", alt: "A bright bathroom with stone basins and a freestanding bath" },
      ],
    },
    smallPrint: [
      { label: "Valid", value: "All year, for stays of 3 nights or more" },
      { label: "Rate", value: "15% off the flexible rate, free cancellation up to 48 hours before" },
      { label: "Breakfast in bed", value: "On your first morning; tell us the time when you book" },
      { label: "Combine", value: "Can’t be combined with other offers" },
    ],
  },
  {
    slug: "winter-by-the-sea",
    name: "Winter by the sea",
    category: "seasonal",
    tag: "Seasonal",
    image: "/images/offer-winter.jpg",
    price: { lead: "from", value: "$240", unit: "/ night" },
    details: "Nov – Feb  ·  Sauna evening  ·  Hot drinks by the fire",
    endsIn: 77,
    sortPrice: 240,
    hero: {
      label: "Winter by the sea  ·  November – February",
      title: ["Winter on", "the strait"],
      text: "Short days, long evenings. A private sauna evening, hot drinks by the fire and a sea-view room to come back to.",
      alt: "A sailing boat on the strait in winter",
    },
    numbers: [
      { value: "$240", label: "Per night, breakfast included" },
      { value: "60 min", label: "Private sauna evening" },
      { value: "Nov–Feb", label: "Arrive any day of the week" },
      { value: "13:00", label: "Late check-out on your last day" },
    ],
    included: {
      heading: ["Warm inside,", "cold outside"],
      rows: [
        { label: "Room", value: "Garden or Sea View Room for two" },
        { label: "Sauna", value: "A private sauna evening for two, 60 minutes" },
        { label: "By the fire", value: "Hot chocolate or mulled wine in the lounge" },
        { label: "Breakfast", value: "On the veranda, 07:00–10:30" },
        { label: "Check-out", value: "Late check-out until 13:00" },
      ],
    },
    booking: {
      room: "garden-room",
      nights: 2,
      firstArrival: "2026-12-14",
      arrivalCount: 40,
      weekdays: [0, 1, 2, 3, 4, 5, 6],
      defaultArrival: "2026-12-18",
      extra: { id: "sauna", label: "Sauna evening", options: ["18:00", "19:00", "20:00"], selected: 1 },
    },
    gallery: {
      heading: ["Winter ", "light"],
      images: [
        { src: "/images/wellness-nordic-inset.jpg", alt: "A winter swim" },
        { src: "/images/confirmed-harbour.jpg", alt: "The harbour at dusk" },
        { src: "/images/wellness-nordic.jpg", alt: "A wood-fired sauna" },
      ],
    },
    smallPrint: [
      { label: "Valid", value: "1 November 2026 – 28 February 2027, any day" },
      { label: "Sauna", value: "On your first evening; we confirm the time by email" },
      { label: "Minimum stay", value: "2 nights on Fridays and Saturdays" },
      { label: "Combine", value: "Can’t be combined with other offers" },
    ],
  },
  {
    slug: "dinner-and-stay",
    name: "Dinner & stay",
    category: "dining",
    tag: "Dining",
    image: "/images/offer-dinner.jpg",
    price: { lead: "from", value: "$610", unit: "/ 2 guests" },
    details: "1 night  ·  Seven-course tasting menu  ·  Wine pairing",
    endsIn: 200,
    sortPrice: 610,
    hero: {
      label: "Dinner & stay  ·  1 night for two",
      title: ["Dinner, then", "upstairs"],
      text: "A seven-course tasting menu with wine pairing in the restaurant, then a sea-view room just upstairs. Breakfast the next morning.",
      alt: "Plates and candles on a restaurant table",
    },
    numbers: [
      { value: "$610", label: "For two, all included" },
      { value: "7", label: "Courses from our kitchen" },
      { value: "Tue–Sat", label: "Dinner nights" },
      { value: "13:00", label: "Late check-out on your last day" },
    ],
    included: {
      heading: ["A long dinner,", "a short walk"],
      rows: [
        { label: "Room", value: "Sea View Room for two" },
        { label: "Dinner", value: "Seven-course tasting menu in the restaurant" },
        { label: "Wine", value: "Wine pairing chosen by our sommelier" },
        { label: "Breakfast", value: "On the veranda, 07:00–10:30" },
        { label: "Check-out", value: "Late check-out until 13:00" },
      ],
    },
    booking: {
      room: "sea-view-room",
      nights: 1,
      firstArrival: "2026-12-14",
      arrivalCount: 50,
      weekdays: [2, 3, 4, 5, 6],
      defaultArrival: "2026-12-18",
      extra: { id: "table", label: "Table time", options: ["18:30", "19:00", "19:30", "20:00"], selected: 2 },
    },
    gallery: {
      heading: ["At ", "the table"],
      images: [
        { src: "/images/dining-gallery-1.jpg", alt: "A dish from the tasting menu" },
        { src: "/images/dining-dinner.jpg", alt: "The restaurant set for dinner" },
        { src: "/images/dining-cellar.jpg", alt: "The wine cellar" },
      ],
    },
    smallPrint: [
      { label: "Valid", value: "Tuesday to Saturday, until 30 June 2027" },
      { label: "Dinner", value: "On the night you arrive; we confirm the table by email" },
      { label: "Dietary needs", value: "Tell us when you book — the kitchen will plan around you" },
      { label: "Combine", value: "Can’t be combined with other offers" },
    ],
  },
];

export const getOffer = (slug: string) => offers.find((o) => o.slug === slug);
