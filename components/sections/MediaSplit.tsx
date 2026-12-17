import { splitNode } from "@/components/motion/split";
import Image from "next/image";
import type { ReactNode } from "react";
import { Label } from "@/components/ui";

/** Text + large image with reveal + parallax. variant "arch" gives an arched top. */
export default function MediaSplit({
  label,
  title,
  children,
  image,
  mobileImage,
  alt,
  reverse = false,
  variant = "slant",
  ratio = "4 / 3.4",
  light = false,
  caption,
}: {
  label?: string;
  title: ReactNode;
  children?: ReactNode;
  image: string;
  mobileImage?: string;
  alt: string;
  reverse?: boolean;
  variant?: "slant" | "round" | "arch";
  ratio?: string;
  light?: boolean;
  caption?: string;
}) {
  return (
    <div className={`msplit ${reverse ? "msplit--rev" : ""}`}>
      <div className="msplit__text">
        {label && <Label light={light}>{label}</Label>}
        <h2 className="h-title" data-anim="words" data-split="1">{splitNode(<>{title}</>, "anim")}</h2>
        {children && <div className="msplit__body" data-anim="fade">{children}</div>}
      </div>
      <figure className={`msplit__fig msplit__fig--${variant}`}>
        <div className="msplit__img" style={{ aspectRatio: ratio }} data-anim="img">
          <div className="msplit__par" data-parallax="0.12">
            <picture>
              {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
              <Image src={image} alt={alt} fill quality={90} sizes="(max-width: 900px) 200vw, 100vw" />
            </picture>
          </div>
        </div>
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  );
}
