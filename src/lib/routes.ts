/** Every page on the Figma "Design" page has a route here. */
export const routes = {
  home: "/",
  rooms: "/rooms",
  room: (slug: string) => `/rooms/${slug}`,
  booking: {
    room: "/booking",
    extras: "/booking/extras",
    details: "/booking/details",
    review: "/booking/review",
    confirmed: "/booking/confirmed",
  },
  findBooking: "/find-my-booking",
  wellness: "/wellness",
  dining: "/dining",
  meetings: "/meetings-and-events",
  offers: "/offers",
  offer: (slug: string) => `/offers/${slug}`,
  ourStory: "/our-story",
  contact: "/contact",
  legal: "/legal",
} as const;
