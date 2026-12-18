import { splitNode } from "@/components/motion/split";
import { EnquireButton } from "@/components/ui/EnquireButton";
import { Check } from "@/components/ui/Icons";
import { Hl, Label, Pill, Section, SectionHead } from "@/components/ui";
import { Checklist, ContactSection, CtaBand, FaqList, FeatureCards, MediaSplit, PageBanner } from "@/components/sections";
import { one32Advantages, one32Buyers, one32Faqs, one32Features } from "@/lib/content";
import { RERA_ONE32 } from "@/lib/site";

export const metadata = {
  title: { absolute: "Exotica one32 | Premium Office Spaces" },
  description: "Discover options to buy office spaces in Exotica one32, Noida. Premium locations designed for modern businesses. Contact us for more details.",
  alternates: { canonical: "/exotica-one32/" },
};

export default function One32() {
  return (
    <>
      <PageBanner
        desktop="/images/Banner-one32-23.webp"
        alt="Exotica one32 office building, Sector 132 Noida"
        title={<>Buy Office in <Hl>Exotica one32</Hl> Noida</>}
        crumb={[{ label: "Commercial" }]}
        aside={<span className="rera-chip rera-chip--light"><Check /> RERA No. {RERA_ONE32}</span>}
      />

      <Section tone="white">
        <MediaSplit
          label="Commercial • IT/ITES"
          title={<>Invest in Excellence: Your Luxury Office in <Hl>Exotica one32</Hl>, Noida</>}
          image="/images/service/buy-exo-office.jpg"
          alt="Modern, light-filled office interior designed for productive work"
          variant="arch"
          ratio="4 / 4.4"
        >
          <p className="lead">
            Position your business at the pinnacle of prestige and performance by choosing to <strong>buy an office in Exotica one32 Noida</strong>. Nestled strategically on the bustling Noida Expressway, Exotica one32 is not merely a commercial complex; it is an architectural masterpiece and a visionary business ecosystem, designed for enterprises that demand nothing less than exceptional.
          </p>
          <p>Exotica one32 represents the zenith of modern commercial design, seamlessly blending cutting-edge technology with opulent aesthetics. Every office space within this landmark development is crafted to inspire productivity, foster collaboration, and reflect the esteemed image of your brand. From panoramic glass facades inviting abundant natural light to intelligent space planning for optimal efficiency, these offices redefine the corporate environment.</p>
          <p>Securing an office in Exotica one32 means more than just a physical address; it&apos;s an investment in a future-ready workspace within Noida&apos;s thriving Central Business District. Benefit from excellent connectivity, a vibrant commercial ecosystem, and a modern business environment, all backed by Exotica Group&apos;s two decades of trust and delivery excellence. Elevate your business address, elevate your success.</p>
        </MediaSplit>
      </Section>

      <Section tone="light">
        <SectionHead center label="Why Exotica one32" title={<>Unmatched Advantages of Owning an Office in <Hl>Exotica one32</Hl> Noida</>} />
        <FeatureCards cols={3} items={one32Advantages.map((a) => ({ icon: a.icon, title: a.t, text: a.d }))} />
      </Section>

      <Section tone="white">
        <MediaSplit reverse ratio="4 / 4.4" label="Who should buy" title={<>Who Should Buy an Office in <Hl>Exotica one32</Hl> Noida?</>} image="/images/service/buy-exo-office01.jpg" alt="Listing">
          <Checklist items={one32Buyers.map(([b, t]) => `${b.replace(/:$/, "")}: ${t}`)} />
          <p className="prose mt-s">Exotica one32 offers a tailored solution for those who envision their business at the forefront of innovation and success.</p>
        </MediaSplit>
      </Section>

      <Section tone="light">
        <SectionHead center label="Features" title={<>Luxury &amp; Smart Features of Exotica one32 <Hl>Office Spaces</Hl></>} />
        <FeatureCards cols={3} items={one32Features.map(([icon, t]) => ({ icon, title: t }))} />
      </Section>

      <Section tone="white">
        <CtaBand title={<>Ready to Secure Your Elite Business Address in <Hl>Exotica one32?</Hl></>}>
          <Pill href="/contact-us" variant="white">Contact Us</Pill>
          <EnquireButton>Enquire Now</EnquireButton>
        </CtaBand>
      </Section>

      <Section tone="light">
        <div className="faq-layout">
          <div className="sticky-lg" data-anim="fade">
            <Label>FAQ</Label>
            <h2 className="h-title" data-anim="words" data-split="1">{splitNode(<>Frequently Asked Questions about Buying an Office in <Hl>Exotica one32</Hl> Noida</>, "anim")}</h2>
          </div>
          <FaqList items={one32Faqs} />
        </div>
      </Section>

      <ContactSection idPrefix="one32" />
    </>
  );
}
