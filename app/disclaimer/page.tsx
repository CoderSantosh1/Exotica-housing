import Link from "next/link";
import { Section } from "@/components/ui";
import { PageBanner } from "@/components/sections";
import { disclaimerIntro, disclaimerParas } from "@/lib/data/disclaimer";

export const metadata = {
  title: "Read the official Exotica Housing website disclaimer covering website information, project details, terms of use, limitations, and user responsibilities.",
  alternates: { canonical: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <>
      <PageBanner desktop="/images/about-banner.webp" alt="Exotica Housing" title="Disclaimer" crumb={[{ label: "Disclaimer" }]} />
      <Section tone="white">
        <div className="legal card-box">
          <p>Thank you for visiting <Link href="/">www.exoticahousing.in</Link>. {disclaimerIntro}</p>
          {disclaimerParas.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </Section>
    </>
  );
}
