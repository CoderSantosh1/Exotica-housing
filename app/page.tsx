import { splitNode } from "@/components/motion/split";
import { EnquireButton } from "@/components/ui/EnquireButton";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { Hl, Pill, Section, SectionHead } from "@/components/ui";
import {
  AboutCollage,
  AwardCards,
  BankMarquee,
  ContactSection,
  FocusPanels,
  One32Showcase,
  HeroSlider,
  IconList,
  NewsCards,
  ProjectIndex,
  TestimonialCards,
  type HeroSlide,
} from "@/components/sections";
import { awards } from "@/lib/data/awards";
import { focus, heroSlides, heroVideo, homeAboutImages, homeNews, marqueeWords, one32Highlights, stats, testimonials } from "@/lib/data/home";
import { residential, RERA_ONE32 } from "@/lib/data/site";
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


const slides: HeroSlide[] = heroSlides.map((s) => ({ desktop: s.desktop, mobile: s.mobile, alt: s.alt, title: heroTitle(s.line1, s.accent), cta: enquire }));

export default function Home() {
  return (
    <>
      <HeroSlider
        slides={slides}
        label="Creating Space for Life"
        video={heroVideo}
      />
      <TextMarquee words={marqueeWords} />

      <Section tone="white" className="about2">
        <AboutCollage
          as="h1"
          title={<>Welcome to the <br />world of <Hl>Exotica.</Hl></>}
          images={homeAboutImages}
        >
          <p className="prose">
            With over two decades of excellence, Exotica has redefined luxury living across Delhi/NCR. From the very first blueprint to the final brick, our commitment has been unwavering to create homes that don’t just shelter, but inspire. Each of our creations is a symphony of architecture, comfort, and craftsmanship, designed to delight, and built to endure.
          </p>
          <IconList items={stats} />
          <Pill href="/about">Get to know the Exotica</Pill>
        </AboutCollage>
      </Section>

      <Section tone="light">
        <SectionHead
          label="What We Do"
          title={<>Our Main <Hl>Focus</Hl></>}
          aside={<p className="focus-intro">From landmark homes to future-ready business spaces and the communities around them, this is where Exotica puts its heart.</p>}
        />
        <FocusPanels items={focus} />
      </Section>

      <One32Showcase
        label="Commercial & IT/ITES"
        title={<>Exotica One32, <br /><Hl>Sector 132 Noida</Hl></>}
        text="A new chapter in commercial excellence is unfolding as Exotica’s iconic commercial destination is on the horizon. Strategically located and designed for the future, this is where aspirations will find their stage."
        actions={
          <>
            <Pill href="/exotica-one32/">Book your space</Pill>
            <span className="rera-chip rera-chip--light"><Check /> RERA No. {RERA_ONE32}</span>
          </>
        }
        image="/images/Banner-one32-23.webp"
        alt="Exotica One32 premium office spaces, Noida Expressway"
        highlights={one32Highlights}
      />

      <Section tone="light">
        <SectionHead
          label="Our Properties"
          title={<>Explore Our Residential <Hl>Projects</Hl></>}
          aside={
            <div className="pindex-aside">
              {/* <p>At Exotica, we believe that luxury lies in the details. No matter what your destination is, your journey begins here.</p> */}
              <Link href="/residential" className="text-link">View all projects <ArrowRight /></Link>
            </div>
          }
        />
        <ProjectIndex items={residential} />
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
        <SectionHead center label="Media" title={<>Latest News <Hl>&amp; Events</Hl></>} text="Together, we create more than spaces. We create stories." />
        <NewsCards items={homeNews} />
        <div className="center mt-l" data-anim="fade"><Pill href="/media" variant="outline">View All Media</Pill></div>
      </Section>

      <BankMarquee />
      <ContactSection idPrefix="home" />
    </>
  );
}
