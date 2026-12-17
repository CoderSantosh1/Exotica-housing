import type { ReactNode } from "react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { Label } from "@/components/ui";
import { contact } from "@/lib/site";
import { Mail, Phone } from "@/components/ui/Icons";

/** Navy enquiry block used at the end of pages. */
export default function ContactSection({
  title = (
    <>
      We will answer all <br />your <span className="accent">questions</span>
    </>
  ),
  text = "Share your details and our team will get in touch with you shortly.",
  id = "enquire",
  idPrefix = "cs",
}: {
  title?: ReactNode;
  text?: string;
  id?: string;
  idPrefix?: string;
}) {
  return (
    <section className="section section--dark" id={id}>
      <div className="container split2">
        <div className="reveal">
          <Label light>Contact Us</Label>
          <h2 className="h-title">{title}</h2>
          <p className="prose mt-s">{text}</p>
          <ul className="contact-mini">
            <li><span><Phone /></span><a href={`tel:${contact.phones[0]}`}>{contact.phones.join(" / ")}</a></li>
            <li><span><Mail /></span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
        </div>
        <div className="reveal">
          <EnquiryForm dark compact idPrefix={idPrefix} />
        </div>
      </div>
    </section>
  );
}
