import Link from "next/link";
import { apps, contact, footerNav, residential, socials } from "@/lib/site";
import { Mail, Phone, Pin, SocialIcon } from "@/components/ui/Icons";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Awards", href: "/awards" },
  { label: "Media", href: "/media" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact-us" },
];

/**
 * Footer — dark, classic luxury:
 *  centred logo, tagline and social icons, with gold lines drawing out to the sides
 *  four columns (quick links, projects, company, get in touch + apps)
 *  copyright bar
 */
export default function Footer() {
  return (
    <footer className="fx">
      <div className="container fx__inner">
        <div className="fx__brand" data-inview>
          <span className="fx__line" aria-hidden="true" />
          <div className="fx__brand-mid">
            <Link href="/" className="fx__logo" aria-label="Exotica Housing home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/exotica-white.svg" alt="exotica" width={200} height={50} />
            </Link>
            <p className="fx__tag">Two decades of luxury living across Delhi/NCR</p>
            <div className="fx__socials">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
          <span className="fx__line" aria-hidden="true" />
        </div>

        <div className="fx__cols" data-stagger>
          <div className="fx__col">
            <h2>Quick Links</h2>
            <ul>{footerNav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div className="fx__col">
            <h2>Our Projects</h2>
            <ul>
              {residential.map((r) => <li key={r.href}><Link href={r.href}>{r.name}</Link></li>)}
              <li><Link href="/exotica-one32/">Exotica One32</Link></li>
            </ul>
          </div>
          <div className="fx__col">
            <h2>Company</h2>
            <ul>{company.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div className="fx__col fx__contact">
            <h2>Get in Touch</h2>
            <ul>
              <li>
                <span className="fx__ic"><Pin /></span>
                <span><b>Corporate Office</b>{contact.office.join(" ")}</span>
              </li>
              <li>
                <span className="fx__ic"><Phone /></span>
                <span>
                  <b>Call Us</b>
                  {contact.phones.map((p, i) => (
                    <span key={p}><a href={`tel:${p}`}>{p}</a>{i < contact.phones.length - 1 && " / "}</span>
                  ))}
                </span>
              </li>
              <li>
                <span className="fx__ic"><Mail /></span>
                <span><b>Email Us</b><a href={`mailto:${contact.email}`}>{contact.email}</a></span>
              </li>
            </ul>
            <div className="fx__apps">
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
        </div>
      </div>

      <div className="fx__bar">
        <div className="container fx__bar-inner">
          <p>Copyright 2026, All Right Reserved EXOTICA.</p>
          <p className="fx__legal">
            <Link href="/disclaimer">Disclaimer</Link>
            <span aria-hidden="true">✦</span>
            <Link href="/sitemap">Sitemap</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
