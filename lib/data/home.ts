/* Data only — no JSX. Types: lib/types.ts */
import type { Bank, FeatureItem, FocusPanel, HeroSlideData, HeroVideo, Img, NewsItem, Stat, Testimonial } from "@/lib/types";
import { events } from "./site";

/** Hero titles rotate over the video: "<line1>" / "It's our <accent>" */
export const heroSlides: HeroSlideData[] = [
  { desktop: "/images/banner1.webp", mobile: "/images/bn-m1.webp", alt: "Exotica Housing residential towers", line1: "Marvellous.", accent: "identity" },
  { desktop: "/images/banner2.webp", mobile: "/images/bn-m2.webp", alt: "Exotica Housing residential towers", line1: "Grandeur.", accent: "legacy" },
  { desktop: "/images/banner3.webp", mobile: "/images/bn-m3.webp", alt: "Exotica Housing residential towers", line1: "Exclusivity.", accent: "signature" },
];

export const heroVideo: HeroVideo = {
  src: "/video/Commercial.mp4",
  mobileSrc: "/video/Commercial-m.mp4",
  poster: "/images/hero-video-poster.webp",
  mobilePoster: "/images/hero-video-poster-m.webp",
};

export const marqueeWords = ["Marvellous", "Grandeur", "Exclusivity", "Creating Space for Life", "Since 2005"];

export const stats: Stat[] = [
  { icon: "/images/icon4.svg", value: "20+", label: "Years of Excellence", text: "A heritage built on trust, innovation, and a vision for better living." },
  { icon: "/images/icon1.svg", value: "05", label: "Landmark & Many Other Projects Delivered", text: "Each one is a testament to our promise of quality and finesse." },
  { icon: "/images/icon2.svg", value: "4000+", label: "Happy Families", text: "filled with laughter, love, and legacy." },
  { icon: "/images/icon3.svg", value: "08", label: "Million Sq Feet Delivered", text: "Every unit is a new chapter in someone’s life story." },
];

/** "Our Main Focus" panels */
export const focus: FocusPanel[] = [
  {
    href: "/residential",
    img: "/images/dreamville/Exotica-Dreamville-hd.webp",
    pos: "50% 50%",
    alt: "Exotica Dreamville residential towers",
    tag: "Homes & Living",
    title: "Residential Projects",
    text: "Step into a space where every corner holds a memory, every moment echoes with laughter, and every dream finally feels at home.",
  },
  {
    href: "/exotica-one32/",
    img: "/images/Banner-one32-23.webp",
    alt: "Exotica One32 commercial project, Sector 132 Noida",
    tag: "Business Spaces",
    title: "Commercial & IT/ITES",
    text: "A new chapter in commercial excellence is unfolding as Exotica’s iconic commercial destination is on the horizon.",
  },
  {
    href: "/csr",
    img: "/images/web-csr-banner.webp",
    pos: "72% 50%",
    alt: "Community welfare activity organised by Exotica Housing",
    tag: "Community",
    title: "Corporate Social Responsibility",
    text: "True progress is not just measured in square feet, but in the smiles we inspire, the communities we uplift, and the lives we touch.",
  },
];

/** Exotica One32 highlight tiles on the home page */
export const one32Highlights: FeatureItem[] = [
  { icon: "/images/service/01.png", title: "Prime CBD Location", text: "On the Noida Expressway in Sector 132, next to major MNCs and thriving residential hubs." },
  { icon: "/images/service/02.png", title: "Future-Ready Design", text: "Smart building management, high-speed elevators (11+ lifts) and flexible floor plates." },
  { icon: "/images/service/03.png", title: "Investment Potential", text: "Strong appreciation and rental yields in Noida’s rapidly growing commercial corridor." },
  { icon: "/images/service/06.png", title: "Green Building", text: "Designed for sustainability and targeting LEED Platinum certification." },
];

/** About block photos: [0] tall arch, [1] small (unused once the heading photo is off), [2] wide */
export const homeAboutImages: [Img, Img, Img] = [
  { src: "/images/about-banner.webp", pos: "50% 50%", alt: "Luxury terrace lounge overlooking the city skyline at sunset" },
  { src: "/images/Driven-banner.webp", pos: "30% 50%", alt: "City skyline at night" },
  { src: "/images/dreamville/banner-hd.webp", alt: "Exotica Dreamville apartments with green open spaces" },
];

export const testimonials: Testimonial[] = [
  {
    name: "Vikas Kumar",
    role: "T10 1802, Exotica Dreamville",
    thumb: "/images/dreamville/test1.png",
    href: "https://www.youtube.com/embed/BnaXHyDwH9E",
    embed: "https://www.youtube.com/embed/BnaXHyDwH9E",
    project: "/dreamville",
  },
  {
    name: "Vijay Risbud",
    role: "K 004, Exotica Fresco",
    thumb: "/images/thumb.webp",
    href: "https://www.youtube.com/watch?v=6LFdifUjxmU&t=2s",
    embed: "https://www.youtube.com/embed/6LFdifUjxmU?start=2",
    project: "/fresco",
  },
];

export const banks: Bank[] = [
  { src: "/images/bank-of-baroda.png", alt: "bob" },
  { src: "/images/idfc.png", alt: "idfc" },
  { src: "/images/axisbank.png", alt: "axisbank" },
  { src: "/images/hdfc.png", alt: "hdfc" },
  { src: "/images/icici.png", alt: "icici" },
  { src: "/images/punjab-national.png", alt: "punjab national" },
  { src: "/images/SBI.svg", alt: "sbi" },
];

/** "Latest News & Events": one press story + every event album */
export const homeNews: NewsItem[] = [
  {
    href: "/media",
    img: "/uploads/news/the-times-of-india-october-11-2025.webp",
    alt: "Exotica Housing in The Times of India",
    tag: "In the News",
    date: "11 Oct 2025",
    title: "Exotica Housing in The Times of India",
    text: "Read the latest press coverage of Exotica One32 and our projects across leading publications.",
    by: "Exotica Media",
  },
  ...events.map((e) => ({
    href: `/events-gallery?event_category_id=${e.id}`,
    img: e.cover,
    alt: `Exotica Housing event photo, ${e.title}`,
    tag: "Events",
    date: e.date,
    title: e.title,
    text: `Moments from ${e.title} celebrated with our residents and team. View the full photo gallery.`,
    by: "Exotica Housing",
  })),
];
