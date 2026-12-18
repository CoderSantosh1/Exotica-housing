/* Data only — no JSX. Types: lib/types.ts */
import type { Clipping, Coverage } from "@/lib/types";

/** Online coverage. Logos: /images/news/<logo>.jpg */
export const coverage: Coverage[] = [
  { url: "https://www.tribuneindia.com/news/business/exotica-one-32-noidas-premium-it-commercial-project-set-to-redefine-sector-132/", logo: "the_tribune", title: "Tribune India", publisher: "The Tribune" },
  { url: "https://www.business-standard.com/content/specials/top-luxury-its-ites-projects-in-noida-exotica-one32-leads-the-pack-125120900716_1.html", logo: "business-standard", title: "Business Standard", publisher: "Business Standard" },
  { url: "https://theprint.in/ani-press-releases/exotica-one-32-noidas-premium-it-commercial-project-set-to-redefine-sector-132/2800085/", logo: "theprint", title: "The Print", publisher: "ThePrint" },
  { url: "https://www.hindustantimes.com/genesis/exotica-one32-commercial-project-in-noida-integrates-ai-enabled-technology-101766038682875.html", logo: "hindustantimes", title: "Hindustantimes", publisher: "Hindustan Times" },
  { url: "https://news.abplive.com/brand-wire/exotica-one32-the-future-of-high-end-luxury-office-spaces-in-noida-1823386", logo: "abplive", title: "Abplive", publisher: "ABP Live news" },
  { url: "https://www.aninews.in/news/business/exotica-one-32-noidas-premium-it-amp-commercial-project-set-to-redefine-sector-13220251206174615/", logo: "ani", title: "Ani News", publisher: "ANI news" },
  { url: "https://www.instagram.com/p/DUrm7i4jTl-/?igsh=MWZkYnQyMmxjZmNvYw%3D%3D", logo: "instagram", title: "Instagram", publisher: "Instagram" },
  { url: "https://dwello.in/news/noidas-next-big-project-exotica-housing-plans-500-crore-commercial-development", logo: "dwello", title: "Dwello", publisher: "Dwello" },
  { url: "https://urbanacres.in/exotica-housing-expands-with-noida-commercial-project/", logo: "urbanacres", title: "Urbanacres", publisher: "Urban Acres" },
  { url: "https://x.com/EconomicTimes/status/2022964149970497971", logo: "twitter", title: "Twitter", publisher: "Twitter" },
  { url: "https://www.msn.com/en-in/money/topstories/ncr-s-exotica-housing-plans-500-crore-commercial-development-in-noida/ar-AA1WcObH?ocid=finance-verthp-feeds", logo: "msn", title: "MSN", publisher: "MSN" },
];

/** Newspaper clippings in /uploads/news */
export const clippings: Clipping[] = [
  { thumb: "the-times-of-india-october-11-2025.webp", full: "the-times-of-india-october-11-2025.jpeg" },
  { thumb: "1.webp", full: "l1.webp" }, { thumb: "4.webp", full: "l4.webp" }, { thumb: "5.webp", full: "l5.webp" }, { thumb: "2.webp", full: "l2.webp" }, { thumb: "3.webp", full: "l3.webp" }, { thumb: "6.webp", full: "l6.webp" }, { thumb: "7.webp", full: "l7.webp" },
];

/** YouTube video ids */
export const videos: string[] = ["Kjx1jm6m3SA", "XKPNvUv8Gt0", "oNOiWyadBnw", "bnnec8V5ET4", "UNQfaW4Y8T4", "BpZGYw-q-uo"];
