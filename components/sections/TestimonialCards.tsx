import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { SectionHead } from "@/components/ui";
import VideoModalButton from "@/components/ui/VideoModalButton";

export type Testimonial = { name: string; role: string; thumb: string; href: string; embed: string; project?: string; text?: string };

const DEFAULT_TEXT =
  "Watch our happy homeowners share their experiences — from seamless connectivity and peaceful surroundings to the joy of community living and modern amenities.";

/** Full section: testimonial cards over a faded photo (reference "What Our Clients Say"). */
export default function TestimonialCards({
  items,
  bg = "/images/fresco/fresco1.webp",
  label = "Testimonials",
  title = "What Our Residents Say",
  text = "Discover real stories from real residents.",
}: {
  items: Testimonial[];
  bg?: string;
  label?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="section testi">
      <div className="testi__bg" aria-hidden="true">
        <Image src={bg} alt="" fill sizes="100vw" />
      </div>
      <div className="container">
      <SectionHead center label={label} title={title} text={text} />
      <div className={`testi__grid ${items.length === 1 ? "testi__grid--one" : ""}`}>
        {items.map((t, i) => (
          <article className={`qcard reveal ${i === 0 ? "qcard--dark" : ""}`} key={t.name}>
            <div className="qcard__video">
              <VideoModalButton href={t.href} embed={t.embed} thumb={t.thumb} alt={`${t.name} testimonial video`} />
            </div>
            <h3>{t.name}</h3>
            <p className="qcard__role">{t.role}</p>
            <p className="qcard__text">{t.text ?? DEFAULT_TEXT}</p>
            {t.project && (
              <Link href={t.project} className="text-link">View Project <ArrowRight /></Link>
            )}
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
