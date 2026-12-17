"use client";

import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

export const OPEN_ENQUIRY = "exotica:open-enquiry";

export function openEnquiry() {
  window.dispatchEvent(new CustomEvent(OPEN_ENQUIRY));
}

/** Button that opens the enquiry popup. */
export function EnquireButton({ children, className = "btn btn--gold", onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openEnquiry();
      }}
    >
      <span>{children}</span>
      <ArrowRight className="btn__icon" />
    </button>
  );
}
