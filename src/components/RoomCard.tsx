import Image from "@/components/Img";
import Link from "next/link";
import { Button } from "./Button";

export type RoomCardProps = {
  name: string;
  tag: string;
  /** Formatted price, e.g. "$280". */
  price: string;
  details: string;
  image: string;
  href: string;
  bookHref: string;
  /** Card width; Figma component is 656. */
  width?: number;
  /** Photo height: a number of px, or any CSS height such as a clamp(). */
  imageHeight?: number | string;
  /** Load the photo eagerly (cards visible on first paint). */
  eager?: boolean;
  /** Words around the price; offers use "save 15% on 3+ nights". */
  priceLead?: string;
  priceUnit?: string;
  viewLabel?: string;
  bookLabel?: string;
};

/** Figma "Room Card" (74:22): 440px image + tag, title row, details, divider, actions. */
export function RoomCard({
  name,
  tag,
  price,
  details,
  image,
  href,
  bookHref,
  width = 656,
  imageHeight = 440,
  eager = false,
  priceLead = "from",
  priceUnit = "/ night",
  viewLabel = "View room",
  bookLabel = "Check availability",
}: RoomCardProps) {
  return (
    <article className="flex flex-col" style={{ width }}>
      <Link href={href} className="group relative block w-full overflow-hidden" style={{ height: imageHeight }}>
        <Image src={image} alt={name} fill sizes={`${width}px`} loading={eager ? "eager" : "lazy"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <span className="absolute left-[20px] top-[20px] rounded-full bg-surface px-[12px] py-[7px] t-label text-text">
          {tag}
        </span>
      </Link>
      <div className="h-[28px]" />
      <div className="flex items-end justify-between whitespace-nowrap">
        <h3 className="t-quote text-text">{name}</h3>
        <p className="flex items-baseline gap-[6px]">
          <span className="t-caption text-text-secondary">{priceLead}</span>
          <span className="t-name text-text">{price}</span>
          <span className="t-caption text-text-secondary">{priceUnit}</span>
        </p>
      </div>
      <div className="h-[10px]" />
      <p className="t-caption whitespace-pre text-text-secondary">{details}</p>
      <div className="h-[24px]" />
      <div className="h-px w-full bg-line" />
      <div className="h-[20px]" />
      <div className="flex items-center justify-between">
        <Link href={href} className="group t-link link-underline whitespace-pre text-text">
          {`${viewLabel}  `}
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-[4px]">→</span>
        </Link>
        <Button href={bookHref}>{bookLabel}</Button>
      </div>
    </article>
  );
}
