"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FocusEvent, type FormEvent } from "react";
import { ButtonAction } from "@/components/Button";
import { BookingSummary } from "@/components/booking/BookingSummary";
import { useBooking } from "@/components/booking/BookingProvider";
import {
  BackLink,
  boxClass,
  Checkbox,
  ChoiceCard,
  Field,
  SectionTitle,
  SelectInput,
  StepTitle,
  TextInput,
} from "@/components/booking/ui";
import {
  arrivalTimes,
  countries,
  normalise,
  phoneCodes,
  titles,
  transportCopy,
  type Guest,
  type Transport,
} from "@/lib/booking";
import { getRoom } from "@/lib/rooms";
import { routes } from "@/lib/routes";

type Errors = Partial<Record<"firstName" | "lastName" | "email" | "phone" | "bookerName", string>>;

/** Figma "Booking 3 — Your details" (104:413). */
export default function DetailsPage() {
  const { booking, update } = useBooking();
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const g = booking.guest;
  const maxGuests = getRoom(booking.room)?.maxAdults ?? 2;

  const set = <K extends keyof Guest>(k: K, v: Guest[K]) => {
    update((b) => ({ ...b, guest: { ...b.guest, [k]: v } }));
    if (k in errors) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const check = () => {
    const e: Errors = {};
    if (!g.firstName.trim()) e.firstName = "Please enter a first name.";
    if (!g.lastName.trim()) e.lastName = "Please enter a last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.email.trim())) e.email = "Please enter a valid email address.";
    if (g.phone.replace(/\D/g, "").length < 6) e.phone = "Please enter a phone number.";
    if (g.forSomeoneElse && !g.bookerName.trim()) e.bookerName = "Please enter your name.";
    return e;
  };

  // Check a field when you leave it, but only once something is typed (empty fields wait for Continue).
  const checkField = (ev: FocusEvent<HTMLFormElement>) => {
    const t = ev.target as unknown as HTMLInputElement;
    const k = t.id?.replace(/^f-/, "") as keyof Errors;
    if (!t.id?.startsWith("f-") || !t.value?.trim()) return;
    const msg = check()[k];
    setErrors((e) => ({ ...e, [k]: msg }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = check();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setBusy(true);
    router.push(routes.booking.review);
  };

  return (
    <>
      <form id="details-form" noValidate onSubmit={submit} onBlur={checkField} className="flex min-w-0 max-w-[880px] flex-1 flex-col gap-[48px]">
        <div className="flex flex-col gap-[16px]">
          <BackLink href={routes.booking.extras}>Back to extras</BackLink>
          <StepTitle lead="Who’s " accent="staying?" />
          <p className="t-body-l text-text-secondary">
            We only ask for what we need to prepare your room and contact you about your stay.
          </p>
        </div>

        <section className="flex flex-col gap-[20px]">
          <SectionTitle n="01">Main guest</SectionTitle>
          <div className="flex items-start gap-[16px]">
            <Field label="Title" htmlFor="f-title" className="w-[120px] shrink-0">
              <SelectInput id="f-title" options={titles} value={g.title} onChange={(e) => set("title", e.target.value)} />
            </Field>
            <Field label="First name" htmlFor="f-firstName" error={errors.firstName} className="flex-1">
              <TextInput id="f-firstName" autoComplete="given-name" value={g.firstName} invalid={!!errors.firstName} onChange={(e) => set("firstName", e.target.value)} />
            </Field>
            <Field label="Last name" htmlFor="f-lastName" error={errors.lastName} className="flex-1">
              <TextInput id="f-lastName" autoComplete="family-name" value={g.lastName} invalid={!!errors.lastName} onChange={(e) => set("lastName", e.target.value)} />
            </Field>
          </div>
          <div className="flex items-start gap-[16px]">
            <Field label="Email" htmlFor="f-email" hint="Your confirmation will be sent here." error={errors.email} className="flex-1">
              <TextInput id="f-email" type="email" autoComplete="email" value={g.email} invalid={!!errors.email} onChange={(e) => set("email", e.target.value)} />
            </Field>
            <Field label="Phone" htmlFor="f-phone" hint="Only used if we need to reach you about your arrival." error={errors.phone} className="flex-1">
              <div className={boxClass} aria-invalid={!!errors.phone || undefined}>
                <span className="relative flex shrink-0 items-center gap-[6px] whitespace-pre">
                  {phoneCodes.find((p) => p.code === g.phoneCode)?.flag}  {g.phoneCode}
                  <Image src="/icons/down-small.svg" alt="" width={16} height={16} unoptimized />
                  <select
                    aria-label="Country code"
                    value={g.phoneCode}
                    onChange={(e) => set("phoneCode", e.target.value)}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  >
                    {phoneCodes.map((p) => (
                      <option key={p.code} value={p.code}>
                        {p.flag} {p.code}
                      </option>
                    ))}
                  </select>
                  <span className="h-[20px] w-px bg-line" />
                </span>
                <input
                  id="f-phone"
                  type="tel"
                  autoComplete="tel-national"
                  value={g.phone}
                  aria-invalid={!!errors.phone || undefined}
                  onChange={(e) => set("phone", e.target.value)}
                  className="min-w-0 flex-1 bg-transparent py-[14px] pl-[6px] outline-none"
                />
              </div>
            </Field>
          </div>
          <Field label="Country of residence" htmlFor="f-country">
            <SelectInput id="f-country" options={countries} value={g.country} onChange={(e) => set("country", e.target.value)} />
          </Field>
          <label className="flex cursor-pointer items-center gap-[12px] pt-[4px] t-body-s text-text">
            <input
              type="checkbox"
              role="switch"
              checked={g.forSomeoneElse}
              onChange={(e) => set("forSomeoneElse", e.target.checked)}
              className="peer sr-only"
            />
            <span className="relative h-[24px] w-[40px] shrink-0 rounded-full bg-grey-200 transition-colors peer-checked:bg-action peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-action after:absolute after:left-[3px] after:top-[3px] after:size-[18px] after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-[16px]" />
            I’m booking for someone else
          </label>
          {g.forSomeoneElse && (
            <Field label="Your name (the person booking)" htmlFor="f-bookerName" hint="We’ll send a copy of the confirmation to the main guest." error={errors.bookerName}>
              <TextInput id="f-bookerName" autoComplete="name" value={g.bookerName} invalid={!!errors.bookerName} onChange={(e) => set("bookerName", e.target.value)} />
            </Field>
          )}
        </section>

        <section className="flex flex-col gap-[20px]">
          <SectionTitle n="02">Your arrival</SectionTitle>
          <div className="flex items-start gap-[16px]">
            <Field label="Estimated arrival time" htmlFor="f-arrival" className="flex-1">
              <SelectInput id="f-arrival" options={arrivalTimes} value={g.arrivalTime} onChange={(e) => set("arrivalTime", e.target.value)} />
            </Field>
            <Field label="Number of guests" htmlFor="f-guests" className="flex-1">
              <SelectInput
                id="f-guests"
                options={Array.from({ length: maxGuests }, (_, i) => `${i + 1} ${i === 0 ? "adult" : "adults"}`)}
                value={`${booking.guests} ${booking.guests === 1 ? "adult" : "adults"}`}
                onChange={(e) => update((b) => normalise({ ...b, guests: parseInt(e.target.value, 10) }))}
              />
            </Field>
          </div>
          <p className="t-caption text-text-secondary" id="transport-label">How are you getting here?</p>
          <div className="flex items-start gap-[12px]" role="radiogroup" aria-labelledby="transport-label">
            {(Object.keys(transportCopy) as Transport[]).map((t) => (
              <ChoiceCard
                key={t}
                name="transport"
                icon={transportCopy[t].icon}
                title={transportCopy[t].name}
                sub={transportCopy[t].sub}
                selected={g.transport === t}
                onSelect={() => set("transport", t)}
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-[20px]">
          <SectionTitle n="03">Special requests</SectionTitle>
          <Field
            label="Anything we should know?  (optional)"
            htmlFor="f-requests"
            hint="We’ll do our best to arrange this, but requests can’t be guaranteed."
          >
            <div className={`${boxClass} h-[120px] items-start`}>
              <textarea
                id="f-requests"
                value={g.requests}
                maxLength={500}
                onChange={(e) => set("requests", e.target.value)}
                className="h-full w-full resize-none bg-transparent py-[14px] outline-none"
              />
            </div>
          </Field>
        </section>

        <section className="flex flex-col gap-[20px]">
          <SectionTitle n="04">Preferences</SectionTitle>
          <Checkbox
            checked={g.saveDetails}
            onChange={(v) => set("saveDetails", v)}
            label="Save my details for my next stay"
            sub="Create a guest profile so you can book faster next time."
          />
          <Checkbox
            checked={g.offers}
            onChange={(v) => set("offers", v)}
            label="Send me seasonal offers and news"
            sub="A few emails a year. Unsubscribe any time."
          />
        </section>

        <div className="flex items-center justify-between border-t border-line pt-[24px]">
          <Link href={routes.booking.extras} className="flex items-center gap-[8px] link-underline t-link text-text hover:opacity-70">
            <Image src="/icons/left-dark.svg" alt="" width={16} height={16} unoptimized />
            Back to extras
          </Link>
          <ButtonAction type="submit" disabled={busy} aria-busy={busy} className="disabled:opacity-70">
            {busy ? "Saving…" : "Continue to payment"}
          </ButtonAction>
        </div>
      </form>

      <aside className="sticky top-[24px] w-[clamp(320px,27.8vw,400px)] shrink-0">
        <BookingSummary
          booking={booking}
          action={
            <ButtonAction type="submit" form="details-form" disabled={busy} aria-busy={busy} className="w-full disabled:opacity-70">
              {busy ? "Saving…" : "Continue to payment"}
            </ButtonAction>
          }
        />
      </aside>
    </>
  );
}
