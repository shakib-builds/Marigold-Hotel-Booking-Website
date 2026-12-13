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
