"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

export type HeroSlide = {
  desktop: string;
  mobile: string;
  alt: string;
  title: ReactNode;
  cta?: ReactNode;
  meta?: ReactNode;
};

/** Full-width hero; images change automatically every `interval` ms. */
export default function HeroSlider({ slides, interval = 5000, label }: { slides: HeroSlide[]; interval?: number; label?: string }) {
  const [i, setI] = useState(0);
  const n = slides.length;

  useEffect(() => {
    if (n < 2) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % n), interval);
    return () => window.clearInterval(t);
  }, [n, interval]);

  const s = slides[i];

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Highlights">
      <div className="hero__sticky">
        <div className="hero__frame">
          {slides.map((sl, k) => (
            <div key={sl.desktop + k} className={`hero__slide ${k === i ? "hero__slide--active" : ""}`} aria-hidden={k !== i}>
              <picture>
                <source media="(max-width: 767px)" srcSet={sl.mobile} />
                <Image src={sl.desktop} alt={sl.alt} fill priority={k === 0} sizes="100vw" />
              </picture>
            </div>
          ))}
          <div className="hero__shade" />

          <div className="hero__content on-dark">
            {label && <p className="label label--light hero__label">{label}</p>}
            <div className="hero__slide-text" key={i}>
              {s.title}
            </div>
            <div className="hero__meta">
              {s.cta}
              {s.meta}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
