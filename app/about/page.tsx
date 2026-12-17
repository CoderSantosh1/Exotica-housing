import { Hl, Pill, Section, SectionHead } from "@/components/ui";
import { AboutCollage, AwardCards, BankMarquee, ContactSection, FeatureCards, IconList, MediaSplit, PageBanner, Timeline } from "@/components/sections";
import { awards, journey, stats } from "@/lib/content";

export const metadata = {
  title: "About Exotica Housing | Real Estate Developer in Delhi NCR",
  description:
    "Discover Exotica Housing, a trusted real estate developer in Delhi NCR, known for quality construction, thoughtfully designed homes and lasting value.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageBanner
        desktop="/images/about-banner.webp"
        mobile="/images/mob-about%20us-banner.webp"
        alt="About Exotica Housing and its real estate developments"
        title={<>Where Design Meets <Hl>Innovation</Hl></>}
        crumb={[{ label: "About Us" }]}
      />

      <Section tone="white" className="about2">
        <AboutCollage
          title={<>A vision. A commitment. <br />A legacy in the <Hl>making.</Hl></>}
          images={[
            { src: "/images/Driven-banner.webp", pos: "65% 50%", alt: "Exotica Housing leadership and vision for quality real estate development" },
            { src: "/images/about-banner.webp", pos: "50% 50%", alt: "Luxury terrace lounge overlooking the city skyline at sunset" },
            { src: "/images/about1hover.webp", alt: "Exotica Housing residential development and community spaces" },
          ]}
        >
          <p className="prose">
            At Exotica, we believe a home is not just a structure; it’s a canvas where dreams take shape, families grow, and legacies are built. With each project, we’ve etched our commitment into the skyline of Delhi/NCR, becoming a name synonymous with trust, quality, and refined living.
          </p>
          <IconList items={stats.map((s) => ({ icon: s.icon, strong: s.num, text: s.label }))} />
        </AboutCollage>
      </Section>

      <Section tone="light">
        <MediaSplit variant="arch" ratio="4 / 4.4" label="Our Purpose" title={<>Driven by purpose. <br /><Hl>Defined by passion.</Hl></>} image="/images/Driven-banner.webp" alt="Exotica Housing leadership and vision for quality real estate development">
          <p className="prose">
            From humble beginnings to iconic landmarks, our journey has been guided by a singular belief, that excellence is not an act, but a habit. Every home we craft is a reflection of this philosophy, blending timeless design with modern sensibilities.
          </p>
        </MediaSplit>
        <div className="mt-xl">
          <MediaSplit reverse label="Our Vision" title={<>Vision with a <Hl>heartbeat.</Hl></>} image="/images/about1hover.webp" alt="Exotica Housing residential development and community spaces">
            <p className="prose">
              We envision a future where every Exotica project becomes a living testament to what’s possible when passion meets purpose. As we explore new horizons in construction and design, our mission remains constant: to offer homes that enrich lives and elevate lifestyles.
            </p>
          </MediaSplit>
        </div>
      </Section>

      <Section tone="white">
        <SectionHead center label="Since 2005" title="Exotica's Life Journey" text="A living space is never just walls and windows; it’s where dreams are nurtured, milestones celebrated, and legacies take root. Driven by design, trust, and purpose, our journey has been about creating spaces that reflect how people aspire to live and work in today’s world." />
        <Timeline items={journey} />
      </Section>

      <Section tone="light">
        <SectionHead center label="By the numbers" title="Two decades of trust" />
        <FeatureCards items={stats.map((s) => ({ icon: s.icon, title: `${s.num} ${s.label}`, text: s.text }))} />
      </Section>

      <Section tone="white">
        <SectionHead center label="Recognition" title="Recognition & Awards" text="Every award we've earned is a reminder of the trust our customers place in us. These recognitions celebrate the quality we build with, the timelines we honour, and the experiences we strive to create in every project." />
        <AwardCards items={awards.slice(0, 4)} />
        <div className="center mt-l">
          <Pill href="/awards" variant="outline">Explore our awards</Pill>
        </div>
      </Section>

      <BankMarquee />
      <ContactSection idPrefix="about" />
    </>
  );
}
