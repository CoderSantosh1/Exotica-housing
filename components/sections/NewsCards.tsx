import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/Icons";

export type NewsItem = { href: string; img: string; alt: string; tag: string; date?: string; title: string; text: string; by?: string; external?: boolean; contain?: boolean; cta?: string };

/**
 * News & events — image-first cards.
 * The photo fills the card; tag + date sit on top, the title at the bottom.
 * On hover the card lifts, the photo zooms and the short text + "Read more" slide up.
 * Plain <a> so query-string URLs load as full pages.
 */
export default function NewsCards({ items, cols = 3 }: { items: NewsItem[]; cols?: 2 | 3 }) {
  return (
    <div className={`ncards ncards--${cols}`} data-stagger>
      {items.map((n) => {
        const ext = n.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
        return (
          <a href={n.href} className={`ncard ${n.contain ? "ncard--contain" : ""}`} key={n.href + n.title} {...ext}>
            <div className="ncard__img">
              <Image src={n.img} alt={n.alt} fill quality={90} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
            </div>
            <div className="ncard__top">
              <span className="ncard__tag">{n.tag}</span>
              {n.date && <span className="ncard__date">{n.date}</span>}
            </div>
            <div className="ncard__body">
              <h3>{n.title}</h3>
              <div className="ncard__more">
                <p>{n.text}</p>
                <span className="ncard__go">
                  {n.cta ?? "Read more"} <i><ArrowUpRight /></i>
                </span>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
