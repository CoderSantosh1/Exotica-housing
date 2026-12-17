import { banks } from "@/lib/content";
import { SectionHead } from "@/components/ui";

/** Banking partner logos, scrolling (full-width section). */
export default function BankMarquee() {
  return (
    <section className="section section--light section--tight">
      <div className="container">
        <SectionHead center label="Banking Partners" title="Empowering dreams with leading financial institutions" />
      </div>
      <div className="marquee">
        <div className="marquee__track">
          {[...banks, ...banks].map((b, i) => (
            <div className="marquee__item" key={i} aria-hidden={i >= banks.length}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.src} alt={b.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
