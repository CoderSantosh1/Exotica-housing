import Image from "next/image";
import { splitNode } from "@/components/motion/split";
import Gallery from "@/components/ui/Gallery";
import { EnquireButton } from "@/components/ui/EnquireButton";
import { Download } from "@/components/ui/Icons";
import { Hl, Pill, Section, SectionHead } from "@/components/ui";
import HeroSlider from "./HeroSlider";
import Intro from "./Intro";
import FeatureCards from "./FeatureCards";
import Checklist from "./Checklist";
import CtaBand from "./CtaBand";
import TestimonialCards from "./TestimonialCards";
import Map from "./Map";
import PropertyCards from "./PropertyCards";
import ContactSection from "./ContactSection";
import { Label } from "@/components/ui";
import { projects, TESTIMONIAL_TEXT, UNIT_NOTE } from "@/lib/data/projects";
import { residential } from "@/lib/data/site";

/** One template for all residential project pages (data in lib/projects.ts). */
export default function ProjectPage({ slug }: { slug: string }) {
  const p = projects[slug];
  const [first, ...rest] = p.name.split(" ");
  const words = p.headline.trim().split(" ");
  const last = words.pop();
  const others = residential.filter((r) => r.slug !== slug);

  return (
    <>
      <HeroSlider
        label={`Residential • ${p.facts.status}`}
        slides={p.banners.map((b) => ({
          desktop: b.d,
          mobile: b.d, // mobile banners are only 400×600, the HD one crops better
          alt: b.alt,
          title: splitNode(
            <h1 className="hero__title">
              <span className="hero__line hero__line--1">{first}</span>
              <span className="hero__line hero__line--2"><Hl>{rest.join(" ")}</Hl></span>
            </h1>,
            "chars"
          ),
          cta: <EnquireButton>Enquire Now</EnquireButton>,
          meta: <span className="hero__rera">{p.facts.location}</span>,
        }))}
      />

      <Section tone="white" id="overview">
        <Intro label="Overview" title={<>{words.join(" ")} <Hl>{last}</Hl></>}>
          <p className="lead">{p.about}</p>
        </Intro>
        <div className="mt-l">
          <FeatureCards
            cols={3}
            items={[
              { icon: "/images/service/01.png", title: "Location", text: p.facts.location },
              { icon: "/images/icon1.svg", title: "Typologies", text: p.facts.typologies },
              { icon: "/images/regis.svg", title: "Status", text: p.facts.status },
            ]}
          />
        </div>
      </Section>

      <Section tone="light" id="highlights">
        <div className="msplit">
          <div data-anim="fade">
            <Label>{p.locationBlock ? "Location" : "Highlights"}</Label>
            {p.locationBlock ? (
              <>
                <h2 className="h-title" data-anim="words" data-split="1">{splitNode(<>In the right place. <br /><Hl>Among the right circles.</Hl></>, "anim")}</h2>
                <p className="prose mt-s">{p.locationBlock.text}</p>
              </>
            ) : (
              <h2 className="h-title" data-anim="words" data-split="1">{splitNode(<>Key <Hl>highlights</Hl></>, "anim")}</h2>
            )}
            {p.brochure && (
              <div className="row-actions mt-m">
                <a href={p.brochure} className="btn btn--gold" target="_blank" rel="noopener noreferrer">
                  <span>Download Brochure</span>
                  <Download className="btn__icon" />
                </a>
              </div>
            )}
          </div>
          <div className="card-box" data-anim="fade">
            <Checklist items={[`Location: ${p.facts.location}`, `Typologies: ${p.facts.typologies}`, `Status: ${p.facts.status}`, ...p.highlights]} />
          </div>
        </div>
      </Section>

      {p.units && (
        <Section tone="white" id="unit-plans">
          <SectionHead center label="Floor Plans" title="Unit Plans" />
          <Gallery contain cols={4} items={p.units.map((u, i) => ({ src: u.src, alt: `${p.name} apartment gallery image ${i + 1}`, title: u.type, sub: u.area }))} />
          <p className="note">{UNIT_NOTE}</p>
        </Section>
      )}

      {p.layout && (
        <Section tone="light" id="layout">
          <SectionHead center label="Master Plan" title="Layout Plan" aside={<Pill href={p.layout.full} variant="outline" external>View full plan</Pill>} />
          <a href={p.layout.full} target="_blank" rel="noopener noreferrer" className="plan" data-anim="fade">
            <Image src={p.layout.img} alt={p.layout.alt} width={1600} height={1000} sizes="(max-width: 1300px) 100vw, 1240px" style={{ width: "100%", height: "auto" }} />
          </a>
          {p.layout.legend && (
            <div className="legend">
              {p.layout.legend.map((l) => <div key={l.label}><i style={{ background: l.color }} />{l.label}</div>)}
            </div>
          )}
        </Section>
      )}

      {p.video && (
        <Section tone="white" id="video">
          <SectionHead center label="Watch" title="Project Video" />
          <div className="vtile vtile--lg" data-anim="fade">
            <iframe src={p.video} title={`${p.name} video`} loading="lazy" allowFullScreen />
          </div>
        </Section>
      )}

      {p.testimonial && (
        <TestimonialCards
          label="Resident Stories"
          title={p.testimonial.title}
          text={TESTIMONIAL_TEXT}
          bg={p.banners[0].d}
          items={[{ name: p.testimonial.name.split(",")[0].trim(), role: p.testimonial.name.split(",").slice(1).join(",").trim() || p.name, thumb: p.testimonial.thumb, href: p.testimonial.href, embed: p.testimonial.embed }]}
        />
      )}

      {p.brochure && (
        <Section tone="white">
          <CtaBand title={<>Download the brochure to explore your <Hl>future home.</Hl></>}>
            <a href={p.brochure} className="btn btn--gold" target="_blank" rel="noopener noreferrer">
              <span>Download Brochure</span>
              <Download className="btn__icon" />
            </a>
          </CtaBand>
        </Section>
      )}

      <Section tone="light" id="location">
        <SectionHead center label="Location" title="Find Us on the Map" />
        <Map src={p.map} title={`${p.name} location map`} />
      </Section>

      <Section tone="white">
        <SectionHead center label="Explore more" title="Other Projects" />
        <PropertyCards items={others} />
      </Section>

      <ContactSection idPrefix={`p-${slug}`} />
    </>
  );
}
