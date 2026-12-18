/* Data only — no JSX. Types: lib/types.ts */
import type { Img, JourneyEntry } from "@/lib/types";

export const journey: JourneyEntry[] = [
  { year: "2025", title: "Exotica One32 Launched", body: "Exotica One32 was launched in Sector 132, Noida, in 2025. With RERA registration and a two-phase development plan, the project marked a significant milestone for Exotica in the commercial real estate sector." },
  { year: "2023", title: "Dreamville Completion", body: "The final phase of Exotica Dreamville in Greater Noida (West) is handed over. Fifteen towers, delivered across four phases, stand as a testament to quality and timely delivery" },
  { year: "2022", title: "Laying New Foundations", body: "Land acquisition and groundwork begin for Exotica One32 in Sector 132, Noida, paving the way for future-ready developments." },
  { year: "2018", title: "Dreamville Expands", body: "Exotica Dreamville’s final construction phases are completed:", list: ["DV Phase 3: 2 towers in September 2017", "DV Phase 4: 2 towers in April 2018"] },
  { year: "2017", title: "Dreamville Grows", body: "Exotica Dreamville continues to rise:", list: ["DV Phase 2: 4 towers delivered in January 2017"] },
  { year: "2016", title: "Dreamville’s First Towers", body: "Exotica Dreamville launches its first phase:", list: ["DV Phase 1: 7 towers delivered in 2016"] },
  { year: "2014", title: "Fresco Possessions Begin", body: "Exotica Fresco in Noida sees its first residents:", list: ["Phase one possession in September 2014", "Phase two possession in December 2014"] },
  { year: "2010", title: "New Projects Take Shape", list: ["Exotica Elegance in Indirapuram: Possession begins.", "Exotica Eastern Court in Crossings Republic: Possession begins.", "Exotica Fresco launches in Noida, setting new standards for phased delivery."] },
  { year: "2009", title: "Eastern Court Launches", body: "Exotica Eastern Court debuts in Crossings Republic, expanding the Exotica footprint." },
  { year: "2008", title: "Elegance Emerges", body: "Exotica Elegance launches in Indirapuram, with possession following swiftly." },
  { year: "2008", title: "East Square Delivered", body: "Exotica East Square, launched in December 2005, begins successful possession in Indirapuram." },
  { year: "2005", title: "The Journey Begins", body: "Exotica’s story starts with the launch of Exotica East Square in Indirapuram, setting the foundation for years of excellence to come" },
];

/** About block photos: [0] tall arch, [1] small, [2] wide */
export const aboutImages: [Img, Img, Img] = [
  { src: "/images/Driven-banner.webp", pos: "65% 50%", alt: "Exotica Housing leadership and vision for quality real estate development" },
  { src: "/images/about-banner.webp", pos: "50% 50%", alt: "Luxury terrace lounge overlooking the city skyline at sunset" },
  { src: "/images/about1hover.webp", alt: "Exotica Housing residential development and community spaces" },
];
