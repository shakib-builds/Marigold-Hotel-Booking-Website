import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Image from "@/components/Img";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { FindBookingForm } from "@/components/booking/FindBookingForm";

export const metadata: Metadata = pageMeta("Find my booking — Marigold House", "See, change or add to your stay at Marigold House with your booking reference.", "/images/find-corridor.jpg");

const canDo = [
  { title: "Change dates or guests", text: "Subject to availability. Prices update before you confirm." },
  { title: "Add extras", text: "Treatments, dinner at The Veranda, late check-out or flowers in the room." },
  { title: "Update your arrival", text: "Tell us when you’ll arrive and anything we should prepare." },
  { title: "Cancel for free", text: "Up to 48 hours before arrival, with a full refund to your card." },
];

/** Figma "Find my booking — Desktop 1440" (114:417), 1440 × 2123. */
export default function FindMyBookingPage() {
  return (
    <div id="top">
      <Nav />
      <section className="flex min-h-[clamp(600px,calc(100svh-76px),860px)]">
        <div className="relative w-1/2 shrink-0">
          <Image src="/images/find-corridor.jpg" alt="A sunlit corridor with plants at Marigold House" fill sizes="50vw" className="object-cover" preload />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[28px] px-[96px] py-[clamp(48px,8svh,120px)]">
          <p className="t-label text-text-secondary">(01) Manage your stay</p>
          <h1 className="t-h1 text-text">
            Find your
            <br />
            <em className="text-text-accent">booking</em>
          </h1>
          <p className="t-body-l text-text-secondary">
            Enter your booking reference and the email address you booked with. You can change dates, add extras or update your arrival time.
          </p>
          <FindBookingForm />
        </div>
      </section>

      <section className="flex items-start gap-[64px] px-[48px] py-[140px]">
        <div className="flex min-w-0 max-w-[560px] flex-1 flex-col gap-[20px]">
          <p className="t-label text-text-secondary">(02) Online, any time</p>
          <h2 className="t-h2 text-text">
            Change plans,
            <br />
            <em className="text-text-accent">easily</em>
          </h2>
          <p className="t-body-l text-text-secondary">
            Most changes take a minute. For anything else, our front desk is here around the clock on +45 49 00 00 00.
          </p>
        </div>
        <ul className="flex min-w-0 flex-1 flex-col">
          {canDo.map((c) => (
            <li key={c.title} className="flex items-start gap-[16px] border-t border-line py-[22px]">
              <Image src="/icons/dash.svg" alt="" width={16} height={16} unoptimized className="mt-[3px]" />
              <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                <p className="t-name text-text">{c.title}</p>
                <p className="t-body-s text-text-secondary">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </div>
  );
}
