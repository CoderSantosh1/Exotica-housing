import type { ReactNode } from "react";
import { Label } from "@/components/ui";

/** Navy call-to-action strip. */
export default function CtaBand({ label, title, text, children }: { label?: string; title: ReactNode; text?: string; children: ReactNode }) {
  return (
    <div className="cta-band reveal">
      <div>
        {label && <Label light>{label}</Label>}
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      <div className="row-actions">{children}</div>
    </div>
  );
}
