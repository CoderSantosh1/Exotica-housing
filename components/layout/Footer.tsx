import { splitNode } from "@/components/motion/split";
import Link from "next/link";
import { apps, contact, footerNav, residential, socials } from "@/lib/site";
import { Mail, Phone, Pin, SocialIcon } from "@/components/ui/Icons";
import { EnquireButton } from "@/components/ui/EnquireButton";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Awards", href: "/awards" },
  { label: "Media", href: "/media" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__media" aria-hidden="true">
        <video autoPlay loop muted playsInline preload="none" poster="/images/fresco/Fresco-night-view.webp">
          <source src="/video/Footer.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="container footer__inner">
        <div className="footer__cta">
          <p className="footer__eyebrow" data-anim="fade">Creating Space for Life</p>
          <h2 data-anim="words" data-split="1">{splitNode(<>Let&apos;s find your next <span className="accent">address.</span></>, "anim")}</h2>
          <div className="row-actions" data-anim="fade">
            <EnquireButton className="btn btn--gold">Enquire Now</EnquireButton>
            <a className="btn btn--line" href={`tel:${contact.phones[0]}`}><span>Call {contact.phones[0]}</span></a>
          </div>
        </div>

        <div className="footer__grid" data-stagger>
          <div className="footer__brand">
            <Link href="/" className="footer__logo" aria-label="Exotica Housing home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/exotica-white.svg" alt="exotica" width={180} height={46} />
            </Link>
            <p className="footer__about">With over two decades of excellence, Exotica has redefined luxury living across Delhi/NCR.</p>
            <div className="socials">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}><SocialIcon name={s.icon} /></a>
              ))}
            </div>
            <div className="apps">
              <a href={apps.apple} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/applestore.svg" alt="apple store" width={120} height={40} />
              </a>
              <a href={apps.google} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/googleplaystore.svg" alt="google play store" width={135} height={40} />
              </a>
            </div>
          </div>
          <div className="footer__col">
            <h2>Quick Links</h2>
            <ul>{footerNav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div className="footer__col">
            <h2>Our Projects</h2>
            <ul>
              {residential.map((r) => <li key={r.href}><Link href={r.href}>{r.name}</Link></li>)}
              <li><Link href="/exotica-one32/">Exotica One32</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h2>Company</h2>
            <ul>{company.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div className="footer__col">
            <h2>Contact Info</h2>
            <ul className="fcontact">
              <li><span className="fcontact__icon"><Pin /></span><span><b>Corporate Office</b>{contact.office.join(" ")}</span></li>
              <li>
                <span className="fcontact__icon"><Phone /></span>
                <span>
                  <b>Call Us</b>
                  {contact.phones.map((p, i) => (
                    <span key={p}><a href={`tel:${p}`}>{p}</a>{i < contact.phones.length - 1 && " / "}</span>
                  ))}
                </span>
              </li>
              <li><span className="fcontact__icon"><Mail /></span><span><b>Email Us</b><a href={`mailto:${contact.email}`}>{contact.email}</a></span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__word" aria-hidden="true" data-anim="fade">EXOTICA</div>
      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <p>Copyright 2026, All Right Reserved EXOTICA.</p>
          <p><Link href="/disclaimer">Disclaimer</Link> <span className="footer__sep">/</span> <Link href="/sitemap">Sitemap</Link></p>
        </div>
      </div>
    </footer>
  );
}
