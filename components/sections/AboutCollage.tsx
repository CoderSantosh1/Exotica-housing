import Image from "next/image";
import { Children, Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { Label } from "@/components/ui";
import RoundBadge from "@/components/motion/RoundBadge";
import Counter from "@/components/motion/Counter";
import { splitNode } from "@/components/motion/split";

type Img = { src: string; alt: string; pos?: string };

/** Replaces the first <br /> of the title with an inline rounded image ("pill"). */
function withPill(node: ReactNode, pill: ReactNode, st = { done: false }): ReactNode {
  if (Array.isArray(node)) return node.map((c, k) => <Fragment key={k}>{withPill(c, pill, st)}</Fragment>);
  if (isValidElement(node)) {
    if (node.type === "br" && !st.done) {
      st.done = true;
      return <> {pill} </>;
    }
    const el = node as ReactElement<{ children?: ReactNode }>;
    if (el.props.children === undefined) return el;
    return cloneElement(el, undefined, withPill(el.props.children, pill, st));
  }
  return node;
}

/**
 * About section (home + about page) — editorial layout:
 *  - big heading with a small rounded photo that opens inside the sentence
 *  - tall arched photo revealed by a lifting gold curtain, slow zoom on scroll
 *  - rotating "Since 2005" badge on the photo edge
 *  - paragraph words light up while scrolling, stats with self-drawing lines
 *  - wide photo that slides open from the left
 *  - giant outline "Since 2005" moving sideways in the background
 * images: [0] = tall arched photo, [1] = small photo in the heading, [2] = wide photo
 */
export default function AboutCollage({
  label = "About Us",
  title,
  children,
  images,
  as = "h2",
}: {
  label?: string;
  title: ReactNode;
  children: ReactNode;
  images: [Img, Img, Img];
  as?: "h1" | "h2";
}) {
  const T = as;
  const pill = (
    <span className="ab__pill" data-pill aria-hidden="true">
      <Image src={images[1].src} alt="" fill quality={90} sizes="240px" style={{ objectPosition: images[1].pos }} />
    </span>
  );
  return (
    <div className="ab">
      <div className="ab__bgword" data-drift aria-hidden="true">Since 2005 ✦ Since 2005</div>

      <div className="ab__head">
        <Label>{label}</Label>
        <T className="ab__title" data-anim="words" data-split="1">{splitNode(<>{withPill(title, pill)}</>, "anim")}</T>
      </div>

      <div className="ab__grid">
        <div className="ab__media">
          <figure className="ab__main" data-curtain>
            <div className="ab__zoom" data-parallax="0.12">
              <Image src={images[0].src} alt={images[0].alt} fill priority quality={90} sizes="(max-width: 900px) 260vw, 100vw" style={{ objectPosition: images[0].pos }} />
            </div>
            <span className="ab__curtain" />
          </figure>
          <div className="ab__badge" data-badge>
            <RoundBadge />
          </div>
        </div>

        <div className="ab__text">
          <div className="ab__body" data-anim="highlight">
            {Children.map(children, (c) => (isValidElement(c) && c.type === "p" ? splitNode(c, "words") : null))}
          </div>
          <div className="ab__rest">{Children.map(children, (c) => (isValidElement(c) && c.type === "p" ? null : c))}</div>
          <figure className="ab__wide" data-wipe>
            <div className="ab__zoom" data-parallax="0.1">
              <Image src={images[2].src} alt={images[2].alt} fill quality={90} sizes="(max-width: 900px) 140vw, 60vw" style={{ objectPosition: images[2].pos }} />
            </div>
          </figure>
        </div>
      </div>
    </div>
  );
}

/** Stats with counting numbers and lines that draw themselves. "20+" counts 0→20 and keeps "+". */
export function IconList({ items }: { items: { icon: string; strong?: string; text: string }[] }) {
  return (
    <ul className="stats" data-inview>
      {items.map((s, k) => {
        const m = (s.strong ?? "").match(/^(\d+)(.*)$/);
        return (
          <li key={s.text} style={{ "--d": `${k * 0.12}s` } as React.CSSProperties}>
            <span className="stats__num">
              {m ? <><Counter value={m[1]} /><sup>{m[2]}</sup></> : s.strong}
            </span>
            <span className="stats__label">{s.text}</span>
          </li>
        );
      })}
    </ul>
  );
}
