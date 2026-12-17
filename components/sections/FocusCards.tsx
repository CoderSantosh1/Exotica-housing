import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";

export type FocusItem = { href?: string; img: string; alt: string; icon?: string; title: string; text: string; cta?: string };

/** Image cards with a round navy icon on the image edge (reference "Our Main Focus"). */
export default function FocusCards({ items, cols = 3 }: { items: FocusItem[]; cols?: 2 | 3 }) {
  return (
    <div className={`fgrid fgrid--${cols}`}>
      {items.map((f) => {
        const img = <Image src={f.img} alt={f.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />;
        return (
          <article className="fcard reveal" key={f.title}>
            {f.href ? (
              <Link href={f.href} className="fcard__img" tabIndex={-1} aria-hidden="true">{img}</Link>
            ) : (
              <div className="fcard__img">{img}</div>
            )}
            {f.icon && (
              <span className="fcard__icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.icon} alt="" width={26} height={26} />
              </span>
            )}
            <div className={`fcard__body ${f.icon ? "" : "fcard__body--noicon"}`}>
              <h3>{f.href ? <Link href={f.href}>{f.title}</Link> : f.title}</h3>
              <p>{f.text}</p>
              {f.href && (
                <Link href={f.href} className="text-link">
                  {f.cta ?? "Learn More"} <ArrowRight />
                </Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
