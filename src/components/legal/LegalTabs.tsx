"use client";

import { useEffect, useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { OutlineButton } from "@/components/booking/ui";
import { legalDocs, type LegalDoc } from "@/lib/legal";
import { routes } from "@/lib/routes";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * Figma "Legal" (115:522): page header, tabs, "On this page" list and article.
 * The tab follows the URL hash (#privacy, #terms, #cookies) used by the footer links.
 */
export function LegalTabs() {
  const [id, setId] = useState<LegalDoc["id"]>("privacy");
  const [active, setActive] = useState(0);
  const doc = legalDocs.find((d) => d.id === id)!;

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (legalDocs.some((d) => d.id === h)) {
        setId(h as LegalDoc["id"]);
        setActive(0);
        window.scrollTo({ top: 0 });
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  // Highlight the section nearest the top of the screen.
  useEffect(() => {
    const els = doc.sections.map((s) => document.getElementById(slug(s.title)));
    const onScroll = () => {
      let i = 0;
      els.forEach((el, n) => {
        if (el && el.getBoundingClientRect().top < 200) i = n;
      });
      setActive(i);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [doc]);

  return (
    <>
      {/* 01 — Page Header */}
      <section className="flex flex-col gap-[20px] px-[48px] pb-[24px] pt-[32px]">
        <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: doc.tab }]} />
        <div className="flex items-end justify-between">
          <h1 className="t-h1 whitespace-nowrap text-text">
            {doc.title[0]}
            <em className="text-text-accent">{doc.title[1]}</em>
          </h1>
          <p className="t-body-l w-[460px] text-text-secondary">{doc.intro}</p>
        </div>
      </section>

      {/* 02 — Tabs */}
      <nav aria-label="Legal documents" className="print:hidden flex items-start gap-[10px] border-b border-line px-[48px] pb-[28px]">
        {legalDocs.map((d) => (
          <a
            key={d.id}
            href={`#${d.id}`}
            aria-current={d.id === id ? "page" : undefined}
            className={`whitespace-nowrap rounded-full px-[18px] py-[10px] t-caption ${
              d.id === id ? "bg-surface-inverse text-on-dark" : "border border-line text-text hover:border-line-strong"
            }`}
          >
            {d.tab}
          </a>
        ))}
      </nav>

      {/* 03 — Content */}
      <section className="flex items-start gap-[clamp(48px,8.333vw,120px)] px-[48px] pb-[140px] pt-[32px] print:p-0">
        <nav aria-label="On this page" className="print:hidden sticky top-[24px] flex w-[clamp(220px,20.83vw,300px)] shrink-0 flex-col">
          <p className="t-label uppercase text-text-secondary">On this page</p>
          <div className="h-[16px]" />
          {doc.sections.map((s, i) => (
            <a
              key={s.title}
              href={`#${slug(s.title)}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(slug(s.title))?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
                setActive(i);
              }}
              className={`whitespace-pre py-[10px] pl-[16px] text-[15px] leading-[24px] ${
                i === active ? "border-l-2 border-text-accent font-medium text-text" : "border-l border-line text-text-secondary hover:text-text"
              }`}
            >
              {`${String(i + 1).padStart(2, "0")}   ${s.title}`}
            </a>
          ))}
          <div className="flex flex-col items-start gap-[12px] pl-[16px] pt-[28px]">
            <a href="#top" className="t-link link-underline text-text">
              Back to top ↑
            </a>
            <button type="button" onClick={() => window.print()} className="t-link link-underline cursor-pointer text-text">
              Print this page
            </button>
          </div>
        </nav>

        <article data-no-reveal className="flex min-w-0 max-w-[760px] flex-1 flex-col gap-[56px] print:max-w-none print:gap-[28px]">
          <p className="t-label uppercase text-text-secondary">{doc.updated}</p>
          {doc.sections.map((s, i) => (
            <Section key={s.title} n={i + 1} s={s} />
          ))}
          <div className="flex items-center justify-between rounded-[8px] bg-surface-accent px-[32px] py-[28px] print:hidden">
            <div className="flex flex-col gap-[6px]">
              <p className="whitespace-nowrap font-serif text-[28px] leading-[32px] tracking-[-0.3px] text-text">{doc.questions.title}</p>
              <p className="t-body-s whitespace-pre text-text-secondary">{doc.questions.contact}</p>
            </div>
            <OutlineButton href={routes.contact}>Contact us</OutlineButton>
          </div>
        </article>
      </section>
    </>
  );
}

function Section({ n, s }: { n: number; s: LegalDoc["sections"][number] }) {
  return (
    <section id={slug(s.title)} className="flex scroll-mt-[24px] flex-col gap-[16px]">
      <h2 className="flex items-baseline gap-[12px] whitespace-nowrap">
        <span className="t-label text-text-accent">{String(n).padStart(2, "0")}</span>
        <span className="font-serif text-[36px] leading-[40px] tracking-[-0.5px] text-text">{s.title}</span>
      </h2>
      {s.body.map((p) => (
        <p key={p.slice(0, 24)} className="text-[17px] leading-[28px] text-text-secondary">
          {p}
        </p>
      ))}
    </section>
  );
}
