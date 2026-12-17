"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Number that counts up from 0 when it scrolls into view ("05" keeps its leading zero).
 * Done with React state, so the page HTML is never changed behind React's back.
 */
export default function Counter({ value, duration = 2200 }: { value: string; duration?: number }) {
  const end = Number(value);
  const pad = value.length;
  const [n, setN] = useState(end);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let started = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    // start from 0 only once we know the number is not on screen yet / about to animate
    raf = requestAnimationFrame(() => setN(0));
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);

  return <span ref={ref}>{String(n).padStart(pad, "0")}</span>;
}
