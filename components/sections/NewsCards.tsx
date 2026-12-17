import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/Icons";

export type NewsItem = { href: string; img: string; alt: string; tag: string; date?: string; title: string; text: string; by?: string; external?: boolean; contain?: boolean; cta?: string };

/** Editorial cards (image, date, serif title). Plain <a> so query-string URLs load as full pages. */
export default function NewsCards({ items, cols = 3 }: { items: NewsItem[]; cols?: 2 | 3 }) {
  return (
    <div className={`bgrid bgrid--${cols}`} data-stagger>
      {items.map((n) => {
        const ext = n.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
        return (
          <a href={n.href} className="bcard" key={n.href + n.title} {...ext}>
            <div className={`bcard__img ${n.contain ? "bcard__img--contain" : ""}`}>
              <Image src={n.img} alt={n.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
            </div>
            <div className="bcard__meta">
              <span className="bcard__tag">{n.tag}</span>
              {n.date && <span>{n.date}</span>}
            </div>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
            <span className="bcard__go">{n.cta ?? "Read more"} <ArrowUpRight /></span>
          </a>
        );
      })}
    </div>
  );
}
