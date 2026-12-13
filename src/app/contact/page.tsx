import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { EnquiryForm } from "@/components/experience/EnquiryForm";
import { FeatureBlock, SectionHeading } from "@/components/experience/ExperiencePage";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMeta("Contact — Marigold House", "Call, write or find your way to Marigold House, Strandvej 12, Helsingør. The front desk answers day and night.", "/images/contact-coastline.jpg");

const reach = [
  { label: "Front desk", value: "+45\u00a049\u00a000\u00a000\u00a000  ·  24 hours", href: "tel:+4549000000" },
  { label: "Email", value: "stay@marigoldhouse.dk", href: "mailto:stay@marigoldhouse.dk" },
  { label: "Reservations", value: "Mon–Fri 08:00–20:00, Sat–Sun 09:00–17:00" },
  { label: "Events", value: "events@marigoldhouse.dk", href: "mailto:events@marigoldhouse.dk" },
  { label: "Address", value: "Strandvej 12, 3000 Helsingør, Denmark" },
];

const days = ["Fri, 18 Dec", "Sat, 19 Dec", "Sun, 20 Dec", "Mon, 21 Dec", "Tue, 22 Dec", "Wed, 23 Dec"];

/** Figma "Contact — Desktop 1440" (118:809), 1440 × 2597. */
export default function ContactPage() {
  return (
    <div id="top">
      <Nav />

      {/* 01 — Page Header */}
      <section className="flex flex-col gap-[40px] px-[48px] pb-[56px] pt-[72px]">
        <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "Contact" }]} />
        <div className="flex items-end justify-between">
          <h1 className="t-h1 whitespace-nowrap text-text">
            Get in <em className="text-text-accent">touch</em>
          </h1>
          <p className="t-body-l w-[460px] text-text-secondary">
            We answer every message within a day. For anything urgent during your stay, call the front desk — it’s staffed around the clock.
          </p>
        </div>
      </section>

      {/* 02 — Contact & form */}
      <section className="flex items-start gap-[96px] px-[48px] pb-[140px] pt-[56px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[40px]">
          <div className="flex flex-col gap-[20px]">
            <SectionHeading h={{ label: "(01) Reach us", title: ["We’re here", "day and night"] }} />
          </div>
          <dl className="t-body-s">
            {reach.map((r) => (
              <div key={r.label} className="flex items-start border-t border-line py-[18px]">
                <dt className="w-[clamp(110px,12.5vw,180px)] shrink-0 text-text-secondary">{r.label}</dt>
                <dd className="min-w-0 flex-1 whitespace-pre-wrap text-text">
                  {r.href ? (
                    <a href={r.href} className="hover:opacity-70">
                      {r.value}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <EnquiryForm
          form={{
            title: ["Send us a ", "message"],
            rows: [
              [
                {
                  id: "topic",
                  label: "Topic",
                  options: ["A question about my stay", "A new booking", "Changing a booking", "Dining or spa", "Events", "Something else"],
                },
              ],
              [
                { id: "arrival", label: "Arrival (optional)", options: ["Not booked yet", ...days], selected: 1 },
                { id: "ref", label: "Booking ref. (optional)", placeholder: "MH-2612-4821", optional: true },
              ],
              [
                { id: "name", label: "Full name", placeholder: "Your name", autoComplete: "name", error: "Please enter your name." },
                { id: "phone", label: "Phone (optional)", defaultValue: "+45", type: "tel", autoComplete: "tel", optional: true },
              ],
              [{ id: "email", label: "Email", placeholder: "you@example.com", type: "email", autoComplete: "email", error: "Please enter your email." }],
              [{ id: "message", label: "Message", placeholder: "How can we help?", multiline: true, error: "Please write a short message." }],
            ],
            submit: "Send message",
            note: "We reply within 24 hours, usually much sooner.",
          }}
        />
      </section>

      <FeatureBlock
        imagesFirst
        className="pb-[140px]"
        f={{
          heading: { label: "(02) Getting here", title: ["45 minutes", "up the coast"] },
          text: "We’re on the coast road between Copenhagen and Helsingør, with Kronborg Castle ten minutes away. Free parking for guests, and a charging point for electric cars.",
          points: [
            "By car: follow Strandvej north, free parking at the house",
            "By train: coastal line to Helsingør, then 8 minutes by taxi",
            "From the airport: 55 minutes by car; we can arrange a pickup",
          ],
          cta: { label: "Get directions", href: "https://www.google.com/maps/search/?api=1&query=Strandvej+12,+3000+Helsing%C3%B8r" },
          image: { src: "/images/contact-coastline.jpg", alt: "The coastline north of Copenhagen" },
        }}
      />
      <Footer />
    </div>
  );
}
