import Link from "next/link";
import { Section } from "@/components/ui";
import { PageBanner } from "@/components/sections";
import { residential } from "@/lib/site";

export const metadata = {
  title: "Browse the Exotica Housing sitemap to find important website pages, residential projects, company information, and other resources with ease.",
  alternates: { canonical: "/sitemap" },
};

const groups = [
  { title: "Home", href: "/", items: [] as { label: string; href: string }[] },
  { title: "About Us", href: "/about", items: [{ label: "Awards", href: "/awards" }] },
  { title: "Residential", href: "/residential", items: residential.map((r) => ({ label: r.name, href: r.href })) },
  { title: "Commercial", href: "/exotica-one32/", items: [{ label: "Exotica One32", href: "/exotica-one32/" }] },
  { title: "CSR", href: "/csr", items: [] },
  { title: "Media", href: "/media", items: [{ label: "Corporate Warriors", href: "/events-gallery?event_category_id=1" }, { label: "Senior Citizens Day", href: "/events-gallery?event_category_id=2" }] },
  { title: "Career", href: "/career", items: [{ label: "Planning Manager", href: "/job-detail?job=planning-manager" }, { label: "Senior Architect", href: "/job-detail?job=senior-architect" }, { label: "Guest Relation Executive", href: "/job-detail?job=guest-relation-executive" }] },
  { title: "Contact Us", href: "/contact-us", items: [] },
  { title: "Disclaimer", href: "/disclaimer", items: [] },
  { title: "Sitemap", href: "/sitemap", items: [] },
];

export default function SitemapPage() {
  return (
    <>
      <PageBanner desktop="/images/about-banner.webp" alt="Exotica Housing" title="Sitemap" crumb={[{ label: "Sitemap" }]} />
      <Section tone="light">
        <div className="sitemap-grid">
          {groups.map((g) => (
            <div key={g.title} className="reveal">
              <h2><Link href={g.href}>{g.title}</Link></h2>
              {g.items.length > 0 && (
                <ul>{g.items.map((i) => <li key={i.href}>{i.href.includes("?") ? <a href={i.href}>{i.label}</a> : <Link href={i.href}>{i.label}</Link>}</li>)}</ul>
              )}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
