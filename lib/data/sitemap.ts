/* Data only — no JSX. Types: lib/types.ts */
import type { SitemapGroup } from "@/lib/types";
import { events, residential } from "./site";
import { jobs } from "./jobs";

/** Groups on the /sitemap page. Lists are built from the same data the site uses. */
export const sitemapGroups: SitemapGroup[] = [
  { title: "Home", href: "/", items: [] },
  { title: "About Us", href: "/about", items: [{ label: "Awards", href: "/awards" }] },
  { title: "Residential", href: "/residential", items: residential.map((r) => ({ label: r.name, href: r.href })) },
  { title: "Commercial", href: "/exotica-one32/", items: [{ label: "Exotica One32", href: "/exotica-one32/" }] },
  { title: "CSR", href: "/csr", items: [] },
  { title: "Media", href: "/media", items: events.map((e) => ({ label: e.title, href: `/events-gallery?event_category_id=${e.id}` })).reverse() },
  { title: "Career", href: "/career", items: jobs.map((j) => ({ label: j.title, href: `/job-detail?job=${j.slug}` })) },
  { title: "Contact Us", href: "/contact-us", items: [] },
  { title: "Disclaimer", href: "/disclaimer", items: [] },
  { title: "Sitemap", href: "/sitemap", items: [] },
];
