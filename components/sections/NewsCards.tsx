import Image from "next/image";
import { ArrowRight } from "@/components/ui/Icons";

export type NewsItem = { href: string; img: string; alt: string; tag: string; date?: string; title: string; text: string; by?: string; external?: boolean; contain?: boolean; cta?: string };

function DateBadge({ date }: { date: string }) {
  const [d, m, y] = date.split(" ");
  return (
    <span className="date-badge"><b>{d}</b><span>{m}</span><span>{y}</span></span>
  );
}

/** Blog-style cards (reference "Latest Articles"). Uses plain <a> so query-string URLs load as full pages. */
export default function NewsCards({ items, cols = 3 }: { items: NewsItem[]; cols?: 2 | 3 }) {
  return (
    <div className={`bgrid bgrid--${cols}`}>
      {items.map((n) => {
        const ext = n.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
        return (
          <article className="bcard reveal" key={n.href + n.title}>
            <a href={n.href} className={`bcard__img ${n.contain ? "bcard__img--contain" : ""}`} tabIndex={-1} aria-hidden="true" {...ext}>
              <Image src={n.img} alt={n.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
              <span className="bcard__tag">{n.tag}</span>
              {n.date && <DateBadge date={n.date} />}
            </a>
            <div className="bcard__body">
              <h3><a href={n.href} {...ext}>{n.title}</a></h3>
              <p>{n.text}</p>
              <div className="bcard__foot">
                {n.by ? <span className="bcard__by">By <b>{n.by}</b></span> : <span />}
                <a href={n.href} className="text-link" {...ext}>{n.cta ?? "Read More"} <ArrowRight /></a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
