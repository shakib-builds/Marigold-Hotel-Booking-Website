"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
/** A nav link that marks the section you are in (aria-current + underline). */
function NavLink({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const current = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`underline-offset-[6px] hover:opacity-70 aria-[current=page]:underline aria-[current=page]:decoration-1 ${className}`}
    >
      {children}
    </Link>
  );
}

export function Nav({ variant = "light" }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const dark = variant === "dark";
  const fg = dark ? "text-on-dark" : "text-text";

  return (
    <header
      className={`relative z-40 h-[76px] w-full border-b print:hidden ${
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
        {!dark && <span className="max-xl:hidden">EN</span>}
        <NavLink href={routes.rooms}>Rooms &amp; Suites</NavLink>
        {/* Below 1280px wide, Wellness and Meetings move to the Menu so nothing overlaps the monogram. */}
        <NavLink href={routes.wellness} className="max-xl:hidden">
          Wellness
        </NavLink>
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
        className={`absolute top-[30px] flex items-center gap-[44px] t-nav ${fg} ${dark ? "right-[calc(clamp(180px,17.22vw,248px)+60px)]" : "right-[calc(clamp(180px,17.22vw,248px)+56px)]"}`}
      >
        <NavLink href={routes.dining}>Dining</NavLink>
        <NavLink href={routes.meetings} className="max-xl:hidden">
          Meetings
        </NavLink>
        <NavLink href={routes.contact}>Contact</NavLink>
      </nav>

      <Link
        href={routes.rooms}
        className="absolute right-0 top-0 flex h-[76px] w-[clamp(180px,17.22vw,248px)] items-center justify-center bg-surface-accent t-nav text-text hover:bg-[#e9dfd9]"
      >
        Book now
      </Link>

      {menuOpen && createPortal(<MenuOverlay onClose={closeMenu} />, document.body)}
    </header>
  );
}
