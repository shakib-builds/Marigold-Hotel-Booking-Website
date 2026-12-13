import Image from "@/components/Img";
import Link from "next/link";
import { Breadcrumb } from "./Breadcrumb";
import { Button } from "./Button";

type Link_ = { label: string; href: string };

/**
 * Figma "01 — Hero" used by Experiences, Offers, Our story and 404: photo, gradient,
 * content bottom-left. 720 tall in Figma; on shorter windows it shrinks so the whole
 * photo fits on screen below the nav (min 520).
 */
export function PageHero({
  image,
  alt,
  crumbs,
  label,
  title,
  twoLines = false,
  text,
  primary,
  secondary,
}: {
  image: string;
  alt: string;
  crumbs: { label: string; href?: string }[];
  label: string;
  title: [string, string];
  /** Break before the italic part (Offers) or keep on one line (Experiences). */
  twoLines?: boolean;
  text: string;
  primary: Link_;
  secondary: Link_;
}) {
  return (
    <section className="relative h-[clamp(520px,calc(100svh-76px),720px)] overflow-hidden">
      <Image src={image} alt={alt} fill sizes="1440px" className="hero-zoom object-cover" preload />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0d0a0d] via-[#0f0d0a26] via-40% to-[#0f0d0acc]" />
      <div className="hero-rise absolute bottom-[clamp(40px,8svh,72px)] left-[48px] flex flex-col items-start gap-[20px]">
        <Breadcrumb className="text-on-dark" items={crumbs} />
        <p className="t-label whitespace-pre uppercase text-on-dark">{label}</p>
        <h1 className="t-display whitespace-nowrap text-on-dark">
          {title[0]}
          {twoLines && <br />}
          <em className="text-accent-on-dark">{title[1]}</em>
        </h1>
        <p className="t-body-l w-[600px] text-on-dark">{text}</p>
        <div className="flex gap-[12px] pt-[12px]">
          <Button href={primary.href}>{primary.label}</Button>
          <Link
            href={secondary.href}
            className="t-button rounded-full border border-line-on-image px-[28px] py-[14px] text-on-dark transition-colors hover:bg-white/10"
          >
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Figma "02 — Key numbers": four columns with hairline dividers, 191 tall. */
export function KeyNumbers({ items }: { items: { value: string; label: string }[] }) {
  return (
    <section aria-label="At a glance" className="flex border-b border-line p-[48px]">
      {items.map((n, i) => (
        <div key={n.label} data-reveal className={`flex flex-1 flex-col gap-[8px] ${i ? "border-l border-line pl-[32px]" : ""}`}>
          <p className="t-h2 whitespace-nowrap text-text">{n.value}</p>
          <p className="t-caption text-text-secondary">{n.label}</p>
        </div>
      ))}
    </section>
  );
}

/** Figma "Gallery": label + one-line heading, then 3 photos 480 tall (middle one 640 wide). */
export function GalleryRow({
  label,
  heading,
  images,
}: {
  label: string;
  heading: [string, string];
  images: { src: string; alt: string }[];
}) {
  return (
    <section className="flex flex-col gap-[48px] px-[48px] pt-[140px]">
      <div className="flex flex-col gap-[20px]">
        <p className="t-label uppercase text-text-secondary">{label}</p>
        <h2 className="t-h2 text-text">
          {heading[0]}
          <em className="text-text-accent">{heading[1]}</em>
        </h2>
      </div>
      <div className="flex gap-[16px]">
        {images.map((g, i) => (
          <div key={g.src} data-reveal className={`relative h-[480px] overflow-hidden rounded-[4px] ${i === 1 ? "w-[640px] shrink-0" : "min-w-0 flex-1"}`}>
            <Image src={g.src} alt={g.alt} fill sizes={i === 1 ? "640px" : "384px"} className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]" />
          </div>
        ))}
      </div>
    </section>
  );
}
