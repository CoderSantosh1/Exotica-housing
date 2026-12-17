import { splitNode } from "@/components/motion/split";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Inner-page hero: large image with parallax + big serif title. */
export default function PageBanner({
  desktop,
  alt,
  title,
  crumb,
  video,
  aside,
  as = "h1",
}: {
  desktop?: string;
  /** kept for compatibility; not used — the 400×600 mobile files look blurry, the HD desktop image is cropped instead */
  mobile?: string;
  alt: string;
  title: ReactNode;
  crumb?: { label: string; href?: string }[];
  video?: string;
  aside?: ReactNode;
  as?: "h1" | "p";
}) {
  const T = as;
  return (
    <section className="banner" data-hero>
      <div className="banner__media">
        {video ? (
          <video autoPlay loop muted playsInline poster={desktop}>
            <source src={video} type="video/mp4" />
          </video>
        ) : (
          desktop && (
            <picture>
              <Image src={desktop} alt={alt} fill priority quality={90} sizes="(max-width: 767px) 300vw, 100vw" />
            </picture>
          )
        )}
      </div>
      <div className="banner__shade" />
      <div className="banner__content container">
        {crumb && (
          <nav className="banner__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumb.map((c) => (
              <span key={c.label} style={{ display: "contents" }}>
                <span className="banner__sep" />
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <T className="banner__title" data-anim="words" data-split="1">{splitNode(<>{title}</>, "anim")}</T>
        {aside && <div className="banner__aside">{aside}</div>}
      </div>
    </section>
  );
}
