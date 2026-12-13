import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { routes } from "@/lib/routes";
import type { Experience, Feature, Heading } from "@/lib/experiences";
import { EnquiryForm } from "./EnquiryForm";

/**
 * Shared template for Figma "Wellness" (98:359), "Dining" (100:376) and
 * "Meetings & Events" (100:693): Hero 720, Key numbers 191, Intro 448, List 655,
 * Feature 920 + 780, Prices 767, Gallery 770, Plan your visit, Footer.
 */
export function ExperiencePage({ x }: { x: Experience }) {
  return (
    <div id="top">
      <Nav />

      {/* 01 — Hero */}
      <section className="relative h-[720px] overflow-hidden">
        <Image src={x.hero.image} alt={x.hero.alt} fill sizes="1440px" className="object-cover" preload />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0d0a0d] via-[#0f0d0a26] via-40% to-[#0f0d0acc]" />
        <div className="absolute bottom-[72px] left-[48px] flex flex-col items-start gap-[20px]">
          <Breadcrumb className="text-on-dark" items={[{ label: "Home", href: routes.home }, { label: x.crumb }]} />
          <p className="t-label uppercase text-on-dark">{x.hero.label}</p>
          <h1 className="t-display whitespace-nowrap text-on-dark">
            {x.hero.title[0]}
            <em className="text-accent-on-dark">{x.hero.title[1]}</em>
          </h1>
          <p className="t-body-l w-[600px] text-on-dark">{x.hero.text}</p>
          <div className="flex gap-[12px] pt-[12px]">
            <Button href={x.hero.primary.href}>{x.hero.primary.label}</Button>
            <Link
              href={x.hero.secondary.href}
              className="t-button rounded-full border border-line-on-image px-[28px] py-[14px] text-on-dark transition-colors hover:bg-white/10"
            >
              {x.hero.secondary.label}
            </Link>
          </div>
        </div>
      </section>

      {/* 02 — Key numbers */}
      <section aria-label="At a glance" className="flex border-b border-line p-[48px]">
        {x.numbers.map((n, i) => (
          <div key={n.label} className={`flex flex-1 flex-col gap-[8px] ${i ? "border-l border-line pl-[32px]" : ""}`}>
            <p className="t-h2 whitespace-nowrap text-text">{n.value}</p>
            <p className="t-caption text-text-secondary">{n.label}</p>
          </div>
        ))}
      </section>

      {/* 03 — Intro */}
      <section className="flex items-start gap-[64px] px-[48px] py-[140px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[20px]">
          <SectionHeading h={x.intro.heading} />
        </div>
        <p className="t-body-l w-[600px] shrink-0 pt-[48px] text-text-secondary">{x.intro.text}</p>
      </section>

      {/* 04 — List */}
      <section className="flex items-start gap-[64px] bg-surface-accent px-[48px] py-[120px]">
        <div className="flex w-[400px] shrink-0 flex-col gap-[20px]">
          <SectionHeading h={x.list.heading} />
          <p className="t-body-s w-[380px] text-text-secondary">{x.list.text}</p>
        </div>
        <ol className="flex min-w-0 flex-1 flex-col">
          {x.list.items.map((it, i) => (
            <li key={it.title} className="flex items-center gap-[24px] border-t border-line-strong py-[24px]">
              <span className="t-label w-[48px] shrink-0 text-text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h4 w-[200px] shrink-0 text-text">{it.title}</h3>
              <p className="t-body-s min-w-0 flex-1 text-text-secondary">{it.text}</p>
              <p className="t-caption w-[90px] shrink-0 text-right text-text">{it.meta}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 05 — Features */}
      <FeatureBlock f={x.features[0]} imagesFirst className="py-[140px]" />
      <FeatureBlock f={x.features[1]} className="pb-[140px]" />

      {/* 06 — Menu / Prices */}
      <section id="menu" className="flex scroll-mt-[24px] flex-col items-start gap-[56px] bg-surface-inverse px-[48px] py-[120px]">
        <div className="flex flex-col gap-[20px]">
          <p className="t-label uppercase text-on-dark-muted">{x.prices.label}</p>
          <h2 className="t-h2 text-on-dark">
            {x.prices.heading[0]}
            <br />
            <em className="text-accent-on-dark">{x.prices.heading[1]}</em>
          </h2>
        </div>
        <div className="flex w-full items-start gap-[48px]">
          {x.prices.groups.map((g) => (
            <div key={g.title} className="flex min-w-0 flex-1 flex-col">
              <h3 className="t-h4 pb-[20px] text-on-dark">{g.title}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it.name} className="flex items-start gap-[16px] border-t border-line-on-dark py-[18px]">
                    <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                      <p className="t-name text-on-dark">{it.name}</p>
                      <p className="t-caption text-on-dark-muted">{it.note}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-[4px]">
                      <p className="t-name text-accent-on-dark">{it.price}</p>
                      <p className="t-caption text-on-dark-muted">{it.meta}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 07 — Gallery */}
      <section className="flex flex-col gap-[48px] px-[48px] pt-[140px]">
        <div className="flex flex-col gap-[20px]">
          <p className="t-label uppercase text-text-secondary">{x.gallery.label}</p>
          <h2 className="t-h2 text-text">
            {x.gallery.heading[0]}
            <em className="text-text-accent">{x.gallery.heading[1]}</em>
          </h2>
        </div>
        <div className="flex gap-[16px]">
          {x.gallery.images.map((g, i) => (
            <div key={g.src} className={`relative h-[480px] overflow-hidden rounded-[4px] ${i === 1 ? "w-[640px] shrink-0" : "min-w-0 flex-1"}`}>
              <Image src={g.src} alt={g.alt} fill sizes={i === 1 ? "640px" : "384px"} className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* 08 — Plan your visit */}
      <section id="book" className="flex scroll-mt-[24px] items-start gap-[96px] px-[48px] py-[140px]">
        <div className="flex min-w-0 flex-1 flex-col gap-[40px]">
          <div className="flex flex-col gap-[20px]">
            <SectionHeading h={x.plan.heading} />
          </div>
          <dl className="t-body-s">
            {x.plan.facts.map((f) => (
              <div key={f.label} className="flex items-start border-t border-line py-[18px]">
                <dt className="w-[180px] shrink-0 text-text-secondary">{f.label}</dt>
                <dd className="min-w-0 flex-1 text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <EnquiryForm form={x.plan.form} />
      </section>

      <Footer />
    </div>
  );
}

function SectionHeading({ h }: { h: Heading }) {
  return (
    <>
      <p className="t-label uppercase text-text-secondary">{h.label}</p>
      <h2 className="t-h2 whitespace-nowrap text-text">
        {h.title[0]}
        <br />
        <em className="text-text-accent">{h.title[1]}</em>
      </h2>
    </>
  );
}

function FeatureBlock({ f, imagesFirst = false, className }: { f: Feature; imagesFirst?: boolean; className: string }) {
  const images = (
    <div className="relative h-[640px] w-[660px] shrink-0">
      <div
        className={`absolute top-0 h-[640px] overflow-hidden rounded-[4px] ${
          !f.inset ? "left-0 w-[660px]" : f.inset.side === "right" ? "left-0 w-[560px]" : "left-[100px] w-[560px]"
        }`}
      >
        <Image src={f.image.src} alt={f.image.alt} fill sizes={f.inset ? "560px" : "660px"} className="object-cover" />
      </div>
      {f.inset && (
        <div
          className={`absolute top-[400px] h-[320px] w-[260px] overflow-hidden rounded-[4px] border-8 border-surface shadow-[0_16px_40px_0_#0000002e] ${
            f.inset.side === "right" ? "left-[400px]" : "left-0"
          }`}
        >
          <Image src={f.inset.src} alt={f.inset.alt} fill sizes="260px" className="object-cover" />
        </div>
      )}
    </div>
  );
  return (
    <section className={`flex items-center gap-[96px] px-[48px] ${className}`}>
      {imagesFirst && images}
      <div className="flex min-w-0 flex-1 flex-col items-start gap-[28px]">
        <div className="flex flex-col gap-[20px]">
          <SectionHeading h={f.heading} />
        </div>
        <p className="t-body-l text-text-secondary">{f.text}</p>
        <ul className="w-full">
          {f.points.map((p) => (
            <li key={p} className="flex items-center gap-[16px] border-t border-line py-[14px]">
              <Image src="/icons/dash.svg" alt="" width={16} height={16} unoptimized />
              <span className="t-body-s text-text">{p}</span>
            </li>
          ))}
        </ul>
        <div className="h-[4px]" />
        <Button href={f.cta.href}>{f.cta.label}</Button>
      </div>
      {!imagesFirst && images}
    </section>
  );
}
