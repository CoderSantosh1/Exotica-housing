import { notFound } from "next/navigation";
import Gallery from "@/components/ui/Gallery";
import PageBanner from "@/components/sections/PageBanner";
import { Hl, Pill, Section, SectionHead } from "@/components/ui";
import { events } from "@/lib/data/site";

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/events-gallery/[id]">) {
  const { id } = await params;
  const e = events.find((x) => x.id === id);
  return {
    title: e ? `${e.title} | Exotica Housing Events` : "Top builder in Sector 63 Noida - Exotica Housing",
    description: "We are top builder in sector 63 Noida that have provided top projects. Exotica housing is the best real estate & infrastructure company across the India.",
    alternates: { canonical: `/events-gallery?event_category_id=${id}` },
  };
}

export default async function EventsGallery({ params }: PageProps<"/events-gallery/[id]">) {
  const { id } = await params;
  const e = events.find((x) => x.id === id);
  if (!e) notFound();
  return (
    <>
      <PageBanner desktop="/images/media_banner.webp" mobile="/images/media_banner_mob.webp" alt="Exotica Housing media and events gallery banner" title={<Hl>{e.title}</Hl>} crumb={[{ label: "Media", href: "/media" }, { label: e.title }]} />
      <Section tone="light">
        <SectionHead center label={e.date} title="Event Gallery" aside={<Pill href="/media" variant="outline">Back to Media</Pill>} />
        <Gallery items={e.photos.map((n) => ({ src: `/uploads/events/${n}.webp`, alt: `Exotica Housing event photo ${n}, celebration with residents and team, Noida` }))} />
      </Section>
    </>
  );
}
