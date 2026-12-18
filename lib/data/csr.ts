/* Data only — no JSX. Types: lib/types.ts */
import type { Album, FeatureItem, ImageCard } from "@/lib/types";

export const csrObjectives: FeatureItem[] = [
  { icon: "/images/iconpr1.png", title: "Objective 01", text: "To create a measurable, lasting impact on the socio-economic well-being of local communities." },
  { icon: "/images/iconpr2.png", title: "Objective 02", text: "To foster inclusive, community-led growth through partnerships, education, and empowerment." },
  { icon: "/images/iconpr3.png", title: "Objective 03", text: "To build relationships rooted in trust, transparency, and mutual respect." },
];

export const csrAreas: ImageCard[] = [
  { img: "/images/slide1.webp", alt: "Community welfare activity organised by Exotica Housing", title: "Education", text: "Supporting educational institutions, learning initiatives, and nurturing talent among underprivileged youth to enable brighter futures." },
  { img: "/images/slide2.webp", alt: "Community support and social welfare initiative by Exotica Housing", title: "Healthcare", text: "Providing vaccinations and health education to the children of construction workers, with a focus on maternal and child wellness." },
  { img: "/images/slide3.webp", alt: "Community development initiative by Exotica Housing", title: "Environment", text: "Reducing our environmental footprint by embracing green practices, conserving resources, and encouraging eco-conscious living." },
  { img: "/images/empowering-women.webp", alt: "Women empowerment initiative by Exotica Housing", title: "Empowering Women", text: "Skilling and uplifting women with livelihood opportunities, empowering them to support their families and shape their futures." },
  { img: "/images/children’s-development.webp", alt: "Initiative supporting children's development by Exotica Housing", title: "Children's Day", text: "Creating safe, nurturing spaces such as crèches for the children of our construction labourers, ensuring care while parents work." },
];

export const csrAlbums: Album[] = [
  { title: "Children’s Day Celebrations", cover: "/images/childrensdaycelebration.webp", alt: "Children's Day celebration organised by Exotica Housing", photos: ["/images/csr/childrensdaycelebration.webp", ...[1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((n) => `/images/csr/children-day/${n}.webp`)] },
  { title: "Blanket Distribution to Workers", cover: "/images/blanket-dist.webp", alt: "Blanket distribution drive by Exotica Housing for community support", photos: ["/images/csr/blanket-dist.webp", ...[1, 2, 3, 4, 6, 7, 8, 9].map((n) => `/images/csr/blanket-distribution/${n}.webp`)] },
  { title: "Christmas Celebrations 2018", cover: "/images/christmas.webp", alt: "Christmas celebration organised as part of Exotica Housing's CSR activities", photos: ["/images/csr/christmas.webp", ...[2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/images/csr/chirstmas/${n}.webp`)] },
];
