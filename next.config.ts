import type { NextConfig } from "next";

/** Old URL -> new URL. All 301 (permanent), matching the URL audit sheet. */
const legacy: [string, string][] = [
  ["/index.php", "/"],
  ["/index", "/"],
  ["/about.php", "/about"],
  ["/awards.php", "/awards"],
  ["/career.php", "/career"],
  ["/contact-us.php", "/contact-us"],
  ["/csr.php", "/csr"],
  ["/disclaimer.php", "/disclaimer"],
  ["/sitemap.php", "/sitemap"],
  ["/media.php", "/media"],
  ["/residential.php", "/residential"],
  ["/dreamville.php", "/dreamville"],
  ["/fresco.php", "/fresco"],
  ["/exotica-elegance.php", "/exotica-elegance"],
  ["/exotica-eastern-court.php", "/exotica-eastern-court"],
  ["/exotica-east-square.php", "/exotica-east-square"],
  ["/events-gallery.php", "/events-gallery"],
  ["/job-detail.php", "/job-detail"],
  ["/thankyou.php", "/thankyou"],
  ["/exotica-one32.php", "/exotica-one32/"],
  ["/exotica-one32/index.php", "/exotica-one32/"],
  ["/exotica-one32/index", "/exotica-one32/"],
  // broken links found in the audit
  ["/exotica-dreamville.php", "/dreamville"],
  ["/exotica-dreamville", "/dreamville"],
  ["/exotica-one32/disclaimer.php", "/disclaimer"],
  ["/exotica-one32/disclaimer", "/disclaimer"],
  ["/exotica-one32/sitemap.php", "/sitemap"],
  ["/exotica-one32/sitemap", "/sitemap"],
  ["/exotica-one32/contact-us.php", "/contact-us"],
  ["/exotica-one32/career.php", "/career"],
  ["/exotica-one32/csr.php", "/csr"],
  ["/www.exoticahousing.in", "/"],
  ["/exotica-one32/www.exoticahousing.in", "/"],
];

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // allow quality={90} on big photos (default only allows 75)
  images: { qualities: [75, 90] },
  partialPrefetching: true,
  // Trailing slashes are handled in proxy.ts so /exotica-one32/ keeps its slash (as on the live site)
  skipTrailingSlashRedirect: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
  },
  async rewrites() {
    return {
      beforeFiles: [
        // keep the live query-string URLs; serve them from static pages
        {
          source: "/job-detail",
          has: [{ type: "query", key: "job", value: "(?<job>[a-z0-9-]+)" }],
          destination: "/job-detail/:job",
        },
        {
          source: "/events-gallery",
          has: [{ type: "query", key: "event_category_id", value: "(?<id>\\d+)" }],
          destination: "/events-gallery/:id",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
