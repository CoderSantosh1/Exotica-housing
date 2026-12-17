"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Close, Play } from "@/components/ui/Icons";

/** Thumbnail that opens a YouTube video in an overlay. Falls back to the original link (href) for no-JS. */
export default function VideoModalButton({ href, embed, thumb, alt }: { href: string; embed: string; thumb: string; alt: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="testimonial__video"
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        <Image src={thumb} alt={alt} fill sizes="(max-width: 860px) 100vw, 55vw" />
        <span className="play-btn"><Play /></span>
      </a>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <iframe className="lightbox__frame" src={`${embed}${embed.includes("?") ? "&" : "?"}autoplay=1`} title={alt} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          <button className="round-btn lightbox__close" onClick={() => setOpen(false)} aria-label="Close"><Close /></button>
        </div>
      )}
    </>
  );
}
