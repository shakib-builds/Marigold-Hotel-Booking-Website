"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { MenuOverlay } from "./MenuOverlay";
import { routes } from "@/lib/routes";

type NavProps = {
  /** "dark" = charcoal bar used over the Landing hero; "light" = Figma "Nav / Light" (74:7). */
  variant?: "light" | "dark";
};

/**
 * Figma "Nav / Light" (74:7) and the Landing hero nav (49:23).
 * 1440×76, left group at x48 gap 44, centred "M" monogram,
 * right group ending 56px before the 248px blush "Book now" block.
 */
export function Nav({ variant = "light" }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const dark = variant === "dark";
  const fg = dark ? "text-on-dark" : "text-text";

  return (
    <header
      className={`relative z-40 h-[76px] w-full border-b ${
        dark ? "border-line-on-dark bg-surface-inverse" : "border-line bg-surface"
      }`}
    >
      <div className={`absolute left-[48px] top-[20px] flex items-center gap-[44px] t-nav ${fg}`}>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          className={`cursor-pointer border-y py-[9px] t-nav ${dark ? "border-line-on-image px-[40px]" : "border-line-strong px-[36px]"}`}
        >
          Menu
        </button>
        {!dark && <span>EN</span>}
        <Link href={routes.rooms} className="hover:opacity-70">
          Rooms &amp; Suites
        </Link>
        <Link href={routes.wellness} className="hover:opacity-70">
          Wellness
        </Link>
      </div>

      <Link
        href={routes.home}
        aria-label="Marigold House — home"
        className={`absolute left-1/2 -translate-x-1/2 font-serif ${fg} ${
          dark ? "top-[11px] text-[58px] leading-[58px]" : "top-[12px] text-[52px] leading-[52px]"
        }`}
      >
        M
      </Link>

      <nav
        aria-label="Secondary"
        className={`absolute top-[30px] flex items-center gap-[44px] t-nav ${fg} ${dark ? "right-[308px]" : "right-[304px]"}`}
      >
        <Link href={routes.dining} className="hover:opacity-70">
          Dining
        </Link>
        <Link href={routes.meetings} className="hover:opacity-70">
          Meetings
        </Link>
        <Link href={routes.contact} className="hover:opacity-70">
          Contact
        </Link>
      </nav>

      <Link
        href={routes.booking.room}
        className="absolute right-0 top-0 flex h-[76px] w-[248px] items-center justify-center bg-surface-accent t-nav text-text hover:bg-[#e9dfd9]"
      >
        Book now
      </Link>

      {menuOpen && createPortal(<MenuOverlay onClose={closeMenu} />, document.body)}
    </header>
  );
}
