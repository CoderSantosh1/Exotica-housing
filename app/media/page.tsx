import { Hl } from "@/components/ui";
import { MediaTabs, PageBanner } from "@/components/sections";

export const metadata = {
  title: "Exotica Housing Media | News, Events & Updates",
  description: "Explore Exotica Housing's media gallery for company news, events, activities and updates on its real estate projects and corporate initiatives.",
  alternates: { canonical: "/media" },
};

export default function Media() {
  return (
    <>
      <PageBanner desktop="/images/event-banner.webp" mobile="/images/event-banner.webp" alt="Exotica Housing event at a modern venue" title={<>News, Events &amp; <Hl>Media</Hl></>} crumb={[{ label: "Media" }]} />
      <MediaTabs />
    </>
  );
}
