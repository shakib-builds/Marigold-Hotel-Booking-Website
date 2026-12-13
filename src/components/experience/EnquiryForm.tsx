"use client";

import Image from "@/components/Img";
import { useState, type FormEvent } from "react";
import { ButtonAction } from "@/components/Button";
import type { EnquiryForm as Form, FormField } from "@/lib/experiences";

/**
 * Figma "Form card" in "08 — Plan your visit": 560 wide, 32 padding, 16 gap,
 * label-in-box fields. A prototype: the request stays in the page and nothing is sent.
 */
export function EnquiryForm({ form }: { form: Form }) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(form.rows.flat().map((f) => [f.id, f.options?.[f.selected ?? 0] ?? f.defaultValue ?? ""])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const fields = form.rows.flat();
  const problem = (f: FormField) => {
    const v = values[f.id]?.trim() ?? "";
    if (!f.options && !f.optional && !v) return f.error ?? "Please fill this in.";
    if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please enter a valid email address.";
    return undefined;
  };

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const f of fields) {
      const p = problem(f);
      if (p) next[f.id] = p;
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`eq-${first}`)?.focus();
      return;
    }
    setSent(true);
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      onBlur={(e) => {
        // Check a field when you leave it, once something is typed.
        const f = fields.find((x) => `eq-${x.id}` === e.target.id);
        if (!f || !values[f.id]?.trim()) return;
        const p = problem(f);
        setErrors((s) => {
          const next = { ...s };
          if (p) next[f.id] = p;
          else delete next[f.id];
          return next;
        });
      }}
      className="flex w-[560px] shrink-0 flex-col items-start gap-[16px] rounded-[8px] border border-line bg-surface p-[32px] shadow-[0_12px_40px_0_#1c21260f]"
    >
      <h3 className="t-h3 whitespace-nowrap text-text">
        {form.title[0]}
        <em className="text-text-accent">{form.title[1]}</em>
      </h3>
      <div className="h-[4px]" />
      {form.rows.map((row) => (
        <div key={row.map((f) => f.id).join()} className="flex w-full items-start gap-[12px]">
          {row.map((f) => (
            <Field key={f.id} f={f} value={values[f.id]} error={errors[f.id]} onChange={(v) => setValues((s) => ({ ...s, [f.id]: v }))} />
          ))}
        </div>
      ))}
      <div className="h-[4px]" />
      <ButtonAction type="submit" className="w-full">
        {form.submit}
      </ButtonAction>
      <p className="t-caption text-text-secondary" role="status">
        {sent ? `Thank you — your request is noted. ${form.note}` : form.note}
      </p>
    </form>
  );
}

export function Field({ f, value, error, onChange }: { f: FormField; value: string; error?: string; onChange: (v: string) => void }) {
  const id = `eq-${f.id}`;
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
      <label
        htmlFor={id}
        className={`relative flex justify-between rounded-[4px] ${f.multiline ? "h-[140px] items-start" : "items-center"} border px-[14px] py-[10px] focus-within:border-line-strong ${
          error ? "border-[#b3261e]" : "border-line"
        }`}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <span className="t-label uppercase text-text-secondary">{f.label}</span>
          {f.options ? (
            <span className="t-body truncate text-text">{value}</span>
          ) : f.multiline ? (
            <textarea
              id={id}
              value={value}
              placeholder={f.placeholder}
              aria-invalid={!!error}
              onChange={(e) => onChange(e.target.value)}
              className="t-body h-[102px] w-full resize-none bg-transparent text-text outline-none placeholder:text-text-secondary"
            />
          ) : (
            <input
              id={id}
              type={f.type ?? "text"}
              value={value}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              aria-invalid={!!error}
              onChange={(e) => onChange(e.target.value)}
              className="t-body w-full bg-transparent text-text outline-none placeholder:text-text-secondary"
            />
          )}
        </span>
        {f.options && (
          <>
            {!f.noChevron && <Image src="/icons/down.svg" alt="" width={16} height={16} unoptimized />}
            <select
              id={id}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            >
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </>
        )}
      </label>
      {error && (
        <p role="alert" className="t-caption text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}
