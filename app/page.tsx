import { splitNode } from "@/components/motion/split";
import { EnquireButton } from "@/components/ui/EnquireButton";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { Hl, Pill, Section, SectionHead } from "@/components/ui";
import {
  AboutCollage,
  AwardCards,
  BankMarquee,
  ContactSection,
  FeatureCards,
  FocusPanels,
  HeroSlider,
  IconList,
  MediaSplit,
  NewsCards,
  PropertyCards,
  TestimonialCards,
  type HeroSlide,
} from "@/components/sections";
import { awards, focus, one32Highlights, stats, testimonials } from "@/lib/content";
import { events, residential, RERA_ONE32 } from "@/lib/site";
import Link from "next/link";
import TextMarquee from "@/components/motion/TextMarquee";

export const metadata = {
  title: "Top builder in Sector 63 Noida - Exotica Housing",
  description:
    "We are top builder in sector 63 Noida that have provided top projects. Exotica housing is the best real estate & infrastructure company across the India.",
  keywords: ["Top Builders in Sector 63 Noida", "Top Projects in Sector 63 Noida"],
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "Top builder in Sector 63 Noida - Exotica Housing" },
};

// Hero titles are split into letters here, on the server, so the letter animation
// never causes a hydration mismatch.
function heroTitle(a: string, b: string) {
  return splitNode(
    <p className="hero__title">
      <span className="hero__line hero__line--1">{a}</span>
      <span className="hero__line hero__line--2">
        It&apos;s our <Hl>{b}</Hl>
      </span>
    </p>,
    "chars"
  );
}

const enquire = <EnquireButton>Enquire Now</EnquireButton>;


const slides: HeroSlide[] = [
  { desktop: "/images/banner1.webp", mobile: "/images/bn-m1.webp", alt: "Banner Image", title: heroTitle("Marvellous.", "identity"), cta: enquire },
  { desktop: "/images/banner2.webp", mobile: "/images/bn-m2.webp", alt: "Banner Image", title: heroTitle("Grandeur.", "legacy"), cta: enquire },
  { desktop: "/images/banner3.webp", mobile: "/images/bn-m3.webp", alt: "Banner Image", title: heroTitle("Exclusivity.", "signature"), cta: enquire },
];

export default function Home() {
  return (
    <>
      <HeroSlider
        slides={slides}
        label="Creating Space for Life"
        video={{
          src: "/video/Commercial.mp4",
          mobileSrc: "/video/Commercial-m.mp4",
          poster: "/images/hero-video-poster.webp",
          mobilePoster: "/images/hero-video-poster-m.webp",
        }}
      />
      <TextMarquee words={["Marvellous", "Grandeur", "Exclusivity", "Creating Space for Life", "Since 2005"]} />

      <Section tone="white" className="about2">
        <AboutCollage
          as="h1"
          title={<>Welcome to the <br />world of <Hl>Exotica.</Hl></>}
          images={[
            { src: "/images/fresco/fresco.webp", pos: "36% 50%", alt: "Exotica Fresco residential towers and entrance by Exotica Housing" },
            { src: "/images/about-banner.webp", alt: "Luxury living room and balcony view in an Exotica home" },
            { src: "/images/dreamville/banner.webp", alt: "Exotica Dreamville apartments with green open spaces" },
          ]}
        >
          <p className="prose">
            With over two decades of excellence, Exotica has redefined luxury living across Delhi/NCR. From the very first blueprint to the final brick, our commitment has been unwavering to create homes that don’t just shelter, but inspire. Each of our creations is a symphony of architecture, comfort, and craftsmanship, designed to delight, and built to endure.
          </p>
          <IconList items={stats.map((s) => ({ icon: s.icon, strong: s.num, text: s.label }))} />
          <Pill href="/about">Get to know the Exotica</Pill>
        </AboutCollage>
      </Section>

      <Section tone="light">
        <SectionHead
          label="What We Do"
          title={<>Our Main <Hl>Focus</Hl></>}
          aside={<p className="focus-intro">From landmark homes to future-ready business spaces and the communities around them, this is where Exotica puts its heart.</p>}
        />
        <FocusPanels
          items={focus.map((f, i) => ({
            href: f.href,
            img: f.img,
            pos: f.pos,
            alt: f.alt,
            tag: ["Homes & Living", "Business Spaces", "Community"][i],
            title: `${f.pre} ${f.title}`,
            text: f.text,
          }))}
        />
      </Section>

      <Section tone="white">
        <MediaSplit
          label="Commercial & IT/ITES"
          title={<>Exotica One32, <br /><Hl>Sector 132 Noida</Hl></>}
          image="/images/Banner-one32-23.webp"
          alt="Exotica One32 premium office spaces, Noida Expressway"
          variant="arch"
          ratio="4 / 4.6"
          caption="Exotica One32 — Sector 132, Noida Expressway"
        >
          <p className="prose">
            A new chapter in commercial excellence is unfolding as Exotica’s iconic commercial destination is on the horizon. Strategically located and designed for the future, this is where aspirations will find their stage.
          </p>
          <div className="row-actions mt-m">
            <Pill href="/exotica-one32/">Book your space</Pill>
            <span className="rera-chip"><Check /> RERA No. {RERA_ONE32}</span>
          </div>
        </MediaSplit>
        <div className="mt-xl" />
        <FeatureCards items={one32Highlights.map((c) => ({ icon: c.icon, title: c.t, text: c.d }))} />
      </Section>

      <Section tone="light">
        <SectionHead center label="Our Properties" title="Explore Our Residential Projects" text="At Exotica, we believe that luxury lies in the details. No matter what your destination is, your journey begins here." />
        <PropertyCards items={residential} />
      </Section>

      <Section tone="white">
        <SectionHead
          center
          label="Recognition"
          title="Awards & Recognition"
          text="Every award we've earned is a reminder of the trust our customers place in us."
          aside={<Link href="/awards" className="text-link">View All Awards <ArrowRight /></Link>}
        />
        <AwardCards items={awards.slice(0, 4)} />
      </Section>

      <TestimonialCards items={testimonials} />

      <Section tone="white">
        <SectionHead center label="Media" title="Latest News & Events" text="Together, we create more than spaces. We create stories." aside={<Pill href="/media" variant="outline">View All Media</Pill>} />
        <NewsCards
          items={[
            { href: "/media", img: "/uploads/news/the-times-of-india-october-11-2025.webp", alt: "Exotica Housing in The Times of India", tag: "In the News", date: "11 Oct 2025", title: "Exotica Housing in The Times of India", text: "Read the latest press coverage of Exotica One32 and our projects across leading publications.", by: "Exotica Media" },
            ...events.map((e) => ({
              href: `/events-gallery?event_category_id=${e.id}`,
              img: e.cover,
              alt: `Exotica Housing event photo, ${e.title}`,
              tag: "Events",
              date: e.date,
              title: e.title,
              text: `Moments from ${e.title} celebrated with our residents and team. View the full photo gallery.`,
              by: "Exotica Housing",
            })),
          ]}
        />
      </Section>

      <BankMarquee />
      <ContactSection idPrefix="home" />
    </>
  );
}
