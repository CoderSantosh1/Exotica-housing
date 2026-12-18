/**
 * All data types used by the site, in one place.
 * Data lives in lib/data/*, components only receive these shapes as props.
 */

/* ---------- Shared ---------- */
export type NavLink = { label: string; href: string };

/** Image with alt text and an optional CSS object-position for the crop. */
export type Img = { src: string; alt: string; pos?: string };

export type SocialIconName = "facebook" | "instagram" | "youtube" | "x" | "linkedin";
export type Social = { name: string; href: string; icon: SocialIconName };

export type ContactInfo = { office: string[]; phones: string[]; email: string };
export type AppLinks = { apple: string; google: string };

/* ---------- Projects ---------- */
export type ResidentialCard = {
  slug: string;
  name: string;
  href: string;
  homeImage: string;
  homeAlt: string;
  listImage: string;
  listAlt: string;
  location: string;
  typologies: string;
  /** CSS object-position for the HD photo crop (default center) */
  imagePos?: string;
};

/** Short facts shown on project cards and in the project list. */
export type ProjectFact = { status: string; type: string };

export type ProjectBanner = { d: string; m: string; alt: string };
export type ProjectUnit = { src: string; type: string; area: string };
export type LegendItem = { color: string; label: string };

export type Project = {
  slug: string;
  name: string;
  title: string;
  description?: string;
  banners: ProjectBanner[];
  headline: string;
  about: string;
  locationBlock?: { title: string; text: string };
  facts: { location: string; typologies: string; status: string };
  highlights: string[];
  units?: ProjectUnit[];
  layout?: { img: string; full: string; alt: string; legend?: LegendItem[] };
  testimonial?: { href: string; embed: string; thumb: string; name: string; title: string };
  brochure?: string;
  video?: string;
  map: string;
};

/* ---------- Home ---------- */
/** Hero slide data. The page turns line1 + accent into "Line1 / It's our accent". */
export type HeroSlideData = { desktop: string; mobile: string; alt: string; line1: string; accent: string };

export type HeroVideo = {
  /** desktop video */
  src: string;
  /** lighter video for phones */
  mobileSrc?: string;
  poster: string;
  mobilePoster?: string;
};

/** "20+ Years of Excellence" style figure. value "20+" counts up to 20 and keeps "+". */
export type Stat = { icon: string; value: string; label: string; text: string };

export type FocusPanel = { href: string; img: string; pos?: string; alt: string; tag: string; title: string; text: string; cta?: string };

/** Icon + title + optional text (advantages, highlights, features, objectives). */
export type FeatureItem = { icon?: string; title: string; text?: string; num?: string };

export type Testimonial = { name: string; role: string; thumb: string; href: string; embed: string; project?: string; text?: string };

export type Bank = { src: string; alt: string };

export type NewsItem = {
  href: string;
  img: string;
  alt: string;
  tag: string;
  date?: string;
  title: string;
  text: string;
  by?: string;
  external?: boolean;
  contain?: boolean;
  cta?: string;
};

/* ---------- About / awards ---------- */
export type JourneyEntry = { year: string; title: string; body?: string; list?: string[] };

/** file = image name in /images/award (without .webp) */
export type Award = { file: string; title: string; tag: string };

/* ---------- CSR / career ---------- */
/** Image card with title + text (CSR focus areas, career culture). */
export type ImageCard = { href?: string; img: string; alt: string; icon?: string; title: string; text: string; cta?: string };

export type Album = { title: string; cover: string; alt: string; photos: string[] };

export type Job = {
  slug: string;
  title: string;
  type: string;
  experience: string;
  location: string;
  description: string;
  responsibilities: { b?: string; t: string }[];
  skills: string[];
};

/* ---------- Contact ---------- */
export type Office = { title: string; lines: string[]; phones: string[]; emails: string[] };

/* ---------- Media ---------- */
/** logo = image name in /images/news (.jpg, without extension) */
export type Coverage = { url: string; logo: string; title: string; publisher: string };
/** File names in /uploads/news */
export type Clipping = { thumb: string; full: string };
/** photos = numbers of the images in /uploads/events */
export type EventAlbum = { id: string; title: string; date: string; cover: string; photos: number[] };

export type GalleryItem = { src: string; full?: string; alt: string; title?: string; sub?: string };

/* ---------- One32 ---------- */
/** "Leading Corporate Houses" + what they need */
export type BuyerProfile = { title: string; text: string };
export type Faq = { q: string; a: string };

/* ---------- Sitemap ---------- */
export type SitemapGroup = { title: string; href: string; items: NavLink[] };

/* ---------- Forms ---------- */
export type EnquiryField = "name" | "phone" | "email" | "message" | "agreement";
export type CareerField = EnquiryField | "resume";
export type FieldErrors<K extends string> = Partial<Record<K, string>>;

/** JSON returned by /api/enquiry and /api/career */
export type FormResponse<K extends string = string> =
  | { status: "success" }
  | { status: "error"; message: string; errors?: FieldErrors<K> };
