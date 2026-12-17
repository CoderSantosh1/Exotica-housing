"use client";

import { useEffect, useState } from "react";

/** Intro screen shown once per visit: logo + counter, then a curtain lifts. */
export default function Preloader() {
  const [state, setState] = useState<"show" | "leave" | "done">("show");
  const [n, setN] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("exo_intro");
      sessionStorage.setItem("exo_intro", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("is-loaded");
      const t = window.setTimeout(() => setState("done"), 0);
      return () => window.clearTimeout(t);
    }
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 1500);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else {
        setState("leave");
        document.documentElement.classList.add("is-loaded");
        window.setTimeout(() => setState("done"), 1100);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (state === "done") return null;
  return (
    <div className={`preloader ${state === "leave" ? "preloader--leave" : ""}`} aria-hidden="true">
      <div className="preloader__inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/exotica-black.svg" alt="" width={190} height={48} />
        <div className="preloader__bar"><span style={{ transform: `scaleX(${n / 100})` }} /></div>
        <span className="preloader__num">{String(n).padStart(3, "0")}</span>
      </div>
    </div>
  );
}
