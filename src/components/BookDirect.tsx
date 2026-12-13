import Image from "next/image";
import { Button } from "./Button";
import { routes } from "@/lib/routes";

const perks = [
  { title: "Best rate guarantee", body: "Find a lower price elsewhere and we will match it, plus 10% off." },
  { title: "Breakfast included", body: "Served on the veranda every morning from 7:00 to 10:30." },
  { title: "Free late check-out", body: "Stay in your room until 13:00, subject to availability." },
  { title: "Flexible cancellation", body: "Cancel for free up to 48 hours before arrival." },
];

/** Figma "04 — Book Direct" (76:182). Charcoal band with four perks. */
export function BookDirect({ number = "02" }: { number?: string }) {
  return (
    <section className="flex flex-col gap-[56px] bg-surface-inverse px-[48px] py-[112px]">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-[20px]">
          <p className="t-label text-on-dark-muted">({number}) Why book direct</p>
          <h2 className="t-h2 text-on-dark">
            More for your stay,
            <br />
            <em className="italic text-accent-on-dark">when you book with us</em>
          </h2>
        </div>
        <Button href={routes.booking.room}>Check availability</Button>
      </div>
      <div className="flex gap-[32px]">
        {perks.map((p) => (
          <div key={p.title} className="flex min-w-px flex-1 flex-col gap-[12px] border-t border-line-on-dark pt-[24px]">
            <Image src="/icons/check-circle.svg" alt="" width={24} height={24} />
            <p className="t-name text-on-dark">{p.title}</p>
            <p className="t-body-s text-on-dark-muted">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
