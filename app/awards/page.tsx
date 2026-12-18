import { Hl, Section, SectionHead } from "@/components/ui";
import { AwardCards, ContactSection, PageBanner } from "@/components/sections";
import { awards } from "@/lib/data/awards";

export const metadata = {
  title: "Explore Exotica Housings awards and recognitions celebrating its commitment to quality construction, thoughtful design, and residential development across Delhi-NCR.",
  alternates: { canonical: "/awards" },
};

export default function Awards() {
  return (
    <>
      <PageBanner desktop="/images/award_banner.webp" mobile="/images/award_banner_mob.webp" alt="Awards and recognitions won by Exotica Housing" title={<>Recognition &amp; <Hl>Awards</Hl></>} crumb={[{ label: "About Us", href: "/about" }, { label: "Awards" }]} />
      <Section tone="light">
        <SectionHead center label="Our Awards" title="Celebrating Excellence" text="Every award we've earned is a reminder of the trust our customers place in us. These recognitions celebrate the quality we build with, the timelines we honour, and the experiences we strive to create in every project." />
        <AwardCards items={awards} link="image" />
      </Section>
      <ContactSection idPrefix="aw" />
    </>
  );
}
