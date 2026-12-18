"use client";

import { useState } from "react";
import Gallery from "@/components/ui/Gallery";
import { SectionHead } from "@/components/ui";
import NewsCards from "./NewsCards";
import { clippings, coverage, videos } from "@/lib/data/media";
import { events } from "@/lib/data/site";

const TABS = ["News", "Events", "Videos"] as const;

/** Media page: News / Events / Videos tabs. All tabs stay in the HTML (hidden) so links are crawlable. */
export default function MediaTabs() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("News");
  return (
    <section className="section section--light">
      <div className="container">
        <div className="tabs-wrap">
          <div className="tabs" role="tablist">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={`tab ${tab === t ? "tab--active" : ""}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
        </div>

        <div hidden={tab !== "News"}>
          <SectionHead center label="Press" title="Media Coverage" />
          <NewsCards
            items={coverage.map(({ url: href, logo, title, publisher: alt }) => ({
              href,
              img: `/images/news/${logo}.jpg`,
              alt: `${alt} media coverage related to Exotica Housing`,
              tag: "In the News",
              title,
              text: `Read the ${alt} coverage of Exotica Housing and Exotica One32.`,
              external: true,
              contain: true,
              cta: "Read Article",
            }))}
          />
          <div className="mt-xl">
            <SectionHead center label="Print" title="Media Gallery" />
            <Gallery contain cols={4} ratio="4 / 3" items={clippings.map(({ thumb, full }, i) => ({ src: `/uploads/news/${thumb}`, full: `/uploads/news/${full}`, alt: `Exotica Housing news clipping ${i + 1}` }))} />
          </div>
        </div>

        <div hidden={tab !== "Events"}>
          <SectionHead center label="Events" title="Moments We Shared" />
          <NewsCards
            cols={2}
            items={events.map((e) => ({
              href: `/events-gallery?event_category_id=${e.id}`,
              img: e.cover,
              alt: `Exotica Housing event photo, ${e.title}`,
              tag: "Events",
              date: e.date,
              title: e.title,
              text: `Moments from ${e.title} celebrated with our residents and team. View the full photo gallery.`,
              by: "Exotica Housing",
              cta: "View Gallery",
            }))}
          />
        </div>

        <div hidden={tab !== "Videos"}>
          <SectionHead center label="Watch" title="Our Videos" />
          <div className="vgrid">
            {videos.map((v) => (
              <div className="vtile" key={v}>
                <iframe src={`https://www.youtube.com/embed/${v}`} title="Exotica Housing video" loading="lazy" allowFullScreen />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
