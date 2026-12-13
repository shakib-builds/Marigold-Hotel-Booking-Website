import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Image from "@/components/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/PageSkeleton";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { RoomCard } from "@/components/RoomCard";
import { RoomGallery } from "@/components/rooms/RoomGallery";
import { StayPlanner } from "@/components/rooms/StayPlanner";
import { goodToKnow, roomContent } from "@/lib/roomContent";
import { getRoom, rooms, usd } from "@/lib/rooms";
import { routes } from "@/lib/routes";

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const room = getRoom((await params).slug);
  if (!room) return { title: "Room — Marigold House" };
  return pageMeta(`${room.name} — Marigold House`, `${room.details.replace(/\s+/g, " ")}. From ${usd(room.fromUsd)} a night, breakfast included.`, room.image);
}

/** Figma "Room Details — Sea View Room — Desktop 1440" (77:132), 1440 × 3738. */
export default function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  // Nav and Footer stay in the shared App Shell; the room-specific part streams in.
  return (
    <div id="top">
      <Nav />
      <Suspense fallback={<PageSkeleton height={3135} />}>
        <RoomBody params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}

async function RoomBody({ params }: { params: Promise<{ slug: string }> }) {
  const room = getRoom((await params).slug);
  if (!room) notFound();
  const content = roomContent[room.slug];

  // "You may also like": Figma shows Terrace Room + Marigold Suite for Sea View
  const others = rooms.filter((r) => r.slug !== room.slug);
  const related =
    room.slug === "sea-view-room"
      ? others.filter((r) => r.slug === "terrace-room" || r.slug === "marigold-suite")
      : others.filter((r) => r.kind === room.kind).slice(0, 2).concat(others).slice(0, 2);

  const facts = [
    { icon: "size", label: "Size", value: room.size },
    { icon: "bed", label: "Bed", value: room.bed },
    { icon: "view", label: "View", value: room.view },
    { icon: "guests", label: "Guests", value: room.guests },
  ];

  return (
    <>
      <RoomGallery
        name={room.name}
        images={[room.image, "/images/room-arched-doorway-sea.jpg", "/images/room-stone-bathroom-bath.jpg"]}
      />

      {/* 03 — Details & Availability (77:173) */}
      <section className="flex items-start gap-[64px] px-[48px] pt-[44px]">
        <div className="flex min-w-px flex-1 flex-col gap-[60px]">
          <div className="flex flex-col gap-[12px]">
            <Breadcrumb
              items={[
                { label: "Home", href: routes.home },
                { label: "Rooms & Suites", href: routes.rooms },
                { label: room.name },
              ]}
            />
            <h1 className="t-h1 whitespace-nowrap text-text">
              {room.titleSplit[0]} <em className="italic text-text-accent">{room.titleSplit[1]}</em>
            </h1>
          </div>

          <div className="flex gap-[24px] border-y border-line py-[24px]">
            {facts.map((f) => (
              <div key={f.label} className="flex min-w-px flex-1 items-center gap-[14px]">
                <Image src={`/icons/${f.icon}.svg`} alt="" width={24} height={24} />
                <div className="flex flex-col gap-[2px] whitespace-nowrap">
                  <p className="t-label text-text-secondary">{f.label}</p>
                  <p className="t-body-s text-text">{f.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-[28px]">
            <h2 className="t-h2 text-text">
              {content.heading[0]}
              <em className="italic text-text-accent">{content.heading[1]}</em>
            </h2>
            <p className="t-body-l text-text-secondary">{content.about[0]}</p>
            <p className="t-body-l text-text-secondary">{content.about[1]}</p>
          </div>

          <div className="flex flex-col gap-[24px]">
            <p className="t-label text-text-secondary">(02) In your room</p>
            <div className="flex gap-x-[32px]">
              {content.amenities.map((col, i) => (
                <ul key={i} className="flex min-w-px flex-1 flex-col">
                  {col.map((a) => (
                    <li key={a.label} className="flex h-[52px] items-center gap-[14px] border-b border-line py-[14px]">
                      <Image src={`/icons/${a.icon}.svg`} alt="" width={20} height={20} />
                      <span className="t-body-s whitespace-nowrap text-text">{a.label}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[24px]">
            <p className="t-label text-text-secondary">(03) Good to know</p>
            <dl className="flex flex-col t-body-s">
              {goodToKnow.map(([k, v]) => (
                <div key={k} className="flex border-t border-line py-[18px]">
                  <dt className="w-[200px] shrink-0 text-text-secondary">{k}</dt>
                  <dd className="min-w-px flex-1 whitespace-pre-wrap text-text">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <StayPlanner room={room} />
      </section>

      {/* 04 — You may also like (77:570) */}
      <section className="flex flex-col gap-[48px] px-[48px] pb-[120px] pt-[80px]">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-[20px]">
            <p className="t-label text-text-secondary">(04) More rooms</p>
            <h2 className="t-h2 whitespace-nowrap text-text">
              You may <em className="italic text-text-accent">also like</em>
            </h2>
          </div>
          <Link href={routes.rooms} className="t-link link-underline whitespace-pre text-text">
            {"View all rooms  →"}
          </Link>
        </div>
        <div className="flex gap-[32px]">
          {related.map((r) => (
            <RoomCard
              key={r.slug}
              name={r.name}
              tag={r.tag}
              price={usd(r.fromUsd)}
              details={r.details}
              image={r.image}
              href={routes.room(r.slug)}
              bookHref={`${routes.room(r.slug)}#stay-planner`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
