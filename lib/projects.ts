export type Project = {
  slug: string;
  name: string;
  title: string;
  description?: string;
  banners: { d: string; m: string; alt: string }[];
  headline: string;
  about: string;
  locationBlock?: { title: string; text: string };
  facts: { location: string; typologies: string; status: string };
  highlights: string[];
  units?: { src: string; type: string; area: string }[];
  layout?: { img: string; full: string; alt: string; legend?: { color: string; label: string }[] };
  testimonial?: { href: string; embed: string; thumb: string; name: string; title: string };
  brochure?: string;
  video?: string;
  map: string;
};

const NOTE = "*All specifications, design, layout, conditions are only indicative & some of these can be changed at the discretion of Builder/Architect, these are purely conceptual & constitute no legal offerings.";
export const UNIT_NOTE = NOTE;

const TESTI_TEXT = "Discover real stories from real residents. Watch our happy homeowners share their experiences of living the Dreamville life - from seamless connectivity and peaceful surroundings to the joy of community living and modern amenities.";
export const TESTIMONIAL_TEXT = TESTI_TEXT;

export const projects: Record<string, Project> = {
  dreamville: {
    slug: "dreamville",
    name: "EXOTICA DREAMVILLE",
    title: "Exotica Dreamville | Ready to move flats in Noida Extension",
    description: "Exotica Dreamville by Exotica Housing is located at Sector 16C, Noida Extension spreading in an area of 10 acres with Ready to move flats in Noida Extension.",
    banners: [
      { d: "/images/dreamville/banner-hd.webp", m: "/images/dreamville/mobile-banner.webp", alt: "Exotica Dreamville project overview and residential amenities" },
      { d: "/images/dreamville/Dreamville-Elevation.webp", m: "/images/dreamville/Dreamville-Elevation-mob.webp", alt: "Elevation view of Exotica Dreamville apartment towers, Noida Extension" },
      { d: "/images/dreamville/Exotica-Dreamville-hd.webp", m: "/images/dreamville/Exotica-Dreamville-mob.webp", alt: "Exotica Dreamville residential apartments, Noida Extension" },
    ],
    headline: "Where everyday living feels like a getaway",
    about: "Spread across 10 acres in Noida Extension, Exotica Dreamville blends luxurious living with seamless connectivity. These delivered homes are designed to elevate your everyday life with world-class amenities, open-air planning, and unbeatable access to Noida, Ghaziabad, and major highways. Here, every detail is crafted to bring peace, style, and convenience into your life.",
    facts: { location: "Sector 16C, Noida Extension", typologies: "2 BHK, 2 BHK + Study, 3 BHK, 3 BHK + Study", status: "Delivered" },
    highlights: [
      "3-side open apartments for ample light & ventilation",
      "Amenities: Swimming pool, amphitheatre, jogging track, clubhouse, shopping area",
      "Excellent connectivity to major roads, hospitals & schools",
    ],
    units: [
      { src: "/images/dreamville/1-1.jpg", type: "TYPE A 2BHK + 2 Toi", area: "Area - 920 Sq. Ft." },
      { src: "/images/dreamville/2-2.jpg", type: "TYPE B 2BHK + 2 Toi + Store", area: "Area - 1033 Sq. Ft." },
      { src: "/images/dreamville/3-3.jpg", type: "TYPE C 2BHK + 2 Toi + Study", area: "Area - 1235 Sq. Ft." },
      { src: "/images/dreamville/4-4.jpg", type: "TYPE D 3BHK + 2 Toi", area: "Area - 1340 Sq. Ft." },
      { src: "/images/dreamville/5-5.jpg", type: "TYPE D1 3BHK + 2 Toi", area: "Area - 1340 Sq. Ft." },
      { src: "/images/dreamville/6-6.jpg", type: "TYPE D2 3BHK + 2 Toi", area: "Area - 1340 Sq. Ft." },
      { src: "/images/dreamville/7-7.jpg", type: "TYPE E 3BHK + 3 Toi + Study", area: "Area - 1705 Sq. Ft." },
      { src: "/images/dreamville/8-8.jpg", type: "TYPE E1 3BHK + 3 Toi + Study", area: "Area - 1705 Sq. Ft." },
    ],
    layout: {
      img: "/images/dreamville/masterplan.webp",
      full: "/images/dreamville/site-layout.jpg",
      alt: "Master plan layout of Exotica Dreamville residential township, Noida Extension",
      legend: [
        { color: "#BCA8B4", label: "UNIT A 2BHK/2T Sale Area 920 SQ. FT." },
        { color: "#D3BE7D", label: "UNIT B 2BHK/ 2T/Store Sale Area 1035 SQ.FT." },
        { color: "#BCA8B4", label: "UNIT C 2BHK/ 2T/Study Sale Area 1235 SQ.FT." },
        { color: "#D2CE60", label: "UNIT D/D1/D2 3BHK/2T Sale Area 1340 SQ.FT." },
        { color: "#DCBD3E", label: "UNIT E/E1 3BHK/3T/Study Sale Area 1705 SQ.FT." },
      ],
    },
    testimonial: { href: "https://www.youtube.com/embed/BnaXHyDwH9E", embed: "https://www.youtube.com/embed/BnaXHyDwH9E", thumb: "/images/dreamville/test1.png", name: "Vikas Kumar , T10 1802 Exotica Dreamville", title: "Testimonial" },
    brochure: "/pdf/brochure.pdf",
    map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3502.4910906429795!2d77.4189508!3d28.6150402!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x67ff4f6300d6835e!2sExotica+Dreamville!5e0!3m2!1sen!2sin!4v1532076996264",
  },
  fresco: {
    slug: "fresco",
    name: "EXOTICA FRESCO",
    title: "Exotica Fresco | Ready to move flats in Noida Sector 137 Expressway",
    description: "Fresco is our flagship project in Noida Expressway which is adjoining biodiversity park with ample greenery in the premises.Fresco offer Ready to move flats in Noida Expressway.",
    banners: [
      { d: "/images/fresco/fresco-hd.webp", m: "/images/fresco/fresco-MOB.webp", alt: "Exotica Fresco apartments in Sector 137, Noida" },
      { d: "/images/fresco/fresco1-hd.webp", m: "/images/fresco/fresco1-MOB.webp", alt: "Exotica Fresco residential towers, Sector 137, Noida" },
      { d: "/images/fresco/Fresco-night-view.webp", m: "/images/fresco/Fresco-night-view-MOB.webp", alt: "Night view of Exotica Fresco apartment towers, Sector 137, Noida" },
    ],
    headline: "Nature meets sophistication on the Noida Expressway",
    about: "Nestled beside the Biodiversity Park with over 80% open spaces, Exotica Fresco offers a green escape without stepping away from the city. Located minutes from Delhi and Central Noida, it blends nature with urban indulgence through state-of-the-art recreational facilities, smart design, and connectivity to the metro corridor.",
    locationBlock: { title: "In the right place. Among the right circles.", text: "Exotica fresco boasts a prime location in Sector 137, Noida Expressway, offering unmatched connectivity and easy access to Noida, Ghaziabad, and key parts of the city and beyond." },
    facts: { location: "Sector 137, Noida Expressway", typologies: "2 BHK, 2 BHK + Study, 3 BHK, 3 BHK + Study, 4 BHK + Study", status: "Delivered" },
    highlights: [
      "80% open space & green views",
      "Amenities: Gym, basketball court, card room, swimming pool, skating rink, amphitheatre, badminton court",
      "Close to the biodiversity park and Greater Noida metro station",
    ],
    units: [
      { src: "/images/fresco/category-1.webp", type: "CATEGORY-1 2 BHK + 2 Toi", area: "Area - 1110 Sq. Ft." },
      { src: "/images/fresco/category-2.webp", type: "CATEGORY-2 2 BHK + 2 Toi + Study", area: "Area - 1250 Sq. Ft." },
      { src: "/images/fresco/category-3.webp", type: "CATEGORY-3 2 BHK + 2 Toi", area: "Area - 1560 Sq. Ft." },
      { src: "/images/fresco/category-4.webp", type: "CATEGORY-4 3 BHK + 3 Toi", area: "Area - 1690 Sq. Ft." },
      { src: "/images/fresco/category-5.webp", type: "CATEGORY-5 3 BHK + 4 Toi + Study", area: "Area - 1835 Sq. Ft." },
      { src: "/images/fresco/category-6.webp", type: "CATEGORY-6 4 BHK + 4 Toi", area: "Area - 2275 Sq. Ft." },
    ],
    layout: { img: "/images/fresco/fresco-siteplan-new.jpg", full: "/images/fresco/fresco-siteplan-new.jpg", alt: "Site plan of Exotica Fresco residential project, Sector 137, Noida" },
    testimonial: { href: "https://www.youtube.com/watch?v=6LFdifUjxmU&t=2s", embed: "https://www.youtube.com/embed/6LFdifUjxmU?start=2", thumb: "/images/thumb.webp", name: "Vijay Risbud Fresco K 004", title: "Testimonials" },
    brochure: "/pdf/Exotica-Fresco-Brochure.pdf",
    video: "https://www.youtube.com/embed/bnnec8V5ET4?si=creArp_-ZAAKr2Ju",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2515.2870109249325!2d77.40346237549646!3d28.51322817573006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce94df91420b7%3A0xaf9345aa2fb6243e!2sExotica%20Fresco!5e1!3m2!1sen!2sin!4v1746524938612!5m2!1sen!2sin",
  },
  "exotica-elegance": {
    slug: "exotica-elegance",
    name: "EXOTICA ELEGANCE",
    title: "Discover Exotica Elegance, a residential project by Exotica Housing. Explore its features, project details, and location to find out more about the community.",
    banners: [{ d: "/images/exotica-elegance/banner-hd.webp", m: "/images/exotica-elegance/mobile-banner.webp", alt: "Exotica Elegance residential project" }],
    headline: "Where grace and grandeur reside",
    about: "Exotica Elegance lives up to its name, a timeless blend of aesthetics, functionality, and refined living. Situated in Indirapuram’s sought-after Ahinsa Khand 2, these 2, 3, and 4 BHK residences are designed for those who seek the finer things in life, from premium fittings to a sense of elevated calm.",
    facts: { location: "Ahinsa Khand 2, Indirapuram, Ghaziabad", typologies: "2 BHK, 3 BHK & 4 BHK", status: "Delivered" },
    highlights: ["World-class amenities and top-line specifications", "Meticulously planned and elegantly executed"],
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2512.16903846213!2d77.3800739737531!3d28.643693483576925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf00119cd57c5%3A0x5a23a9313444ee06!2sExotica%20Elegance!5e1!3m2!1sen!2sin!4v1746530486409!5m2!1sen!2sin",
  },
  "exotica-eastern-court": {
    slug: "exotica-eastern-court",
    name: "EXOTICA EASTERN COURT",
    title: "Explore Exotica Eastern Court by Exotica Housing and learn more about this residential community, its project details, features, and location.",
    banners: [{ d: "/images/exotica-eastern-court/banner-hd.webp", m: "/images/exotica-eastern-court/mobile-banner.webp", alt: "Exotica Eastern Court residential project" }],
    headline: "Luxury living for the discerning few",
    about: "Built for those who expect more from life, Exotica Eastern Court at Crossings Republik is a limited-edition offering of luxurious, well-ventilated apartments in a vibrant neighbourhood. Its excellent location on NH-24 combines with spacious layouts and contemporary design to offer unmatched comfort and style.",
    facts: { location: "Crossings Republik, Ghaziabad (NH-24)", typologies: "2 BHK, 3 BHK & 4 BHK", status: "Delivered" },
    highlights: ["Lavish interiors, ample natural light, and lifestyle amenities", "Strategically located for excellent connectivity"],
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8451.500937901332!2d77.42948284974158!3d28.62376031463198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef4f04006b95%3A0x69b71d0f9006c1ce!2sExotica%20Eastern%20Court!5e1!3m2!1sen!2sin!4v1746530121292!5m2!1sen!2sin",
  },
  "exotica-east-square": {
    slug: "exotica-east-square",
    name: "EXOTICA EAST SQUARE",
    title: "Discover Exotica East Square, a residential project by Exotica Housing. Explore project details, features, and location information to learn more about the community.",
    banners: [{ d: "/images/exotica-east-square/banner-hd.webp", m: "/images/exotica-east-square/banner-hd.webp", alt: "Exotica East Square residential project by Exotica Housing" }],
    headline: "A premium address in the heart of Ghaziabad",
    about: "Crafted for those who value space and serenity, East Square in Ahinsa Khand 2 offers spacious 3 and 4 BHK homes with premium specifications. Surrounded by established infrastructure and lifestyle conveniences, this address is where refined living meets everyday comfort.",
    facts: { location: "Ahinsa Khand 2, Ghaziabad", typologies: "3 BHK & 4 BHK Apartments", status: "Delivered" },
    highlights: ["Thoughtfully designed layouts for spacious living", "Equipped with all essential modern amenities"],
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1776.4252352342614!2d77.37959820895954!3d28.640535682127535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf000477011d9%3A0xc5f3be3d092df07c!2sExotica%20East%20Square!5e1!3m2!1sen!2sin!4v1746526508108!5m2!1sen!2sin",
  },
};

export function projectMetadata(slug: string) {
  const p = projects[slug];
  return { title: p.title, description: p.description, alternates: { canonical: `/${slug}` } };
}
