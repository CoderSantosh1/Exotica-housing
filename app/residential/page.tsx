import { Hl, Section, SectionHead } from "@/components/ui";
import { BankMarquee, ContactSection, PageBanner, PropertyCards, TestimonialCards } from "@/components/sections";
import { testimonials } from "@/lib/data/home";
import { residential } from "@/lib/data/site";

export const metadata = {
  title: "Residential Projects in Noida & NCR | Exotica Housing",
  description: "Explore Exotica Housing residential projects in Noida and NCR, including Dreamville, Fresco, Elegance, Eastern Court and East Square.",
  alternates: { canonical: "/residential" },
};

export default function Residential() {
  return (
    <>
      <PageBanner video="/video/homevideo.mp4" desktop="/images/fresco/fresco-hd.webp" alt="Exotica Housing residential projects" title={<>Where Everyday Living Meets the <Hl>Extraordinary</Hl></>} crumb={[{ label: "Residential" }]} />
      <Section tone="light">
        <div className="residential-projects">
          <SectionHead center label="Delivered Projects" title="Here, memories find their address." text="Step into a space where every corner holds a memory, every moment echoes with laughter, and every dream finally feels at home." />
          <PropertyCards items={residential} layout="grid" />
        </div>
      </Section>
      <TestimonialCards items={testimonials} />
      <BankMarquee />
      <ContactSection idPrefix="res" />
    </>
  );
}
