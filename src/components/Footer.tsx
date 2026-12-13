import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { routes } from "@/lib/routes";

/**
 * Figma "07 — Footer" (49:209). Blush, 80/48/40 padding.
 * Links to dropped pages (Gift cards, Celebrations, Journal, Careers) are left out.
 */
const columns = [
  {
    title: "Stay",
    links: [
      { label: "Rooms & Suites", href: routes.rooms },
      { label: "Special offers", href: routes.offers },
      { label: "Find my booking", href: routes.findBooking },
    ],
  },
  {
    title: "Experiences",
    links: [
      { label: "Wellness", href: routes.wellness },
      { label: "Dining", href: routes.dining },
      { label: "Meetings & events", href: routes.meetings },
    ],
  },
  {
    title: "Hotel",
    links: [
      { label: "Our story", href: routes.ourStory },
      { label: "Contact", href: routes.contact },
    ],
  },
];

export function Footer() {
  return (
    <footer className="flex flex-col print:hidden gap-[44px] bg-surface-accent px-[48px] pb-[40px] pt-[80px]">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-[20px]">
          <h2 className="t-h3 text-text">
            Letters from
            <br />
            <em className="italic">the coast</em>
          </h2>
          <p className="t-body w-[420px] text-text-secondary">
            Seasonal offers and quiet news from the hotel, a few times a year.
          </p>
          <NewsletterForm />
        </div>

        <div className="flex items-start gap-[96px]">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-[14px]">
              <p className="t-label text-text-secondary">{col.title}</p>
              <div className="h-[4px]" aria-hidden />
              {col.links.map((l) => (
                <Link key={l.label} href={l.href} className="t-body-s text-text hover:opacity-70">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-[28px]">
        <div className="h-px w-full bg-line" />
        <div className="flex items-start justify-between t-body-s text-text">
          <p>Strandvej 12, 3000 Helsingør, Denmark</p>
          <a href="tel:+4549000000">+45 49 00 00 00</a>
          <a href="mailto:stay@marigoldhouse.dk">stay@marigoldhouse.dk</a>
          <p className="flex gap-[18px]">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">LinkedIn</a>
          </p>
        </div>
      </div>

      <div className="flex items-start justify-between leading-[20px]">
        <p className="t-caption text-text-secondary">© 2026 Marigold House. All rights reserved.</p>
        <p className="flex gap-[16px] t-caption text-text-secondary">
          <Link href={`${routes.legal}#privacy`}>Privacy</Link>
          <Link href={`${routes.legal}#terms`}>Terms</Link>
          <Link href={`${routes.legal}#cookies`}>Cookies</Link>
        </p>
        <a href="#top" className="t-link link-underline text-text">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
