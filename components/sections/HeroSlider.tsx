"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type HeroSlide = {
  desktop: string;
  mobile: string;
  alt: string;
  title: ReactNode;
  cta?: ReactNode;
  meta?: ReactNode;
};

export type HeroVideo = {
  src: string; // desktop video
  mobileSrc?: string; // lighter video for phones
  poster: string;
  mobilePoster?: string;
};

/**
 * Full-screen hero.
 * - Background: a looping video (when `video` is given) or images that wipe in automatically.
 * - First load: the background opens from a rounded frame to full screen.
 * - Titles change every `interval` ms; letters rise in one by one with a soft blur.
 *   Split titles on the server with splitNode(title, "chars") before passing them in.
 * - Optional glass `card` in the bottom-right corner (desktop).
 * - Background follows the mouse slightly (desktop) and zooms/fades on scroll (MotionProvider).
 */
export default function HeroSlider({
  slides,
  interval = 6000,
  label,
  video,
  card,
}: {
  slides: HeroSlide[];
  interval?: number;
  label?: string;
  video?: HeroVideo;
  card?: ReactNode;
}) {
  const [state, setState] = useState({ i: 0, prev: -1 });
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const ref = useRef<HTMLElement>(null);
  const mouse = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (n < 2) return;
    const t = window.setInterval(() => setState((s) => ({ i: (s.i + 1) % n, prev: s.i })), interval);
    return () => window.clearInterval(t);
  }, [n, interval]);

  // Respect "reduce motion": keep the video still
  useEffect(() => {
    if (video && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      vid.current?.pause();
      const t = window.setTimeout(() => setPaused(true), 0);
      return () => window.clearTimeout(t);
    }
  }, [video]);

  // Mouse parallax (only on devices with a real pointer)
  useEffect(() => {
    const el = ref.current;
    const m = mouse.current;
    if (!el || !m || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        m.style.transform = `translate3d(${(-x * 26).toFixed(1)}px, ${(-y * 18).toFixed(1)}px, 0) scale(1.05)`;
      });
    };
    const onLeave = () => (m.style.transform = "");
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const toggleVideo = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  const { i, prev } = state;
  const s = slides[i];

  return (
    <section className={`hero ${video ? "hero--video" : ""}`} ref={ref} data-hero aria-roledescription="carousel" aria-label="Highlights">
      <div className="hero__media">
        <div className="hero__mouse" ref={mouse}>
          {video ? (
            <>
              <picture className="hero__poster">
                {video.mobilePoster && <source media="(max-width: 767px)" srcSet={video.mobilePoster} />}
                <Image src={video.poster} alt="" fill priority quality={90} sizes="100vw" />
              </picture>
              <video ref={vid} className="hero__video" autoPlay muted loop playsInline preload="auto" poster={video.poster} aria-hidden="true">
                {video.mobileSrc && <source src={video.mobileSrc} type="video/mp4" media="(max-width: 767px)" />}
                <source src={video.src} type="video/mp4" />
              </video>
            </>
          ) : (
            slides.map((sl, k) => (
              <div
                key={sl.desktop + k}
                className={`hero__slide ${k === i ? "hero__slide--active" : ""} ${k === i && prev >= 0 ? "hero__slide--wipe" : ""} ${k === prev ? "hero__slide--prev" : ""}`}
                aria-hidden={k !== i}
              >
                <picture>
                  <source media="(max-width: 767px)" srcSet={sl.mobile} />
                  <Image src={sl.desktop} alt={sl.alt} fill priority={k === 0} quality={90} sizes="(max-width: 767px) 300vw, 100vw" />
                </picture>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="hero__shade" />
      <div className="hero__content container">
        {label && <p className="hero__label">{label}</p>}
        <div className="hero__slide-text" key={i}>
          {s.title}
        </div>
        <div className="hero__meta" key={`m${i}`}>
          {s.cta}
          {s.meta}
        </div>
      </div>
      {card && <aside className="hero__card">{card}</aside>}
      {video && (
        <button type="button" className="hero__pause" onClick={toggleVideo} aria-label={paused ? "Play background video" : "Pause background video"}>
          {paused ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>
          )}
        </button>
      )}
      {n > 1 && (
        <div className="hero__progress" aria-hidden="true">
          <span key={i} style={{ animationDuration: `${interval}ms` }} />
        </div>
      )}
    </section>
  );
}
