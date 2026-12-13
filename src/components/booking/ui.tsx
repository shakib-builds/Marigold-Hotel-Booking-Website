"use client";

import Image from "@/components/Img";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** "← Back to …" caption link above each step title. */
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="flex items-center gap-[8px] t-caption text-text-secondary hover:text-text">
      <Image src="/icons/left.svg" alt="" width={16} height={16} unoptimized />
      {children}
    </Link>
  );
}

/** H2 with an olive italic word, e.g. "Choose your *room*". */
export function StepTitle({ lead, accent, tail }: { lead: string; accent: string; tail?: string }) {
  return (
    <h1 className="whitespace-nowrap t-h2 text-text">
      {lead}
      <em className="text-text-accent">{accent}</em>
      {tail}
    </h1>
  );
}

/** "01  Main guest" — numbered H4 with a rule below. */
export function SectionTitle({ n, children, aside }: { n: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex w-full items-center gap-[12px] whitespace-nowrap border-b border-line pb-[12px]">
      <span className="t-label text-text-accent">{n}</span>
      <h2 className="t-h4 text-text">{children}</h2>
      {aside && <span className="ml-auto">{aside}</span>}
    </div>
  );
}

const outline =
  "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-line-strong text-text transition-[color,background-color,transform] duration-200 hover:bg-text hover:text-on-dark active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action";

/** Figma "Button / Outline": large (28×14, Button type) or small (18×9, Caption). */
export function OutlineButton({
  size = "lg",
  href,
  className = "",
  ...rest
}: { size?: "lg" | "sm"; href?: string } & ComponentProps<"button">) {
  const cls = `${outline} ${size === "lg" ? "px-[28px] py-[14px] t-button" : "px-[18px] py-[9px] t-caption"} ${className}`;
  if (href) return <Link href={href} className={cls}>{rest.children}</Link>;
  return <button type="button" className={cls} {...rest} />;
}

/** Field shell: caption label, 56px box (16/26 text, 1px line border, charcoal 1.5px on focus), optional hint. */
export const boxClass =
  "flex w-full items-center rounded-[4px] border border-line bg-surface pl-[16px] pr-[14px] t-body text-text transition-[border-color,box-shadow] focus-within:border-text focus-within:shadow-[inset_0_0_0_0.5px_var(--text-primary)] aria-[invalid=true]:border-[#b3261e]";

export function Field({
  label,
  hint,
  error,
  className = "",
  htmlFor,
  children,
}: {
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  className?: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-[8px] ${className}`}>
      <label htmlFor={htmlFor} className="whitespace-pre t-caption text-text-secondary">
        {label}
      </label>
      {children}
      {error ? (
        <p className="t-caption text-[#b3261e]" role="alert">{error}</p>
      ) : (
        hint && <p className="t-caption text-text-secondary">{hint}</p>
      )}
    </div>
  );
}

export function TextInput({ invalid, className = "", ...rest }: { invalid?: boolean } & ComponentProps<"input">) {
  return (
    <div className={`${boxClass} ${className}`} aria-invalid={invalid || undefined}>
      <input className="min-w-0 flex-1 bg-transparent py-[14px] outline-none placeholder:text-grey-400" aria-invalid={invalid || undefined} {...rest} />
    </div>
  );
}

export function SelectInput({ options, className = "", ...rest }: { options: string[] } & ComponentProps<"select">) {
  return (
    <div className={`${boxClass} relative ${className}`}>
      <select className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent py-[14px] pr-[24px] outline-none" {...rest}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <Image src="/icons/down.svg" alt="" width={18} height={18} unoptimized className="pointer-events-none absolute right-[14px]" />
    </div>
  );
}

/** Selectable card with icon, two lines and a radio (Figma "Choice / …"). */
export function ChoiceCard({
  icon,
  title,
  sub,
  selected,
  onSelect,
  name,
}: {
  icon: string;
  title: string;
  sub: string;
  selected: boolean;
  onSelect: () => void;
  name: string;
}) {
  return (
    <label
      className={`flex min-w-0 flex-1 cursor-pointer items-center gap-[12px] rounded-[6px] px-[16px] py-[14px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-action ${
        selected ? "border-[1.5px] border-action bg-surface-accent" : "border border-line hover:border-grey-400"
      }`}
    >
      <input type="radio" name={name} checked={selected} onChange={onSelect} className="sr-only" />
      <Image src={`/icons/${icon}.svg`} alt="" width={20} height={20} unoptimized />
      <span className="flex min-w-0 flex-1 flex-col gap-[2px] whitespace-nowrap">
        <span className="t-name text-text">{title}</span>
        <span className="t-caption text-text-secondary">{sub}</span>
      </span>
      <Radio on={selected} size={18} />
    </label>
  );
}

export function Radio({ on, size = 20 }: { on: boolean; size?: number }) {
  return on ? (
    <Image src={size === 18 ? "/icons/radio-on-small.svg" : "/icons/radio-on.svg"} alt="" width={size} height={size} unoptimized className="shrink-0" />
  ) : (
    <span className="shrink-0 rounded-full border border-line-strong" style={{ width: size, height: size }} />
  );
}

/** 20px square checkbox, olive when checked, with label and optional second line. */
export function Checkbox({
  checked,
  onChange,
  label,
  sub,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <label className="flex w-full cursor-pointer items-start gap-[12px]">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        className={`flex size-[20px] shrink-0 items-center justify-center rounded-[4px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-action ${
          checked ? "bg-action" : "border border-line-strong"
        }`}
      >
        {checked && <Image src="/icons/check-white.svg" alt="" width={14} height={14} unoptimized />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <span className="t-body-s text-text">{label}</span>
        {sub && <span className="t-caption text-text-secondary">{sub}</span>}
      </span>
    </label>
  );
}

/** − n + stepper with 28px round buttons. */
export function Stepper({
  value,
  onChange,
  min,
  max,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  label: string;
}) {
  const btn =
    "flex size-[28px] cursor-pointer items-center justify-center rounded-full border border-line-strong t-body text-text disabled:cursor-not-allowed disabled:opacity-30";
  return (
    <div className="flex items-center gap-[12px]" role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Fewer — ${label}`}>
        −
      </button>
      <span className="t-name text-text" aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`More — ${label}`}>
        +
      </button>
    </div>
  );
}
