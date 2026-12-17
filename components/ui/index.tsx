import { splitNode } from "@/components/motion/split";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

/** Highlighted (gold) part of a heading. */
export function Hl({ children }: { children: ReactNode; star?: boolean }) {
  return <span className="accent">{children}</span>;
}

/** Small gold label with a line ("ABOUT US"). */
export function Label({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p className={`label ${light ? "label--light" : ""} ${center ? "label--center" : ""}`} data-anim="fade">
      {children}
    </p>
  );
}

export function Title({ as = "h2", children, className = "" }: { as?: "h1" | "h2" | "h3"; children: ReactNode; className?: string; size?: string }) {
  const Tag = as;
  return <Tag className={`h-title ${className}`} data-anim="words" data-split="1">{splitNode(<>{children}</>, "anim")}</Tag>;
}

export type BtnVariant = "gold" | "navy" | "outline" | "white" | "glass";

/** Button-styled link. External links, PDFs and query-string URLs render a plain <a>. */
export function Pill({
  href,
  children,
  variant = "gold",
  external,
  className = "",
  download,
  icon = true,
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  external?: boolean;
  className?: string;
  download?: boolean;
  icon?: boolean;
}) {
  const cls = `btn btn--${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight className="btn__icon" />}
    </>
  );
  const isExternal = external || href.startsWith("http") || href.endsWith(".pdf") || /\.(jpe?g|png|webp)$/i.test(href);
  if (isExternal) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" download={download || undefined}>
        {inner}
      </a>
    );
  }
  if (href.includes("?")) {
    return <a href={href} className={cls}>{inner}</a>;
  }
  return <Link href={href} className={cls}>{inner}</Link>;
}
export const Btn = Pill;

/** Page section with container. tone: white | light (grey) | dark (navy). */
export function Section({
  children,
  tone = "white",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "white";
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`section section--${tone} ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

/** Section heading: label, title, intro text; center=true for the centred reference style. */
export function SectionHead({
  label,
  title,
  text,
  light,
  aside,
  as = "h2",
  center = false,
}: {
  label?: string;
  title: ReactNode;
  text?: ReactNode;
  light?: boolean;
  aside?: ReactNode;
  as?: "h1" | "h2" | "h3";
  center?: boolean;
}) {
  const T = as;
  return (
    <div className={`section-head ${center ? "section-head--center" : ""}`}>
      <div className="section-head__main">
        {label && <Label light={light} center={center}>{label}</Label>}
        <T className="h-title" data-anim="words" data-split="1">{splitNode(<>{title}</>, "anim")}</T>
        {text && <p className="section-head__text" data-anim="fade">{text}</p>}
      </div>
      {aside && <div className="section-head__aside" data-anim="fade">{aside}</div>}
    </div>
  );
}
