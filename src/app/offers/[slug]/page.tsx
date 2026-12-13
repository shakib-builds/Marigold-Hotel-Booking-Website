import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/PageSkeleton";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { GalleryRow, KeyNumbers, PageHero } from "@/components/PageSections";
import { RoomCard } from "@/components/RoomCard";
import { OfferBooking } from "@/components/offers/OfferBooking";
import { getOffer, offers } from "@/lib/offers";
import { routes } from "@/lib/routes";

export function generateStaticParams() {
  return offers.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const offer = getOffer((await params).slug);
  if (!offer) return { title: "Offer — Marigold House" };
  return pageMeta(`${offer.name} — Marigold House`, offer.hero.text, offer.image);
}

/** Figma "Offer — Spa escape — Desktop 1440" (117:549), 1440 × 4532. */
export default function OfferPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div id="top">
      <Nav />
      <Suspense fallback={<PageSkeleton height={3929} />}>
        <OfferBody params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}

async function OfferBody({ params }: { params: Promise<{ slug: string }> }) {
  const offer = getOffer((await params).slug);
  if (!offer) notFound();
  const more = offers.filter((o) => o.slug !== offer.slug && o.slug !== "dinner-and-stay").slice(0, 2);
  if (more.length < 2) more.push(offers.find((o) => o.slug === "dinner-and-stay")!);

  return (
    <>
      <PageHero
        image={offer.image}
        alt={offer.hero.alt}
        crumbs={[
          { label: "Home", href: routes.home },
          { label: "Special offers", href: routes.offers },
          { label: offer.name },
        ]}
        label={offer.hero.label}
        title={offer.hero.title}
        twoLines
        text={offer.hero.text}
        primary={{ label: "Book this offer", href: "#book" }}
        secondary={{ label: "What’s included", href: "#included" }}
      />
      <KeyNumbers items={offer.numbers} />

      {/* 03 — Included & book */}
      <section id="included" className="flex scroll-mt-[24px] items-start gap-[96px] px-[48px] py-[140px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[40px]">
          <div className="flex flex-col gap-[20px]">
            <p className="t-label uppercase text-text-secondary">(01) What’s included</p>
            <h2 className="t-h2 whitespace-nowrap text-text">
              {offer.included.heading[0]}
              <br />
              <em className="text-text-accent">{offer.included.heading[1]}</em>
            </h2>
          </div>
          <dl className="t-body-s">
            {offer.included.rows.map((r) => (
              <div key={r.label} className="flex items-start border-t border-line py-[18px]">
                <dt className="w-[180px] shrink-0 text-text-secondary">{r.label}</dt>
                <dd className="min-w-0 flex-1 text-text">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <OfferBooking offer={offer} />
      </section>

      <GalleryRow label="(02) A look around" heading={offer.gallery.heading} images={offer.gallery.images} />

      {/* 05 — Good to know */}
      <section className="flex items-start gap-[96px] px-[48px] pt-[140px]">
        <div className="flex w-[560px] shrink-0 flex-col gap-[20px]">
          <p className="t-label uppercase text-text-secondary">(03) Good to know</p>
          <h2 className="t-h2 text-text">
            The small <em className="text-text-accent">print</em>
          </h2>
        </div>
        <dl className="t-body-s min-w-0 flex-1">
          {offer.smallPrint.map((r) => (
            <div key={r.label} className="flex items-start border-b border-line py-[18px]">
              <dt className="w-[180px] shrink-0 text-text-secondary">{r.label}</dt>
              <dd className="min-w-0 flex-1 text-text">{r.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 06 — More offers */}
      <section className="flex flex-col gap-[48px] px-[48px] py-[140px]">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-[20px]">
            <p className="t-label uppercase text-text-secondary">(04) More offers</p>
            <h2 className="t-h2 text-text">
              You may <em className="text-text-accent">also like</em>
            </h2>
          </div>
          <Link href={routes.offers} className="t-link link-underline whitespace-pre text-text">
            {"All offers  →"}
          </Link>
        </div>
        <div className="flex gap-[32px]">
          {more.map((o) => (
            <RoomCard
              key={o.slug}
              name={o.name}
              tag={o.tag}
              image={o.image}
              href={routes.offer(o.slug)}
              bookHref={`${routes.offer(o.slug)}#book`}
              details={o.details}
              priceLead={o.price.lead}
              price={o.price.value}
              priceUnit={o.price.unit}
              viewLabel="View offer"
              bookLabel="Book this offer"
            />
          ))}
        </div>
      </section>
    </>
  );
}
