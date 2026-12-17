import { Hl, Section, SectionHead } from "@/components/ui";
import { ContactSection, FocusCards, JobList, PageBanner } from "@/components/sections";
import { culture } from "@/lib/content";

export const metadata = {
  title: "Exotica Housing Careers | Job Opportunities in Noida",
  description: "Explore career opportunities at Exotica Housing in Noida. Discover open positions, join our team and grow in a collaborative work environment.",
  alternates: { canonical: "/career" },
};

export default function Career() {
  return (
    <>
      <PageBanner desktop="/images/career-banner1.webp" mobile="/images/mob-careers-banner.webp" alt="Career opportunities at Exotica Housing" title={<>Careers at <Hl>Exotica</Hl></>} crumb={[{ label: "Career" }]} />
      <Section tone="light">
        <SectionHead center label="Life at Exotica" title="Grow With Us" />
        <FocusCards items={culture.map((c) => ({ img: c.img, alt: c.alt, title: c.title, text: c.text }))} />
      </Section>
      <Section tone="white" id="openings">
        <SectionHead center label="Join the team" title="Open Positions" />
        <JobList />
      </Section>
      <ContactSection idPrefix="car" />
    </>
  );
}
