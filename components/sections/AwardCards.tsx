import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import type { Award } from "@/lib/types";

/** Awards shown as framed pieces. link="page" goes to /awards, "image" opens the award image. */
export default function AwardCards({ items, link = "page" }: { items: Award[]; link?: "page" | "image" }) {
  return (
    <div className="tgrid" data-stagger>
      {items.map(({ file: f, title: t, tag }) => {
        const src = `/images/award/${f}.webp`;
        const inner = (
          <>
            <div className="tcard__frame">
              <div className="tcard__img"><Image src={src} alt={t} fill sizes="(max-width: 600px) 50vw, 25vw" /></div>
            </div>
            <span className="tcard__tag">{tag}</span>
            <h3>{t}</h3>
            <span className="tcard__go">View award <ArrowUpRight /></span>
          </>
        );
        return link === "page" ? (
          <Link href="/awards" className="tcard" key={f}>{inner}</Link>
        ) : (
          <a href={src} target="_blank" rel="noopener noreferrer" className="tcard" key={f}>{inner}</a>
        );
      })}
    </div>
  );
}
