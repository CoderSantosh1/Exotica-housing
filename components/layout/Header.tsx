"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, mainNav } from "@/lib/site";
import { ArrowUpRight, Close } from "@/components/ui/Icons";
import { EnquireButton } from "@/components/ui/EnquireButton";

function isActive(pathname: string, href: string) {
  const clean = href.replace(/\/$/, "") || "/";
  const p = pathname.replace(/\/$/, "") || "/";
  return p === clean;
}

/** Transparent over the hero; turns solid on scroll; hides while scrolling down, returns on scroll up. */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHidden(y > 500 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y < 500) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || pathname === "/thankyou";

  return (
    <>
      <header className={`header ${solid ? "header--solid" : ""} ${hidden && !open ? "header--hidden" : ""}`}>
        <div className="container header__inner">
          <Link href="/" className="header__logo" aria-label="Exotica Housing home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-light" src="/images/exotica-white.svg" alt="logo" width={156} height={40} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-dark" src="/images/exotica-black.svg" alt="" width={156} height={40} />
          </Link>
          <nav className="nav" aria-label="Main">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
            {mainNav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(pathname, n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header__cta">
            <EnquireButton className="btn btn--line header__btn">Enquire Now</EnquireButton>
            <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${open ? "drawer--open" : ""}`} aria-hidden={!open} inert={!open} data-lenis-prevent>
        <div className="drawer__top container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/exotica-black.svg" alt="Exotica" width={150} height={38} />
          <button className="round-btn" aria-label="Close menu" onClick={() => setOpen(false)}><Close /></button>
        </div>
        <div className="container drawer__body">
          <nav aria-label="Mobile">
            {[{ label: "Home", href: "/" }, ...mainNav].map((n, k) => (
              <Link key={n.href} href={n.href} style={{ transitionDelay: open ? `${0.15 + k * 0.05}s` : "0s" }} aria-current={isActive(pathname, n.href) ? "page" : undefined}>
                <span>{String(k + 1).padStart(2, "0")}</span>
                {n.label}
                <ArrowUpRight />
              </Link>
            ))}
          </nav>
          <div className="drawer__contact">
            <span>{contact.office.join(" ")}</span>
            <a href={`tel:${contact.phones[0]}`}>{contact.phones[0]}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <EnquireButton className="btn btn--gold" onClick={() => setOpen(false)}>Enquire Now</EnquireButton>
          </div>
        </div>
      </div>
    </>
  );
}
