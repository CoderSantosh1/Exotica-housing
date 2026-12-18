import { splitNode } from "@/components/motion/split";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { Hl, Label, Section, SectionHead } from "@/components/ui";
import { Map, OfficeCards, PageBanner } from "@/components/sections";
import { CONTACT_MAP } from "@/lib/data/contact";

export const metadata = {
  title: "Contact Exotica Housing | Noida Office & Sales Enquiries",
  description: "Contact Exotica Housing for residential project and property enquiries. Find our Noida office address, phone numbers and email contacts.",
  alternates: { canonical: "/contact-us" },
};

export default function Contact() {
  return (
    <>
      <PageBanner desktop="/images/contact.webp" mobile="/images/contact-mobile.webp" alt="Contact Exotica Housing for property enquiries and assistance" title={<>Contact <Hl>Us</Hl></>} crumb={[{ label: "Contact Us" }]} />
      <Section tone="light">
        <SectionHead center label="Get in touch" title="Our Offices" />
        <OfficeCards />
      </Section>
      <Section tone="white">
        <div className="split2">
          <div data-anim="fade">
            <Label>Enquiry</Label>
            <h2 className="h-title" data-anim="words" data-split="1">{splitNode(<>Leave Us a <Hl>Message</Hl></>, "anim")}</h2>
            <p className="prose mt-s">Fill in your details and our team will get back to you shortly.</p>
            <div className="mt-l"><Map src={CONTACT_MAP} title="Exotica Housing office location" /></div>
          </div>
          <div className="form-card" data-anim="fade"><EnquiryForm compact idPrefix="cu" /></div>
        </div>
      </Section>
    </>
  );
}
