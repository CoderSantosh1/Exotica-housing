"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/ui/Icons";

export type FocusPanel = { href: string; img: string; pos?: string; alt: string; tag: string; title: string; text: string; cta?: string };

/**
 * "Our Main Focus" — expanding image panels.
 * The open panel is wide and shows its text; the others shrink to slim strips with a
 * vertical title. Panels change on hover / focus / tap and also cycle on their own
 * (paused while the pointer is over the section). On phones they stack vertically.
 * Scroll-in animation (panels rise in from a clip) is done by MotionProvider via data-panels.
 */
/** Freight Big has an empty "/" glyph, so slashes are shown in BentonSans. */
function withSlash(t: string) {
  return t.split("/").flatMap((part, k) => (k ? [<span className="slash" key={k}>/</span>, part] : [part]));
}

export default function FocusPanels({ items, interval = 5500 }: { items: FocusPanel[]; interval?: number }) {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  // Auto-cycle only while the section is on screen and nobody is interacting
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrap.current;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    if (el) io.observe(el);
    const t = window.setInterval(() => {
      if (visible) setActive((a) => (a + 1) % items.length);
    }, interval);
    return () => {
      io.disconnect();
      window.clearInterval(t);
    };
  }, [hold, items.length, interval]);

  return (
    <div
      ref={wrap}
      className={`fpanels ${hold ? "is-hold" : ""}`}
      data-panels
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
    >
      {items.map((f, i) => {
        const open = i === active;
        return (
          <article
            key={f.title}
            className={`fpanel ${open ? "is-open" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onClick={() => setActive(i)}
          >
            <div className="fpanel__img">
              <Image src={f.img} alt={f.alt} fill quality={90} sizes="(max-width: 900px) 200vw, 100vw" style={{ objectPosition: f.pos }} />
            </div>
            <span className="fpanel__num">{String(i + 1).padStart(2, "0")}</span>

            {/* slim state: vertical title */}
            <span className="fpanel__vtitle" aria-hidden={open}>
              {withSlash(f.title)}
            </span>

            {/* open state: full content */}
            <div className="fpanel__body" aria-hidden={!open}>
              <span className="fpanel__pre">{f.tag}</span>
              <h3 className="fpanel__title">{withSlash(f.title)}</h3>
              <p className="fpanel__text">{f.text}</p>
              <Link href={f.href} className="fpanel__go" tabIndex={open ? 0 : -1} onFocus={() => setActive(i)}>
                <span>{f.cta ?? "Explore"}</span>
                <i><ArrowUpRight /></i>
              </Link>
            </div>

            {open && !hold && <span className="fpanel__bar" key={`bar${active}`} style={{ animationDuration: `${interval}ms` }} />}
          </article>
        );
      })}
    </div>
  );
}
