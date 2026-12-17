import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";

export type FocusItem = { href?: string; img: string; alt: string; icon?: string; title: string; text: string; cta?: string };

/** Tall image cards: number, title on the image, text slides up on hover. */
export default function FocusCards({ items, cols = 3 }: { items: FocusItem[]; cols?: 2 | 3 }) {
  return (
    <div className={`fgrid fgrid--${cols}`} data-stagger>
      {items.map((f, i) => {
        const inner = (
          <>
            <div className="fcard__img">
              <Image src={f.img} alt={f.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
            </div>
            <span className="fcard__num">{String(i + 1).padStart(2, "0")}</span>
            <div className="fcard__body">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              {f.href && (
                <span className="fcard__go">
                  {f.cta ?? "Explore"} <ArrowUpRight />
                </span>
              )}
            </div>
          </>
        );
        return f.href ? (
          <Link href={f.href} className="fcard" key={f.title}>{inner}</Link>
        ) : (
          <article className="fcard" key={f.title}>{inner}</article>
        );
      })}
    </div>
  );
}
