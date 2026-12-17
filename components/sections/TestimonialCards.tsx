import { splitNode } from "@/components/motion/split";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import VideoModalButton from "@/components/ui/VideoModalButton";
import { Label } from "@/components/ui";

export type Testimonial = { name: string; role: string; thumb: string; href: string; embed: string; project?: string; text?: string };

const DEFAULT_TEXT =
  "Discover real stories from real residents — seamless connectivity, peaceful surroundings, the joy of community living and modern amenities.";

/** Full dark section with resident video stories. */
export default function TestimonialCards({
  items,
  bg = "/images/fresco/fresco1-hd.webp",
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
      <div className="testi__bg" aria-hidden="true" data-parallax="0.25">
        <Image src={bg} alt="" fill sizes="100vw" />
      </div>
      <div className="container testi__inner">
        <div className="testi__head">
          <Label light>{label}</Label>
          <h2 className="h-title" data-anim="words" data-split="1">{splitNode(<>{title}</>, "anim")}</h2>
          <p className="testi__lead" data-anim="fade">{text}</p>
          <span className="testi__quote" aria-hidden="true">“</span>
        </div>
        <div className={`testi__grid ${items.length === 1 ? "testi__grid--one" : ""}`} data-stagger>
          {items.map((t) => (
            <article className="qcard" key={t.name}>
              <div className="qcard__video">
                <VideoModalButton href={t.href} embed={t.embed} thumb={t.thumb} alt={`${t.name} testimonial video`} />
              </div>
              <p className="qcard__text">{t.text ?? DEFAULT_TEXT}</p>
              <div className="qcard__who">
                <div>
                  <h3>{t.name}</h3>
                  <p className="qcard__role">{t.role}</p>
                </div>
                {t.project && (
                  <Link href={t.project} className="round-link" aria-label={`View ${t.role}`}><ArrowUpRight /></Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
