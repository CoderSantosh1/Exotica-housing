import { banks } from "@/lib/data/home";
import { SectionHead } from "@/components/ui";

/** Banking partner logos, slowly scrolling. */
export default function BankMarquee() {
  return (
    <section className="section section--white section--tight banks">
      <div className="container">
        <SectionHead center label="Banking Partners" title={<>Empowering dreams with leading <span className="accent">financial institutions</span></>} />
      </div>
      <div className="marquee" data-anim="fade">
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
