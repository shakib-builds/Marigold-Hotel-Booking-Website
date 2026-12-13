"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { getRoom } from "@/lib/rooms";
import {
  defaultBooking,
  nightsBetween,
  normalise,
  parseIso,
  STORAGE,
  type Booking,
} from "@/lib/booking";

type Ctx = {
  booking: Booking;
  update: (fn: (b: Booking) => Booking) => void;
};

const BookingContext = createContext<Ctx | null>(null);

const isIsoDate = (s: string | null): s is string => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(parseIso(s).getTime());

/**
 * Holds the booking in progress across the four steps. It starts from the Figma sample stay,
 * keeps changes in sessionStorage, and takes room, dates and guests from the URL when the
 * guest arrives from a room page or an offer (/booking/extras?room=…&in=…&out=…&guests=…).
 * There is no room step: dates and room are picked on the room page.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<Booking>(defaultBooking);
  const pathname = usePathname();

  useEffect(() => {
    let next = defaultBooking;
    try {
      const saved = sessionStorage.getItem(STORAGE.draft);
      if (saved) next = { ...defaultBooking, ...JSON.parse(saved) };
    } catch {}
    if (pathname === "/booking/extras" && window.location.search) {
      const q = new URLSearchParams(window.location.search);
      const room = q.get("room");
      const checkIn = q.get("in");
      const checkOut = q.get("out");
      const guests = Number(q.get("guests"));
      if (room && getRoom(room)) next = { ...next, room };
      if (isIsoDate(checkIn) && isIsoDate(checkOut) && nightsBetween(checkIn, checkOut) > 0) {
        next = { ...next, checkIn, checkOut };
      }
      if (guests > 0) next = { ...next, guests };
      next = normalise(next);
    }
    // Restoring saved state after hydration; the server render always shows the sample stay.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBooking(next);
    // Only on first mount: later steps must not re-read the URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const update = useCallback((fn: (b: Booking) => Booking) => {
    setBooking((b) => {
      const next = fn(b);
      try {
        sessionStorage.setItem(STORAGE.draft, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return <BookingContext.Provider value={{ booking, update }}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
