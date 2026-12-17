"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { disclaimerIntro, disclaimerParas } from "@/lib/disclaimer";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { OPEN_ENQUIRY } from "@/components/ui/EnquireButton";
import { ArrowRight, Close } from "@/components/ui/Icons";

const COOKIE = "allow_disclaimer";

function hasCookie(name: string) {
  return document.cookie.split(";").some((c) => c.trim().startsWith(name + "="));
}

export default function Popups() {
  const pathname = usePathname();
  const [disclaimer, setDisclaimer] = useState(false);
  const [lead, setLead] = useState(false);

  const scheduleLead = useCallback(() => {
    if (window.location.pathname.includes("thankyou")) return;
    try {
      if (sessionStorage.getItem("lp_seen")) return;
    } catch {}
    window.setTimeout(() => {
      setLead((open) => {
        if (!open) {
          try { sessionStorage.setItem("lp_seen", "1"); } catch {}
        }
        return true;
      });
    }, 3000);
  }, []);

  useEffect(() => {
    if (!hasCookie(COOKIE)) {
      const t = window.setTimeout(() => setDisclaimer(true), document.documentElement.classList.contains("is-loaded") ? 800 : 2400);
      return () => window.clearTimeout(t);
    }
    scheduleLead();
  }, [scheduleLead]);

  useEffect(() => {
    const open = () => setLead(true);
    window.addEventListener(OPEN_ENQUIRY, open);
    return () => window.removeEventListener(OPEN_ENQUIRY, open);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setLead(false);
  }

  useEffect(() => {
    const anyOpen = disclaimer || lead;
    document.documentElement.style.overflow = anyOpen ? "hidden" : "";
    if (!lead) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLead(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [disclaimer, lead]);

  function agree() {
    document.cookie = `${COOKIE}=1; max-age=${60 * 60 * 24}; path=/; SameSite=Lax`;
    setDisclaimer(false);
    scheduleLead();
  }

  return (
    <>
      {disclaimer && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="disc-title">
          <div className="modal__box">
            <div className="modal__head">
              <h2 id="disc-title">Disclaimer</h2>
            </div>
            <div className="modal__body" data-lenis-prevent>
              <p>
                Thank you for visiting <Link href="/">www.exoticahousing.in</Link>. {disclaimerIntro}
              </p>
              {disclaimerParas.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="modal__foot">
              <strong>I have read &amp; understood the disclaimer</strong>
              <button className="btn btn--gold" onClick={agree} autoFocus>
                <span>I Agree</span>
                <ArrowRight className="btn__icon" />
              </button>
            </div>
          </div>
        </div>
      )}

      {lead && !disclaimer && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="lead-title" onClick={(e) => e.target === e.currentTarget && setLead(false)}>
          <div className="modal__box modal__box--sm">
            <button className="modal__close" aria-label="Close" onClick={() => setLead(false)}>
              <Close />
            </button>
            <div className="lead-head">
              <h2 id="lead-title">We will answer all your questions</h2>
            </div>
            <div className="modal__body" data-lenis-prevent>
              <EnquiryForm compact idPrefix="lp" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
