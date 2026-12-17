"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from "@/components/ui/Icons";

export type GalleryItem = {
  src: string;
  full?: string;
  alt: string;
  title?: string;
  sub?: string;
};

export default function Gallery({
  items,
  cols = 4,
  contain = false,
  ratio,
  className = "",
  cover,
}: {
  cover?: GalleryItem;
  items: GalleryItem[];
  cols?: 2 | 3 | 4;
  contain?: boolean;
  ratio?: string;
  className?: string;
}) {
  const [idx, setIdx] = useState<number | null>(null);
  const close = useCallback(() => setIdx(null), []);
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [idx, close, go]);

  const current = idx !== null ? items[idx] : null;

  return (
    <>
      {cover ? (
        <button type="button" className={`gitem gitem--cover ${className}`} onClick={() => setIdx(0)} aria-label={`Open ${cover.title || cover.alt}`}>
          <div className="gitem__img">
            <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
            <span className="gitem__zoom"><ArrowUpRight /></span>
          </div>
          <div className="gitem__cap">{cover.title}<small>{cover.sub ?? `${items.length} photos`}</small></div>
        </button>
      ) : (
      <div className={`gallery ${cols !== 4 ? `gallery--${cols}` : ""} ${className}`} data-stagger>
        {items.map((it, i) => (
          <button key={it.src + i} type="button" className="gitem" onClick={() => setIdx(i)} aria-label={`Open ${it.title || it.alt}`}>
            <div className={`gitem__img ${contain ? "gitem__img--contain" : ""}`} style={ratio ? { aspectRatio: ratio } : undefined}>
              <Image src={it.src} alt={it.alt} fill sizes="(max-width: 700px) 50vw, (max-width: 980px) 33vw, 25vw" />
              <span className="gitem__zoom"><ArrowUpRight /></span>
            </div>
            {(it.title || it.sub) && (
              <div className="gitem__cap">
                {it.title}
                {it.sub && <small>{it.sub}</small>}
              </div>
            )}
          </button>
        ))}
      </div>
      )}

      {current && (
        <div className="lightbox" data-lenis-prevent role="dialog" aria-modal="true" aria-label={current.title || current.alt} onClick={(e) => e.target === e.currentTarget && close()}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lightbox__img" src={current.full || current.src} alt={current.alt} />
          <button className="round-btn lightbox__close" onClick={close} aria-label="Close"><Close /></button>
          {items.length > 1 && (
            <>
              <button className="round-btn lightbox__prev" onClick={() => go(-1)} aria-label="Previous"><ArrowLeft /></button>
              <button className="round-btn lightbox__next" onClick={() => go(1)} aria-label="Next"><ArrowRight /></button>
            </>
          )}
          <div className="lightbox__cap">
            {current.title ? `${current.title}${current.sub ? " – " + current.sub : ""}` : ""} {items.length > 1 ? `(${(idx ?? 0) + 1} / ${items.length})` : ""}
          </div>
        </div>
      )}
    </>
  );
}
