/* Data only — no JSX. Types: lib/types.ts */
import type { AppLinks, ContactInfo, EventAlbum, NavLink, ResidentialCard, Social } from "@/lib/types";

export const SITE_URL = "https://exoticahousing.in";

export const RERA_ONE32 = "UPRERAPRJ731857/04/2025";

/** Header menu (Home is added by the header itself) */
export const mainNav: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Residential", href: "/residential" },
  { label: "Commercial", href: "/exotica-one32/" },
  { label: "CSR", href: "/csr" },
  { label: "Media", href: "/media" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact-us" },
];

/** Footer "Quick Links" */
export const footerNav: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Residential", href: "/residential" },
  { label: "Commercial", href: "/exotica-one32/" },
  { label: "CSR", href: "/csr" },
  { label: "Media", href: "/media" },
  { label: "Career", href: "/career" },
];

/** Footer "Company" */
export const companyNav: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Awards", href: "/awards" },
  { label: "Media", href: "/media" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact-us" },
];

export const contact: ContactInfo = {
  office: ["H-63, Sector 63, Noida,", "Uttar Pradesh 201301"],
  phones: ["8010137137", "8010016016"],
  email: "info@exoticahousing.in",
};

export const socials: Social[] = [
  { name: "Facebook", href: "https://www.facebook.com/exoticahousing/", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/exoticahousing?igsh=MTJwcGJsbmVzODl4ag==", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/user/ExoticaHousing/videos", icon: "youtube" },
  { name: "X", href: "https://x.com/exoticahousing", icon: "x" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/exotica-housing/", icon: "linkedin" },
];

export const apps: AppLinks = {
  apple: "https://apps.apple.com/in/app/exotica-group/id6746064442",
  google: "https://play.google.com/store/apps/details?id=com.exoticaapp",
};

/** Residential projects (cards, project list, footer, sitemap) */
export const residential: ResidentialCard[] = [
  {
    slug: "dreamville",
    name: "Exotica Dreamville",
    href: "/dreamville",
    homeImage: "/images/dreamville/banner-hd.webp",
    imagePos: "50% 50%",
    homeAlt: "Exotica Dreamville residential project in Ghaziabad",
    listImage: "/images/dreamville/banner-hd.webp",
    listAlt: "Exotica Housing residential project",
    location: "Sector 16C, Noida Extension",
    typologies: "2 BHK, 2 BHK + Study, 3 BHK, 3 BHK + Study",
  },
  {
    slug: "fresco",
    name: "Exotica Fresco",
    href: "/fresco",
    homeImage: "/images/fresco/fresco1-hd.webp",
    imagePos: "45% 50%",
    homeAlt: "Exotica Fresco residential apartments",
    listImage: "/images/fresco/fresco1-hd.webp",
    listAlt: "Exotica Fresco residential project, Sector 137, Noida",
    location: "Sector 137, Noida Expressway",
    typologies: "2 BHK to 4 BHK + Study",
  },
  {
    slug: "exotica-elegance",
    name: "Exotica Elegance",
    href: "/exotica-elegance",
    homeImage: "/images/exotica-elegance/banner-hd.webp",
    imagePos: "68% 50%",
    homeAlt: "Exotica Elegance residential project",
    listImage: "/images/exotica-elegance/banner-hd.webp",
    listAlt: "Exotica Elegance residential project by Exotica Housing",
    location: "Ahinsa Khand 2, Indirapuram, Ghaziabad",
    typologies: "2 BHK, 3 BHK & 4 BHK",
  },
  {
    slug: "exotica-eastern-court",
    name: "Exotica Eastern Court",
    href: "/exotica-eastern-court",
    homeImage: "/images/exotica-eastern-court/banner-hd.webp",
    imagePos: "72% 50%",
    homeAlt: "Exotica Eastern Court residential project",
    listImage: "/images/exotica-eastern-court/banner-hd.webp",
    listAlt: "Exotica Eastern Court residential project by Exotica Housing",
    location: "Crossings Republik, Ghaziabad (NH-24)",
    typologies: "2 BHK, 3 BHK & 4 BHK",
  },
  {
    slug: "exotica-east-square",
    name: "Exotica East Square",
    href: "/exotica-east-square",
    homeImage: "/images/exotica-east-square/banner-hd.webp",
    imagePos: "42% 50%",
    homeAlt: "Exotica East Square commercial development",
    listImage: "/images/exotica-east-square/banner-hd.webp",
    listAlt: "Exotica East Square residential project by Exotica Housing",
    location: "Ahinsa Khand 2, Ghaziabad",
    typologies: "3 BHK & 4 BHK Apartments",
  },
];

/** Event photo albums (media page, events gallery, home news) */
export const events: EventAlbum[] = [
  {
    id: "2",
    title: "Senior Citizens Day",
    date: "21 Aug 2018",
    cover: "/uploads/events/11.webp",
    photos: [13, 16, 19, 22, 11, 12, 14, 15, 17, 18, 20, 21],
  },
  {
    id: "1",
    title: "Corporate Warriors",
    date: "01 Jun 2017",
    cover: "/uploads/events/1.webp",
    photos: [1, 4, 7, 10, 2, 3, 5, 6, 8, 9],
  },
];
