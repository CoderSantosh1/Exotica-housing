import Link from "next/link";
import { Section } from "@/components/ui";
import { PageBanner } from "@/components/sections";
import { sitemapGroups as groups } from "@/lib/data/sitemap";

export const metadata = {
  title: "Browse the Exotica Housing sitemap to find important website pages, residential projects, company information, and other resources with ease.",
  alternates: { canonical: "/sitemap" },
};

export default function SitemapPage() {
  return (
    <>
      <PageBanner desktop="/images/about-banner.webp" alt="Exotica Housing" title="Sitemap" crumb={[{ label: "Sitemap" }]} />
      <Section tone="light">
        <div className="sitemap-grid">
          {groups.map((g) => (
            <div key={g.title} data-anim="fade">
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
