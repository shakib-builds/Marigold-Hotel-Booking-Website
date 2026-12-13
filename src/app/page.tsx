import Image from "@/components/Img";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { TestimonialCarousel } from "@/components/landing/Testimonials";
import { routes } from "@/lib/routes";

/** Figma "Landing Page — v4 · Option D" (49:19), 1440 × 7386. */
export default function Home() {
  return (
    <div id="top">
      <Hero />
      <Intro />
      <RoomsAndSuites />
      <Experiences />
      <Testimonials />
      <BookingCta />
      <Footer />
    </div>
  );
}

/*
 * 01 — Hero (49:20). Fills exactly one screen at any window size (the nav sits on top
 * of the photo). Figma draws it 840 tall; the lockup and "Scroll down" keep Figma's
 * distances from the bottom edge, and the big M shrinks on short windows.
 */
function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <Image src="/images/hero-landing.jpg" alt="Marigold House seen from the pool terrace" fill preload sizes="100vw" className="hero-zoom object-cover" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(13,13,10,0.55) 0%, rgba(13,13,10,0.3) 35%, rgba(13,13,10,0.42) 36.118%, rgba(13,13,10,0.6) 100%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 backdrop-blur-[8px]">
        <Nav variant="dark" />
      </div>

      <div className="hero-rise absolute inset-x-[48px] bottom-[clamp(96px,16.2svh,136px)] flex flex-col items-center gap-[24px] text-on-dark">
        <div className="flex flex-col items-center gap-[16px]">
          <p className="trim-cap font-serif text-[clamp(96px,19svh,160px)] leading-[1.1]">M</p>
          <div className="flex flex-col items-center gap-[8px]">
            <p className="text-[15px] font-medium leading-[normal] tracking-[9.3px] [margin-right:-9.3px]">MARIGOLD</p>
            <div className="h-px w-[120px] bg-line-on-image" />
            <p className="text-[15px] font-medium leading-[normal] tracking-[9.3px] [margin-right:-9.3px]">HOUSE</p>
            <div className="h-px w-[120px] bg-line-on-image" />
          </div>
        </div>
        <div className="flex w-full items-center gap-[21px]">
          <div className="h-px flex-1 bg-line-on-image" />
          <h1 className="font-serif text-[52px] italic leading-[52px]">Quiet rooms by the sea</h1>
          <div className="h-px flex-1 bg-line-on-image" />
        </div>
      </div>

      <a
        href="#intro"
        className="absolute bottom-[clamp(16px,3.2svh,27px)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-[10px] t-nav text-on-dark"
      >
        Scroll down
        <Image src="/icons/arrow-down.svg" alt="" width={14} height={18} className="bob" />
      </a>
    </section>
  );
}

