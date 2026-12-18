"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pin } from "@/components/ui/Icons";
import { projectFacts } from "@/lib/data/projects";
import type { ResidentialCard } from "@/lib/types";

/**
 * Residential projects as a typographic index.
 * Each project is a row: number, big serif name, location, homes, status and an arrow.
 * On desktop, hovering a row shows that project's photo floating next to the cursor
 * (it follows the mouse smoothly). On phones each row shows a small photo instead.
 */
export default function ProjectIndex({ items }: { items: ResidentialCard[] }) {
  const [active, setActive] = useState<number | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  // Smoothly move the floating photo towards the cursor
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.14;
      pos.current.y += (target.current.y - pos.current.y) * 0.14;
      const f = float.current;
      if (f) {
        const tilt = Math.max(-8, Math.min(8, (target.current.x - pos.current.x) * 0.06));
        f.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) rotate(${tilt}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    target.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div
      ref={wrap}
      className={`pindex ${active !== null ? "is-active" : ""}`}
      onPointerMove={onMove}
      onPointerLeave={() => setActive(null)}
    >
      <ol className="pindex__list" data-stagger>
        {items.map((p, i) => {
          const facts = projectFacts[p.slug];
          return (
            <li key={p.slug}>
              <Link
                href={p.href}
                className={`pindex__row ${active === i ? "is-on" : ""}`}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  if (active === null && wrap.current) {
                    const r = wrap.current.getBoundingClientRect();
                    pos.current = { x: e.clientX - r.left, y: e.clientY - r.top };
                  }
                  setActive(i);
                }}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              >
                <span className="pindex__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="pindex__thumb">
                  <Image src={p.homeImage} alt="" fill quality={90} sizes="220px" style={{ objectPosition: p.imagePos }} />
                </span>
                <span className="pindex__name">{p.name.replace(/^Exotica\s+/, "")}<em>Exotica</em></span>
                <span className="pindex__loc"><Pin /> {p.location}</span>
                <span className="pindex__type">{p.typologies}</span>
                {facts && <span className="pindex__chip">{facts.status}</span>}
                <span className="pindex__go" aria-hidden="true"><ArrowUpRight /></span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="pindex__float" ref={float} aria-hidden="true">
        {items.map((p, i) => (
          <div key={p.slug} className={`pindex__shot ${active === i ? "is-on" : ""}`}>
            <Image src={p.homeImage} alt="" fill quality={90} sizes="520px" style={{ objectPosition: p.imagePos }} />
          </div>
        ))}
        <span className="pindex__badge">View project</span>
      </div>
    </div>
  );
}
