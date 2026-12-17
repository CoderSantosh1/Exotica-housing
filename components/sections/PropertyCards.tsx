import Image from "next/image";
import Link from "next/link";
import Carousel from "@/components/ui/Carousel";
import { ArrowRight, Check, Pin } from "@/components/ui/Icons";
import { projectFacts } from "@/lib/content";
import type { ResidentialCard } from "@/lib/site";

function Card({ p, image }: { p: ResidentialCard; image: "list" | "home" }) {
  const facts = projectFacts[p.slug];
  return (
    <article className="prop">
      <Link href={p.href} className="prop__img" tabIndex={-1} aria-hidden="true">
        <Image src={image === "list" ? p.listImage : p.homeImage} alt={image === "list" ? p.listAlt : p.homeAlt} fill sizes="(max-width: 620px) 84vw, (max-width: 980px) 50vw, 33vw" />
        <span className="prop__badge"><Check /> Delivered</span>
      </Link>
      <div className="prop__body">
        <p className="prop__loc"><Pin /> {p.location}</p>
        <h3><Link href={p.href}>{p.name}</Link></h3>
        <p className="prop__meta">
          <span>{p.typologies}</span>
          {facts && <span>{facts.status}</span>}
          {facts && <span>{facts.type}</span>}
        </p>
        <Link href={p.href} className="text-link">View Property <ArrowRight /></Link>
      </div>
    </article>
  );
}

/** Project cards (reference "Explore Properties"). layout="carousel" or "grid". */
export default function PropertyCards({ items, layout = "carousel", image = "list" }: { items: ResidentialCard[]; layout?: "carousel" | "grid"; image?: "list" | "home" }) {
  if (layout === "grid") {
    return (
      <div className="pgrid">
        {items.map((p) => (
          <div className="reveal" key={p.slug}><Card p={p} image={image} /></div>
        ))}
      </div>
    );
  }
  return (
    <div className="carousel--side">
      <Carousel label="Residential projects">
        {items.map((p) => <Card key={p.slug} p={p} image={image} />)}
      </Carousel>
    </div>
  );
}
