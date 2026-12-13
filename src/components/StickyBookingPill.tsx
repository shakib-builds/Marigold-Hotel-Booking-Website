"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { routes } from "@/lib/routes";

/**
 * Figma "Sticky Booking Pill (follows scroll)" (49:128).
 * Hidden over the hero, then follows the page at the bottom centre.
 */
export function StickyBookingPill({ showAfter = 840 }: { showAfter?: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector("footer");
      const footerInView = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(window.scrollY > showAfter && !footerInView);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [showAfter]);

  return (
    <div
      className={`fixed bottom-[32px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-[20px] rounded-[10px] bg-surface py-[6px] pl-[22px] pr-[6px] shadow-[0px_8px_24px_0px_#0000001f] transition-all duration-300 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <p className="t-caption whitespace-pre text-text-secondary">{"12–15 Dec  ·  2 guests"}</p>
      <Link
        href={routes.booking.room}
        className="rounded-[7px] bg-action px-[28px] py-[13px] t-caption text-on-dark hover:opacity-90"
      >
        Check availability
      </Link>
    </div>
  );
}
