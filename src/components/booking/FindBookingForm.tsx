"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ButtonAction } from "@/components/Button";
import { findBooking } from "@/lib/booking";
import { routes } from "@/lib/routes";

/** Figma "Form" (114:438): two 66px label-in-box fields, full-width button, help line. */
export function FindBookingForm() {
  const router = useRouter();
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!ref.trim() || !email.trim()) return setError("Please enter both your booking reference and email address.");
    const found = findBooking(ref, email);
    if (!found) return setError("We couldn’t find a booking with those details. Check the reference in your confirmation email.");
    router.push(`${routes.booking.confirmed}?ref=${found.ref}`);
  };

  return (
    <form noValidate onSubmit={submit} className="flex w-full flex-col gap-[12px] pt-[8px]">
      <BoxField id="fb-ref" label="Booking reference" placeholder="e.g. MH-2612-4821" value={ref} onChange={setRef} autoComplete="off" invalid={!!error && !ref.trim()} />
      <BoxField id="fb-email" label="Email address" placeholder="The email you booked with" value={email} onChange={setEmail} type="email" autoComplete="email" invalid={!!error && !email.trim()} />
      <ButtonAction type="submit" className="w-full">Find my booking</ButtonAction>
      {error && (
        <p role="alert" className="t-caption text-[#b3261e]">{error}</p>
      )}
      <p className="flex gap-[6px] whitespace-nowrap t-caption">
        <span className="text-text-secondary">Can’t find your reference? It’s in your confirmation email.</span>
        <a href="mailto:stay@marigoldhouse.dk" className="link-underline text-text hover:opacity-70">Email us →</a>
      </p>
    </form>
  );
}

function BoxField({
  id,
  label,
  value,
  onChange,
  invalid,
  ...rest
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
} & Omit<React.ComponentProps<"input">, "onChange" | "value">) {
  return (
    <label
      htmlFor={id}
      className={`flex h-[66px] w-full cursor-text flex-col justify-center gap-[2px] rounded-[4px] border px-[14px] py-[10px] focus-within:border-text ${
        invalid ? "border-[#b3261e]" : "border-line"
      }`}
    >
      <span className="t-label text-text-secondary">{label}</span>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        className="bg-transparent t-body text-text outline-none placeholder:text-text-secondary"
        {...rest}
      />
    </label>
  );
}
