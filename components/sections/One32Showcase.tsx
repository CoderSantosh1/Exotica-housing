import Image from "next/image";
import type { ReactNode } from "react";
import { Label } from "@/components/ui";
import { splitNode } from "@/components/motion/split";

type Highlight = { icon?: string; title: string; text: string };

/**
 * Commercial showcase (home): dark cinematic section.
 *  - heading + text + actions on top
 *  - a big photo that grows from a rounded card to full width while you scroll (data-expand)
 *  - a giant outline "132" drifting over the photo
 *  - highlights sit on the photo as glass tiles (below it on phones)
 */
export default function One32Showcase({
  label,
  title,
  text,
  actions,
  image,
  alt,
  highlights,
  big = "132",
}: {
  label: string;
  title: ReactNode;
  text: ReactNode;
  actions?: ReactNode;
  image: string;
  alt: string;
  highlights: Highlight[];
  big?: string;
}) {
  return (
    <section className="o32">
      <div className="container o32__head">
        <div>
          <Label light>{label}</Label>
          <h2 className="o32__title" data-anim="words" data-split="1">{splitNode(<>{title}</>, "anim")}</h2>
        </div>
        <div className="o32__side" data-anim="fade">
          <p className="o32__text">{text}</p>
          {actions && <div className="o32__actions">{actions}</div>}
        </div>
      </div>

      <div className="o32__stage" data-expand>
        <div className="o32__img">
          <Image src={image} alt={alt} fill quality={90} sizes="(max-width: 900px) 300vw, 100vw" />
        </div>
        <span className="o32__big" data-parallax="0.5" aria-hidden="true">{big}</span>
        <div className="o32__shade" />
        <ul className="o32__tiles container" data-stagger>
          {highlights.map((h, i) => (
            <li className="o32__tile" key={h.title}>
              <div className="o32__tile-top">
                <span className="o32__n">{String(i + 1).padStart(2, "0")}</span>
                {h.icon && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={h.icon} alt="" width={26} height={26} />
                )}
              </div>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
