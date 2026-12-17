import Image from "next/image";
import type { ReactNode } from "react";
import { Label } from "@/components/ui";

/** Text + image block. variant "slant" cuts the image corner (reference style). */
export default function MediaSplit({
  label,
  title,
  children,
  image,
  mobileImage,
  alt,
  reverse = false,
  variant = "slant",
  ratio = "16 / 10.5",
  light = false,
}: {
  label?: string;
  title: ReactNode;
  children?: ReactNode;
  image: string;
  mobileImage?: string;
  alt: string;
  reverse?: boolean;
  variant?: "slant" | "round";
  ratio?: string;
  light?: boolean;
}) {
  return (
    <div className={`msplit ${reverse ? "msplit--rev" : ""}`}>
      <div className="msplit__text reveal">
        {label && <Label light={light}>{label}</Label>}
        <h2 className="h-title">{title}</h2>
        {children && <div className="msplit__body">{children}</div>}
      </div>
      <div className={`msplit__img msplit__img--${variant} reveal`} style={{ aspectRatio: ratio }}>
        <picture>
          {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
          <Image src={image} alt={alt} fill sizes="(max-width: 900px) 100vw, 55vw" />
        </picture>
      </div>
    </div>
  );
}
