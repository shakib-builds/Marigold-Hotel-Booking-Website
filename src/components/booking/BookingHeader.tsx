"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { routes } from "@/lib/routes";

const steps = [
  { label: "Dates & room", href: routes.booking.room },
  { label: "Extras", href: routes.booking.extras },
  { label: "Your details", href: routes.booking.details },
  { label: "Payment", href: routes.booking.review },
  { label: "Confirmation", href: routes.booking.confirmed },
];

/** Figma "Booking Header" (103:411): 80px, logo left, 5-step stepper centred, "Secure booking" right. */
export function BookingHeader() {
  const pathname = usePathname();
  const current = Math.max(0, steps.findIndex((s) => s.href === pathname));
  const done = (i: number) => i < current;
  const confirmed = current === steps.length - 1;

  return (
    <header className="relative h-[80px] border-b border-line bg-surface">
      <Link href={routes.home} className="absolute left-[48px] top-[20px] flex items-center gap-[14px] text-text" aria-label="Marigold House — home">
        <span className="font-serif text-[40px] leading-[40px]">M</span>
        <span className="t-nav">Marigold House</span>
      </Link>

      <nav aria-label="Booking steps" className="absolute left-1/2 top-[28px] -translate-x-1/2">
        <ol className="flex items-center gap-[12px]">
          {steps.map((s, i) => {
            const isCurrent = i === current;
            // Steps already done can be revisited, except once the booking is confirmed.
            const canGo = done(i) && !confirmed;
            const body = (
              <>
                {done(i) ? (
                  <span className="flex size-[24px] items-center justify-center rounded-full bg-action">
                    <Image src="/icons/check-white-small.svg" alt="" width={12} height={12} unoptimized />
                  </span>
                ) : (
                  <span
                    className={`flex size-[24px] items-center justify-center rounded-full t-label ${
                      isCurrent ? "border-[1.5px] border-text text-text" : "border border-line text-text-secondary"
                    }`}
                  >
                    {i + 1}
                  </span>
                )}
                <span className={isCurrent ? "t-name text-text" : done(i) ? "t-caption text-text" : "t-caption text-text-secondary"}>
                  {s.label}
                </span>
              </>
            );
            return (
              <Fragment key={s.label}>
                {i > 0 && <li aria-hidden className={`h-px w-[28px] ${done(i) ? "bg-action" : "bg-line"}`} />}
                <li aria-current={isCurrent ? "step" : undefined}>
                  {canGo ? (
                    <Link href={s.href} className="flex items-center gap-[8px] whitespace-nowrap hover:opacity-80">
                      {body}
                    </Link>
                  ) : (
                    <span className="flex items-center gap-[8px] whitespace-nowrap">{body}</span>
                  )}
                </li>
              </Fragment>
            );
          })}
        </ol>
      </nav>

      <p className="absolute right-[48px] top-[30px] flex items-center gap-[8px] t-caption text-text-secondary">
        <Image src="/icons/lock.svg" alt="" width={16} height={16} unoptimized />
        Secure booking
      </p>
    </header>
  );
}

/** Figma "Mini Footer" (103:609). */
export function MiniFooter() {
  return (
    <footer className="flex justify-between whitespace-pre border-t border-line px-[48px] py-[28px] t-caption text-text-secondary">
      <p>© 2026 Marigold House</p>
      <p>
        Questions? <a href="tel:+4549000000" className="hover:text-text">+45 49 00 00 00</a>  ·  {" "}
        <a href="mailto:stay@marigoldhouse.dk" className="hover:text-text">stay@marigoldhouse.dk</a>
      </p>
      <p>
        <Link href={`${routes.legal}#privacy`} className="hover:text-text">Privacy</Link>   ·   {" "}
        <Link href={`${routes.legal}#terms`} className="hover:text-text">Terms</Link>   ·   {" "}
        <Link href={`${routes.legal}#cookies`} className="hover:text-text">Cookies</Link>
      </p>
    </footer>
  );
}
