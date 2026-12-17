import Gallery from "@/components/ui/Gallery";
import { Hl, Section, SectionHead } from "@/components/ui";
import { ContactSection, FeatureCards, FocusCards, Intro, MediaSplit, PageBanner } from "@/components/sections";
import { csrAlbums, csrAreas, csrObjectives } from "@/lib/content";

export const metadata = {
  title: "Learn about Exotica Housings CSR initiatives and community-focused efforts to support social development and create a positive impact beyond real estate.",
  alternates: { canonical: "/csr" },
};

export default function Csr() {
  return (
    <>
      <PageBanner desktop="/images/web-csr-banner.webp" mobile="/images/mob-csr-banner.webp" alt="Exotica Housing CSR initiatives banner" title={<>Corporate Social <Hl>Responsibility</Hl></>} crumb={[{ label: "CSR" }]} />
      <Section tone="white">
        <Intro label="CSR" title={<>Building with purpose. <br /><Hl>Giving back with heart.</Hl></>}>
          <p className="lead">At Exotica, we believe that true progress is not just measured in square feet, but in the smiles we inspire, the communities we uplift, and the lives we touch. Our commitment to Corporate Social Responsibility is deeply woven into our culture, where care, trust, and conscious contribution shape everything we do.</p>
        </Intro>
      </Section>
      <Section tone="light">
        <MediaSplit label="Philosophy" title={<>Our CSR <Hl>philosophy</Hl></>} image="/images/csr-philosophy-banner.webp" mobileImage="/images/mob-csr-philosophy-banner.webp" alt="Exotica Housing CSR philosophy banner">
          <p className="prose">Fostering a culture of empathy, accountability, and continuous learning, Exotica’s CSR policy reflects our belief in creating shared value, uplifting the underserved, and making a meaningful change across society.</p>
        </MediaSplit>
        <FeatureCards overlap cols={3} items={csrObjectives.map((o, i) => ({ icon: o.icon, title: `Objective 0${i + 1}`, text: o.text }))} />
      </Section>
      <Section tone="white">
        <SectionHead center label="Impact" title="Key Areas of Impact" />
        <FocusCards items={csrAreas.map((a) => ({ img: a.img, alt: a.alt, title: a.t, text: a.d }))} />
      </Section>
      <Section tone="light">
        <SectionHead center label="Partnerships" title="Implementation & Partnerships" text="Exotica collaborates with a diverse set of partners, including government bodies, NGOS, academic institutions, and registered societies to bring expertise, reach, and credibility to every initiative." />
        <div className="gallery gallery--3">
          {csrAlbums.map((al) => (
            <Gallery key={al.title} cover={{ src: al.cover, alt: al.alt, title: al.title }} items={al.photos.map((p, i) => ({ src: p, alt: `${al.title} photo ${i + 1}`, title: al.title }))} />
          ))}
        </div>
      </Section>
      <ContactSection idPrefix="csr" />
    </>
  );
}
