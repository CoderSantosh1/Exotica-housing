"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";

export default function Carousel({ children, label = "Carousel" }: { children: ReactNode; label?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 22 : el.clientWidth;
    setActive(Math.min(count - 1, Math.round(el.scrollLeft / step)));
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, [count]);

  useEffect(() => {
    update();
    const el = track.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollTo = (i: number) => {
    const el = track.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (el && item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  const by = (d: number) => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (el && first) el.scrollBy({ left: d * (first.offsetWidth + 22), behavior: "smooth" });
  };

  return (
    <div className="carousel" aria-roledescription="carousel" aria-label={label}>
      <div className="carousel__nav">
        <button className="round-btn" onClick={() => by(-1)} disabled={edges.start} aria-label="Previous"><ArrowLeft /></button>
        <button className="round-btn" onClick={() => by(1)} disabled={edges.end} aria-label="Next"><ArrowRight /></button>
      </div>
      <div className="carousel__track" ref={track}>
        {children}
      </div>
      <div className="carousel__dots">
        {Array.from({ length: count }).map((_, i) => (
          <button key={i} className={`carousel__dot ${i === active ? "carousel__dot--active" : ""}`} onClick={() => scrollTo(i)} aria-label={`Go to slide ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}
