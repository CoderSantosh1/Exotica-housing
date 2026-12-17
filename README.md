# Exotica Housing – exoticahousing.in (Next.js)

New design of the live site with the same content, URLs and links.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## URLs and redirects
- All live URLs are kept: `/about`, `/residential`, `/exotica-one32/` (with slash), `/job-detail?job=…`, `/events-gallery?event_category_id=…`, etc.
- Old `.php` URLs 301 to the clean URLs (one hop) – see `next.config.ts` (`legacy` list).
- Broken links from the URL audit are fixed with 301s: `/exotica-dreamville(.php)` → `/dreamville`, `/exotica-one32/disclaimer` → `/disclaimer`, `/exotica-one32/sitemap` → `/sitemap`, `/www.exoticahousing.in` → `/`, `/index(.php)` → `/`.
- Trailing slashes are handled in `proxy.ts` (`/exotica-one32` → `/exotica-one32/`, every other `/path/` → `/path`).
- `public/sitemap.xml` lists every page (incl. sitemap, events gallery, job pages). `public/robots.txt` matches the live file.

## Forms
Forms post to `/api/enquiry` and `/api/career`. Set `LEAD_FORWARD_URL` / `CAREER_FORWARD_URL` (see `env.example`) to send leads to your CRM or mail script; without them leads are only logged on the server.

## Folder structure
```
app/                     pages (each page = a list of sections)
components/
  layout/                Header, Footer, Popups (disclaimer + enquiry), FloatingActions, RevealObserver
  ui/                    small building blocks: Label, Hl, Pill/Btn, Section, SectionHead (index.tsx), Icons, Carousel, Gallery, ...
  forms/                 EnquiryForm, CareerForm
  sections/              page sections used on every page – import from "@/components/sections"
                         HeroSlider, PageBanner, Intro, MediaSplit, AboutCollage, FocusCards, FeatureCards,
                         PropertyCards, AwardCards, TestimonialCards, NewsCards, BankMarquee, ContactSection,
                         CtaBand, Timeline, FaqList, Checklist, OfficeCards, JobList, Map, MediaTabs, ProjectPage
lib/                     ALL content in one place
  content.ts             text, lists and images for every page
  site.ts                nav, contact details, project list, events
  projects.ts            residential project pages
  jobs.ts                job openings
  disclaimer.ts          disclaimer text
app/globals.css          the one stylesheet; colours/fonts at the top (:root)
```

## Content
- Shared data: `lib/site.ts` (nav, contact, projects list, events), `lib/projects.ts` (project pages), `lib/jobs.ts` (jobs), `lib/disclaimer.ts`.
- Images, videos and PDFs are in `public/` at the same paths as the live site.
