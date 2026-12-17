import type { ReactNode } from "react";
import { Label } from "@/components/ui";

/** Two columns: label + big title on the left, lead text on the right. */
export default function Intro({ label, title, children, as = "h2" }: { label?: string; title: ReactNode; children: ReactNode; as?: "h1" | "h2" }) {
  const T = as;
  return (
    <div className="intro">
      <div className="reveal">
        {label && <Label>{label}</Label>}
        <T className="h-title">{title}</T>
      </div>
      <div className="intro__text prose reveal">{children}</div>
    </div>
  );
}
