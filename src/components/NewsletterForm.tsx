"use client";

import { useId, useState } from "react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Footer "Letters from the coast" sign-up (Figma 49:209 Email Input).
 * Checks the address and confirms in place. Nothing is sent yet: there is no mailing-list service.
 */
export function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  if (state === "done") {
    return (
      <p role="status" className="flex h-[50px] w-[440px] items-center border-b border-line-strong t-body text-text">
        Thank you — the next letter will find you at {email}.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-[8px]">
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setState(EMAIL.test(email.trim()) ? "done" : "error");
        }}
        className={`flex h-[50px] w-[440px] items-center justify-between gap-[16px] border-b pb-[14px] pt-[16px] ${
          state === "error" ? "border-[#b3261e]" : "border-line-strong"
        }`}
      >
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          type="email"
          name="email"
          placeholder="Email address"
          autoComplete="email"
          value={email}
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? `${id}-err` : undefined}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          className="t-body min-w-0 flex-1 bg-transparent text-text placeholder:text-text-secondary focus:outline-none"
        />
        <button type="submit" className="t-link link-underline shrink-0 cursor-pointer text-text hover:opacity-70">
          Subscribe →
        </button>
      </form>
      {state === "error" && (
        <p id={`${id}-err`} role="alert" className="t-caption text-[#b3261e]">
          Please enter a valid email address.
        </p>
      )}
    </div>
  );
}
