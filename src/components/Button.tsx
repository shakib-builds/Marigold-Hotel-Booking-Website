import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Figma "Button / Primary" (74:4): olive pill, 28×14 padding, Inter Tight Medium 15/20. */
const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full bg-action px-[28px] py-[14px] t-button text-on-action transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action";

type Common = { children: ReactNode; className?: string };

export function Button({
  href,
  children,
  className = "",
  ...rest
}: Common & ({ href: string } & Omit<ComponentProps<typeof Link>, "href" | "className">)) {
  return (
    <Link href={href} className={`${base} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function ButtonAction({
  children,
  className = "",
  type = "button",
  ...rest
}: Common & Omit<ComponentProps<"button">, "className">) {
  return (
    <button type={type} className={`${base} cursor-pointer ${className}`} {...rest}>
      {children}
    </button>
  );
}
