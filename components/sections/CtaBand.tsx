import { splitNode } from "@/components/motion/split";
import type { ReactNode } from "react";
import { Label } from "@/components/ui";

/** Dark call-to-action panel with glow. */
export default function CtaBand({ label, title, text, children }: { label?: string; title: ReactNode; text?: string; children: ReactNode }) {
  return (
    <div className="cta-band" data-anim="img">
      <div>
        {label && <Label light>{label}</Label>}
        <h2 data-anim="words" data-split="1">{splitNode(<>{title}</>, "anim")}</h2>
        {text && <p>{text}</p>}
      </div>
      <div className="row-actions" data-anim="fade">{children}</div>
    </div>
  );
}
