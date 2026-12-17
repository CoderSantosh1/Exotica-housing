import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export default function PageBanner({
  desktop,
  mobile,
  alt,
  title,
  crumb,
  video,
  aside,
  as = "h1",
}: {
  desktop?: string;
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
    <section className="banner">
      <div className="banner__frame">
        {video ? (
          <video autoPlay loop muted playsInline poster={desktop}>
            <source src={video} type="video/mp4" />
          </video>
        ) : (
          desktop && (
            <picture>
              {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
              <Image src={desktop} alt={alt} fill priority sizes="100vw" />
            </picture>
          )
        )}
        <div className="banner__content on-dark">
          <div>
            {crumb && (
              <nav className="banner__crumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                {crumb.map((c) => (
                  <span key={c.label} style={{ display: "contents" }}>
                    <span>/</span>
                    {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
                  </span>
                ))}
              </nav>
            )}
            <T className="banner__title">{title}</T>
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
