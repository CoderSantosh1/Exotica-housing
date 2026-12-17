import { splitNode } from "@/components/motion/split";
import type { ReactNode } from "react";
import { Label } from "@/components/ui";

/** Two columns: label + big title on the left, lead text on the right. */
export default function Intro({ label, title, children, as = "h2" }: { label?: string; title: ReactNode; children: ReactNode; as?: "h1" | "h2" }) {
  const T = as;
  return (
    <div className="intro">
      <div>
        {label && <Label>{label}</Label>}
        <T className="h-title" data-anim="words" data-split="1">{splitNode(<>{title}</>, "anim")}</T>
      </div>
      <div className="intro__text prose" data-anim="fade">
        <span className="intro__rule" data-anim="line" />
        {children}
      </div>
    </div>
  );
}
