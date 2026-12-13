import type { Metadata } from "next";
import { BookingHeader, MiniFooter } from "@/components/booking/BookingHeader";
import { BookingProvider } from "@/components/booking/BookingProvider";

export const metadata: Metadata = { title: "Book your stay — Marigold House", robots: { index: false } };

/** Shared frame of Figma Booking 1–5: header with stepper, body, mini footer. */
export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return (
    <BookingProvider>
      <BookingHeader />
      <main className="flex items-start gap-[clamp(32px,4.444vw,64px)] px-[48px] pb-[120px] pt-[48px]">{children}</main>
      <MiniFooter />
    </BookingProvider>
  );
}
