/**
 * Long-form copy for Room details. Only the Sea View Room is designed in Figma
 * (77:132); the other rooms reuse its layout with shorter placeholder copy
 * written in the same voice — to be replaced when real copy exists.
 */
export type RoomContent = {
  heading: [string, string];
  about: [string, string];
  amenities: { icon: string; label: string }[][];
};

const amenities = [
  [
    { icon: "balcony", label: "Private balcony with two chairs" },
    { icon: "shower", label: "Rain shower, stone bathroom" },
    { icon: "coffee", label: "Nespresso machine & tea" },
    { icon: "tv", label: "Smart TV & fast Wi-Fi" },
    { icon: "robe", label: "Bathrobes & slippers" },
    { icon: "housekeeping", label: "Daily housekeeping" },
  ],
  [
    { icon: "bath", label: "Organic bath products" },
    { icon: "ac", label: "Air conditioning" },
    { icon: "bed-small", label: "King-size bed, Danish linen" },
    { icon: "minibar", label: "Minibar with local drinks" },
    { icon: "pool", label: "Pool club access" },
    { icon: "safe", label: "In-room safe" },
  ],
];

export const roomContent: Record<string, RoomContent> = {
  "sea-view-room": {
    heading: ["Wake up to the strait, ", "shutters open"],
    about: [
      "Our Sea View Rooms sit on the upper floors of the old house, each with a private balcony facing the Øresund. Painted shutters, a king-size bed dressed in Danish linen and a deep armchair by the window make it an easy place to do very little.",
      "The bathroom is finished in warm stone with a rain shower, and a small writing desk looks out over the cypress garden. Breakfast is served on the veranda each morning, and the pool club is a short walk down the hall.",
    ],
    amenities,
  },
  "garden-room": {
    heading: ["Linen, light and ", "the garden"],
    about: [
      "Garden Rooms open onto the cypress garden on the ground floor of the old house. A queen-size bed, oak floors and tall windows keep them bright and calm through the day.",
      "The bathroom is finished in warm stone with a rain shower. Breakfast is served on the veranda each morning, a few steps from your door.",
    ],
    amenities: [
      [{ icon: "view", label: "Garden view" }, ...amenities[0].slice(1)],
      [amenities[1][0], amenities[1][1], { icon: "bed-small", label: "Queen-size bed, Danish linen" }, ...amenities[1].slice(3)],
    ],
  },
  "terrace-room": {
    heading: ["A terrace of your own, ", "facing the sea"],
    about: [
      "Terrace Rooms sit at the edge of the house with a private stone terrace looking over the strait. Two loungers, a king-size bed and wide doors that fold back in summer.",
      "Evenings are for watching the ferries cross to Sweden. Breakfast is served on the veranda, or on your terrace on request.",
    ],
    amenities,
  },
  "junior-suite": {
    heading: ["Room to settle in, ", "and stay longer"],
    about: [
      "The Junior Suites add a lounge corner with a sofa and reading lamp to everything you find in our rooms. There is space for a third guest on the daybed.",
      "The bathroom has a rain shower and a deep basin in warm stone. Breakfast is served on the veranda each morning.",
    ],
    amenities,
  },
  "marigold-suite": {
    heading: ["Our signature suite, ", "open to the sea"],
    about: [
      "The Marigold Suite sits under the arched windows of the old house, with a panoramic view of the strait and a freestanding soaking tub by the glass.",
      "A king-size bed, a separate lounge and a writing desk make it a place to stay for more than a night or two. Breakfast can be served in the suite.",
    ],
    amenities,
  },
  "cliff-penthouse": {
    heading: ["Two bedrooms and ", "a rooftop of your own"],
    about: [
      "The Cliff Penthouse takes the whole top floor: two bedrooms, a living room and a rooftop terrace with loungers and a view across the water to Sweden.",
      "It sleeps four, so it suits families and friends travelling together. Breakfast can be served on the rooftop on request.",
    ],
    amenities,
  },
};

export const goodToKnow = [
  ["Check-in", "From 15:00"],
  ["Check-out", "Until 11:00  ·  free late check-out to 13:00 when available"],
  ["Breakfast", "Included, served 07:00–10:30 on the veranda"],
  ["Cancellation", "Free until 48 hours before arrival"],
  ["Children", "A cot for children under 4 can be added free of charge"],
  ["Accessibility", "Lift access; step-free shower available on request"],
] as const;
