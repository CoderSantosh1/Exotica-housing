"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contact, mainNav } from "@/lib/site";
import { ArrowUpRight, Close } from "@/components/ui/Icons";
import { EnquireButton } from "@/components/ui/EnquireButton";

function isActive(pathname: string, href: string) {
  const clean = href.replace(/\/$/, "") || "/";
  const p = pathname.replace(/\/$/, "") || "/";
  return p === clean;
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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

  return (
    <>
      <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
        <div className="container header__inner">
          <Link href="/" className="header__logo" aria-label="Exotica Housing home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/exotica-black.svg" alt="logo" width={156} height={40} />
          </Link>
          <nav className="nav" aria-label="Main">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
            {mainNav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(pathname, n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header__cta">
            <span className="header__divider" aria-hidden="true" />
            <EnquireButton className="btn btn--gold header__btn">Enquire Now</EnquireButton>
            <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${open ? "drawer--open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="drawer__top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/exotica-white.svg" alt="Exotica" width={140} height={36} />
          <button className="round-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <Close />
          </button>
        </div>
        <nav aria-label="Mobile">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
            Home <ArrowUpRight />
          </Link>
          {mainNav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(pathname, n.href) ? "page" : undefined}>
              {n.label} <ArrowUpRight />
            </Link>
          ))}
        </nav>
        <EnquireButton className="btn btn--gold" onClick={() => setOpen(false)}>
          Enquire Now
        </EnquireButton>
        <div className="drawer__contact mt-m">
          <span>{contact.office.join(" ")}</span>
          <a href={`tel:${contact.phones[0]}`}>{contact.phones[0]}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
    </>
  );
}
