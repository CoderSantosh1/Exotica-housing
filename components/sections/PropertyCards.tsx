import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pin } from "@/components/ui/Icons";
import { projectFacts } from "@/lib/data/projects";
import type { ResidentialCard } from "@/lib/types";

function Card({ p, image, i }: { p: ResidentialCard; image: "list" | "home"; i: number }) {
  const facts = projectFacts[p.slug];
  return (
    <Link href={p.href} className="prop">
      <div className="prop__img">
        <Image src={image === "list" ? p.listImage : p.homeImage} alt={image === "list" ? p.listAlt : p.homeAlt} fill quality={90} sizes="(max-width: 700px) 200vw, (max-width: 1100px) 110vw, 75vw" style={{ objectPosition: p.imagePos }} />
        <span className="prop__badge">Delivered</span>
        <span className="prop__view">View <ArrowUpRight /></span>
      </div>
      <div className="prop__body">
        <span className="prop__n">{String(i + 1).padStart(2, "0")}</span>
        <div>
          <h3>{p.name}</h3>
          <p className="prop__loc"><Pin /> {p.location}</p>
          <p className="prop__meta">
            <span>{p.typologies}</span>
            {facts && <span>{facts.status}</span>}
          </p>
        </div>
      </div>
    </Link>
  );
}

/** Projects. layout="carousel" = horizontal scroll section (pinned on desktop); "grid" = editorial grid. */
export default function PropertyCards({ items, layout = "carousel", image = "list" }: { items: ResidentialCard[]; layout?: "carousel" | "grid"; image?: "list" | "home" }) {
  if (layout === "grid") {
    return (
      <div className="pgrid" data-stagger>
        {items.map((p, i) => <Card key={p.slug} p={p} image={image} i={i} />)}
      </div>
    );
  }
  return (
    <div className="hscroll" data-hscroll>
      <div className="hscroll__track" data-hscroll-track>
        {items.map((p, i) => (
          <div className="hscroll__item" key={p.slug}><Card p={p} image={image} i={i} /></div>
        ))}
        <div className="hscroll__item hscroll__end">
          <Link href="/residential" className="hscroll__all">
            <span>View all<br />projects</span>
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </div>
  );
}
