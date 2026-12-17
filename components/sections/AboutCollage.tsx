import Image from "next/image";
import type { ReactNode } from "react";
import { Label } from "@/components/ui";

type Img = { src: string; alt: string };

/** About block: text + three-image collage with navy block (reference "About Us"). */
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
  return (
    <div className="about2__grid">
      <div className="reveal">
        <Label>{label}</Label>
        <T className="h-title">{title}</T>
        <div className="about2__body">{children}</div>
      </div>
      <div className="collage reveal">
        <span className="collage__bg" />
        <span className="collage__frame" />
        <div className="collage__main"><Image src={images[0].src} alt={images[0].alt} fill sizes="(max-width: 900px) 70vw, 34vw" /></div>
        <div className="collage__s1"><Image src={images[1].src} alt={images[1].alt} fill sizes="(max-width: 900px) 45vw, 20vw" /></div>
        <div className="collage__s2"><Image src={images[2].src} alt={images[2].alt} fill sizes="(max-width: 900px) 40vw, 16vw" /></div>
      </div>
    </div>
  );
}

/** Round-icon feature list used inside AboutCollage. */
export function IconList({ items }: { items: { icon: string; strong?: string; text: string }[] }) {
  return (
    <ul className="iconlist">
      {items.map((s) => (
        <li key={s.text}>
          <span className="iconlist__icon">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.icon} alt="" width={24} height={24} />
          </span>
          <span>
            {s.strong && <b>{s.strong}</b>} {s.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
