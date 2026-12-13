"use client";

import Image from "@/components/Img";
import { useEffect, useState } from "react";

/** Figma "02 — Gallery" (77:161): 864×600 main photo + two stacked 464×292 photos. */
export function RoomGallery({ images, name }: { images: [string, string, string]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => ((i ?? 0) + 1) % images.length);
      if (e.key === "ArrowLeft") setOpen((i) => ((i ?? 0) - 1 + images.length) % images.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <>
      <section className="flex gap-[16px] px-[48px]">
        <button type="button" onClick={() => setOpen(0)} className="relative h-[600px] min-w-px flex-1 cursor-zoom-in" aria-label={`Open photo 1 of ${name}`}>
          <Image src={images[0]} alt={name} fill preload sizes="864px" className="object-cover" />
        </button>
        <div className="flex h-[600px] w-[464px] shrink-0 flex-col gap-[16px]">
          <button type="button" onClick={() => setOpen(1)} className="relative min-h-px w-full flex-1 cursor-zoom-in" aria-label="Open photo 2">
            <Image src={images[1]} alt="" fill sizes="464px" className="object-cover" />
          </button>
          <div className="relative min-h-px w-full flex-1 overflow-hidden">
            <button type="button" onClick={() => setOpen(2)} className="absolute inset-0 cursor-zoom-in" aria-label="Open photo 3">
              <Image src={images[2]} alt="" fill sizes="464px" className="object-cover" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(0)}
              className="absolute bottom-[16px] right-[16px] flex cursor-pointer items-center gap-[8px] rounded-full bg-surface px-[16px] py-[10px] t-caption text-text hover:bg-surface-accent"
            >
              <Image src="/icons/grid.svg" alt="" width={16} height={16} />
              View all 14 photos
            </button>
          </div>
        </div>
      </section>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photos" className="fixed inset-0 z-50 flex items-center justify-center bg-surface-inverse/95" onClick={() => setOpen(null)}>
          <div className="relative h-[80vh] w-[80vw]" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open]} alt="" fill sizes="80vw" className="object-contain" />
          </div>
          <button type="button" onClick={() => setOpen(null)} className="absolute right-[48px] top-[24px] flex cursor-pointer items-center gap-[10px] border border-on-dark px-[28px] py-[9px] t-nav text-on-dark">
            <Image src="/icons/close.svg" alt="" width={12} height={12} />
            Close
          </button>
          <p className="absolute bottom-[24px] t-label text-on-dark-muted">{`${String(open + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`}</p>
        </div>
      )}
    </>
  );
}
