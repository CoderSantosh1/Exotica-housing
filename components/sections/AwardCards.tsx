import Image from "next/image";
import Link from "next/link";

/** Award cards in the reference "team card" style. link="page" goes to /awards, "image" opens the award image. */
export default function AwardCards({ items, link = "page" }: { items: [string, string, string][]; link?: "page" | "image" }) {
  return (
    <div className="tgrid">
      {items.map(([f, t, tag]) => {
        const src = `/images/award/${f}.webp`;
        return (
          <article className="tcard reveal" key={f}>
            <div className="tcard__img">
              <Image src={src} alt={t} fill sizes="(max-width: 600px) 50vw, 25vw" />
              <span className="tcard__tag">{tag}</span>
            </div>
            <div className="tcard__body">
              <h3>{t}</h3>
              {link === "page" ? (
                <Link href="/awards" className="btn btn--gold btn--block">View Award</Link>
              ) : (
                <a href={src} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--block">View Award</a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
