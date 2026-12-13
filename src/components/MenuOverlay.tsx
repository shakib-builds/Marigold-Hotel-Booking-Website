"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { routes } from "@/lib/routes";

const primary = [
  { label: "Rooms & Suites", href: routes.rooms },
  { label: "Wellness & Pool Club", href: routes.wellness },
  { label: "Dining", href: routes.dining },
  { label: "Meetings & Events", href: routes.meetings },
  { label: "Special offers", href: routes.offers },
  { label: "Our story", href: routes.ourStory },
];

const secondary = [
  { label: "Find my booking", href: routes.findBooking },
  { label: "Book a treatment", href: routes.wellness },
  { label: "See the menus", href: routes.dining },
  { label: "Contact", href: routes.contact },
];

const languages = ["English", "Dansk", "Svenska"];

/**
 * Figma "Menu overlay — Desktop 1440" (119:634).
 * Full-screen charcoal sheet: top bar (Close · M · languages · Book now),
 * numbered serif links on the left, secondary links, 520px garden photo on the right.
 * The highlighted link (italic blush + arrow) follows hover/focus; Rooms & Suites by default.
 */
export function MenuOverlay({ onClose }: { onClose: () => void }) {
  const [active, setActive] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex min-h-[640px] flex-col bg-surface-inverse"
    >
      {/* Top bar */}
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line-on-dark pl-[48px]">
        <div className="flex w-[520px] items-center">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex cursor-pointer items-center gap-[10px] border border-on-dark px-[28px] py-[9px] t-nav text-on-dark hover:bg-white/10"
          >
            <Image src="/icons/close.svg" alt="" width={12} height={12} />
            Close
          </button>
        </div>
        <Link href={routes.home} onClick={onClose} aria-label="Marigold House — home" className="font-serif text-[52px] leading-[52px] text-on-dark">
          M
        </Link>
        <div className="flex h-[76px] w-[520px] items-center justify-end gap-[44px]">
          <p className="t-nav whitespace-pre text-on-dark-muted">{"EN  ·  DA  ·  SV"}</p>
          <Link
            href={routes.booking.room}
            onClick={onClose}
            className="flex h-[76px] w-[248px] items-center justify-center bg-surface-accent t-nav text-text hover:bg-[#e9dfd9]"
          >
            Book now
          </Link>
        </div>
      </div>

      {/* Body */}
      <div className="flex min-h-px flex-1">
        <div className="flex h-full min-w-px flex-1 flex-col justify-between pb-[40px] pl-[48px] pr-[64px] pt-[64px]">
          <div className="flex w-full items-start gap-[96px]">
            <nav aria-label="Main" className="flex min-w-px flex-1 flex-col gap-[6px] whitespace-nowrap">
              {primary.map((l, i) => {
                const on = i === active;
                return (
                  <Link
                    key={l.label}
                    href={l.href}
                    onClick={onClose}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="flex items-baseline gap-[20px]"
                  >
                    <span className="t-label text-on-dark-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`font-serif text-[64px] leading-[72px] tracking-[-1.5px] ${
                        on ? "italic text-accent-on-dark" : "text-on-dark"
                      }`}
                    >
                      {l.label}
                    </span>
                    {on && <span className="text-[28px] leading-[72px] text-accent-on-dark">→</span>}
                  </Link>
                );
              })}
            </nav>

            <div className="flex w-[200px] shrink-0 flex-col gap-[14px] pt-[12px]">
              <p className="t-label text-on-dark-muted">Plan your stay</p>
              {secondary.map((l) => (
                <Link key={l.label} href={l.href} onClick={onClose} className="t-body text-on-dark hover:opacity-70">
                  {l.label}
                </Link>
              ))}
              <div className="h-[20px]" aria-hidden />
              <p className="t-label text-on-dark-muted">Language</p>
              {languages.map((lang, i) => (
                <span key={lang} className={`t-body ${i === 0 ? "link-underline text-on-dark" : "text-on-dark-muted"}`}>
                  {lang}
                </span>
              ))}
            </div>
          </div>

          <div className="flex w-full items-start justify-between border-t border-line-on-dark pt-[24px] t-caption text-on-dark-muted">
            <p>Strandvej 12, 3000 Helsingør</p>
            <a href="tel:+4549000000">+45 49 00 00 00</a>
            <a href="mailto:stay@marigoldhouse.dk">stay@marigoldhouse.dk</a>
            <p className="flex gap-[10px]">
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
            </p>
          </div>
        </div>

        <div className="relative h-full w-[520px] shrink-0">
          <Image src="/images/menu-garden-terrace.jpg" alt="A cat asleep on a garden terrace table" fill sizes="520px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}