/* 02 — Intro (49:56) · 1080 tall */
function Intro() {
  return (
    <section id="intro" className="flex h-[1080px] flex-col items-center overflow-hidden pt-[80px]">
      <div className="flex flex-col items-center gap-[24px] pb-[64px]">
        <div className="flex flex-col items-center gap-[16px]">
          <Image src="/icons/sun-over-waves.svg" alt="" width={64} height={32} />
          <h2 className="t-h1 text-center text-text">
            Quiet luxury,
            <br />
            <em className="italic text-text-accent">shaped by the sea</em>
          </h2>
        </div>
        <div className="flex flex-col gap-[16px] text-center t-body-l text-text-secondary">
          <p className="w-[680px]">
            Marigold House has stood on the edge of the Øresund since 1902. We kept the long verandas, the quiet
            gardens and the view, and built everything else around rest.
          </p>
          <p className="w-[680px]">
            From light-filled rooms to slow breakfasts and evening swims, every detail is designed to help you
            slow down and stay a little longer.
          </p>
        </div>
      </div>
      <div className="relative h-[560px] w-full shrink-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-[640px] w-1/2">
          <Image src="/images/intro-balcony.jpg" alt="A guest resting on a balcony above the sea" fill sizes="50vw" className="object-cover" />
        </div>
        <div className="absolute left-1/2 top-0 h-[640px] w-1/2">
          <Image src="/images/intro-sea-from-room.jpg" alt="The sea seen from a terrace table" fill sizes="50vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

/* 03 — Rooms & Suites (49:71) · charcoal, 140 vertical padding */
const tiles = [
  { title: "Garden Room", link: "View room", href: routes.room("garden-room"), img: "/images/room-garden.jpg", fixed: true },
  { title: "Sea View Room", link: "View room", href: routes.room("sea-view-room"), img: "/images/room-sea-view.jpg", fixed: false },
  { title: "Terrace Room", link: "View room", href: routes.room("terrace-room"), img: "/images/room-terrace-chairs.jpg", fixed: false },
  { title: "Marigold Suite", link: "View suite", href: routes.room("marigold-suite"), img: "/images/room-marigold-suite.jpg", fixed: true, gap: 20 },
];

function Tile({ t }: { t: (typeof tiles)[number] }) {
  return (
    <Link
      href={t.href}
      className={`group relative h-[520px] overflow-hidden ${t.fixed ? "w-[776px] shrink-0" : "min-w-px flex-1"}`}
    >
      <Image src={t.img} alt={t.title} fill sizes={t.fixed ? "776px" : "548px"} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#00000014] via-[#00000038] via-50% to-[#00000099]" />
      <div
        className="absolute bottom-[24px] left-1/2 flex w-[calc(100%-32px)] -translate-x-1/2 flex-col items-center"
        style={{ gap: t.gap ?? 24 }}
      >
        <p className="t-tile-title text-balance text-center text-on-dark">{t.title}</p>
        <span className="flex flex-col items-center gap-[12px]">
          <span className="t-link-caps text-on-dark">{t.link}</span>
          <span className="h-px w-full bg-surface" />
        </span>
      </div>
    </Link>
  );
}

function RoomsAndSuites() {
  return (
    <section className="flex h-[1524px] flex-col gap-[56px] bg-surface-inverse py-[140px]">
      <div className="flex items-end justify-between px-[48px]">
        <div className="flex flex-col gap-[20px]">
          <p className="t-label text-text-secondary">(01) Rooms &amp; Suites</p>
          <h2 className="t-h1 text-on-dark">Find your room</h2>
        </div>
        <Link href={routes.rooms} className="t-link link-underline text-on-dark">
          View all rooms →
        </Link>
      </div>
      <div className="flex flex-col gap-[24px] px-[48px]">
        <div className="flex gap-[20px]">
          <Tile t={tiles[0]} />
          <Tile t={tiles[1]} />
        </div>
        <div className="flex gap-[24px]">
          <Tile t={tiles[2]} />
          <Tile t={tiles[3]} />
        </div>
      </div>
    </section>
  );
}

/* 04 — Experiences (49:112) · three 640-tall split panels */
type Panel = {
  label: string;
  title: [string, string];
  body: [string, string];
  cta: string;
  href: string;
  img: string;
  inset: string;
  /** Inset photo position inside the 720px image half. */
  insetPos: { left: number | "center"; top: number };
  imageSide: "left" | "right";
};

const panels: Panel[] = [
  {
    label: "Wellness & Pool Club",
    title: ["Slow mornings,", "warm water, sea air"],
    body: [
      "Swim in the heated pool with the strait beyond the glass, then let the sauna and a signature treatment do the rest.",
      "Open daily for hotel guests, with day passes for visitors.",
    ],
    cta: "Discover wellness",
    href: routes.wellness,
    img: "/images/wellness-pool.jpg",
    inset: "/images/wellness-inset.jpg",
    insetPos: { left: 330, top: 303 },
    imageSide: "left",
  },
  {
    label: "Dining",
    title: ["Honest, seasonal,", "close to home"],
    body: [
      "Our kitchen cooks with the Nordic seasons: fish from the strait, vegetables from nearby farms and bread baked every morning.",
      "Breakfast on the veranda, dinner by candlelight.",
    ],
    cta: "See the menus",
    href: routes.dining,
    img: "/images/dining-terrace.jpg",
    inset: "/images/dining-inset.jpg",
    insetPos: { left: "center", top: 340 },
    imageSide: "right",
  },
  {
    label: "Meetings & Events",
    title: ["Rooms for ideas,", "by the water"],
    body: [
      "Six daylight rooms for 10 to 240 guests, from board meetings to weddings, with catering from our own kitchen.",
      "A dedicated host plans every detail with you.",
    ],
    cta: "Plan your event",
    href: routes.meetings,
    img: "/images/meetings-room.jpg",
    inset: "/images/meetings-inset.jpg",
    insetPos: { left: "center", top: 384 },
    imageSide: "left",
  },
];

function ExperiencePanel({ p }: { p: Panel }) {
  const image = (
    <div className="relative h-full w-1/2 shrink-0 overflow-hidden">
      <Image src={p.img} alt="" fill sizes="50vw" className="object-cover" />
      <div
        className={`absolute h-[360px] w-[288px] shadow-[0px_16px_40px_0px_#0000002e] ${p.insetPos.left === "center" ? "left-1/2 -translate-x-1/2" : ""}`}
        style={{ top: p.insetPos.top, ...(p.insetPos.left !== "center" ? { left: p.insetPos.left } : {}) }}
      >
        <Image src={p.inset} alt="" fill sizes="288px" className="object-cover" />
      </div>
    </div>
  );
  const text = (
    <div className="flex h-full min-w-px flex-1 flex-col justify-center gap-[24px] bg-surface py-[120px] pl-[120px] pr-[72px]">
      <div className="flex flex-col gap-[16px]">
        <p className="t-label text-text-accent">{p.label}</p>
        <h2 className="t-h2 text-text">
          {p.title[0]}
          <br />
          {p.title[1]}
        </h2>
      </div>
      <div className="flex flex-col gap-[16px] t-body text-text">
        <p>{p.body[0]}</p>
        <p>{p.body[1]}</p>
        <div className="h-[16px]" aria-hidden />
        <Button href={p.href} className="self-start">
          {p.cta}
        </Button>
      </div>
    </div>
  );
  return (
    <div className="flex h-[640px] w-full overflow-hidden">
      {p.imageSide === "left" ? (
        <>
          {image}
          {text}
        </>
      ) : (
        <>
          {text}
          {image}
        </>
      )}
    </div>
  );
}

function Experiences() {
  return (
    <section className="flex flex-col">
      {panels.map((p) => (
        <ExperiencePanel key={p.label} p={p} />
      ))}
    </section>
  );
}

/* 05 — Guest Testimonials (49:162) */
function Testimonials() {
  return (
    <section className="flex h-[795px] flex-col gap-[44px] bg-surface-inverse px-[48px] py-[120px]">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-[20px]">
          <p className="t-label text-on-dark-muted">(02) Guest words</p>
          <h2 className="t-h1 text-on-dark">
            What our guests
            <br />
            <em className="italic">remember</em>
          </h2>
        </div>
        <div className="flex items-center gap-[20px]">
          <p className="t-numeral text-on-dark">4.9</p>
          <div className="flex flex-col gap-[8px]">
            <div className="flex gap-[3px]" role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Image key={i} src="/icons/star.svg" alt="" width={16} height={16} />
              ))}
            </div>
            <p className="t-caption w-[220px] text-on-dark-muted">
              Average from 1,200+ guest reviews
              <br />
              on Google and Tripadvisor
            </p>
          </div>
        </div>
      </div>
      <TestimonialCarousel />
    </section>
  );
}

/* 06 — Booking CTA (49:200) · 700 tall, content bottom-aligned */
function BookingCta() {
  return (
    <section className="relative flex h-[700px] flex-col items-center justify-end gap-[28px] overflow-hidden px-[48px] py-[96px]">
      <Image src="/images/cta-terrace.jpg" alt="" fill sizes="1440px" className="object-cover" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(15,13,10,0.05) 0%, rgba(15,13,10,0.12) 30%, rgba(15,13,10,0.55) 55%, rgba(15,13,10,0.9) 100%)",
        }}
      />
      <p className="relative t-label text-on-dark">(03) Reservations</p>
      <h2 className="relative t-display text-center text-on-dark">
        Your room by the sea
        <br />
        <em className="italic text-accent-on-dark">is waiting</em>
      </h2>
      <p className="relative w-[600px] text-center t-body-l text-on-dark-muted">
        Book direct for our best rate, a late check-out and breakfast on the house.
      </p>
      <div className="relative pt-[32px]">
        <Button href={routes.rooms}>Book Now</Button>
      </div>
    </section>
  );
}
