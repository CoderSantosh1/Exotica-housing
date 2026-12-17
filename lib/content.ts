/**
 * All page content lives here (one place). Components in components/ only handle layout.
 * Shared site data (nav, contact, projects list, events) is in lib/site.ts,
 * project pages in lib/projects.ts, jobs in lib/jobs.ts, disclaimer text in lib/disclaimer.ts.
 */

/* ---------- Home ---------- */
export const stats = [
  { icon: "/images/icon4.svg", num: "20+", label: "Years of Excellence", text: "A heritage built on trust, innovation, and a vision for better living." },
  { icon: "/images/icon1.svg", num: "05", label: "Landmark & Many Other Projects Delivered", text: "Each one is a testament to our promise of quality and finesse." },
  { icon: "/images/icon2.svg", num: "4000+", label: "Happy Families", text: "filled with laughter, love, and legacy." },
  { icon: "/images/icon3.svg", num: "08", label: "Million Sq Feet Delivered", text: "Every unit is a new chapter in someone’s life story." },
];

export const focus = [
  {
    href: "/residential",
    img: "/images/dreamville/Exotica-Dreamville-hd.webp",
    pos: "50% 50%",
    alt: "Exotica Dreamville residential towers",
    icon: "/images/icon1.svg",
    pre: "Residential",
    title: "Projects",
    text: "Step into a space where every corner holds a memory, every moment echoes with laughter, and every dream finally feels at home.",
  },
  {
    href: "/exotica-one32/",
    img: "/images/Banner-one32-23.webp",
    alt: "Exotica One32 commercial project, Sector 132 Noida",
    icon: "/images/icon3.svg",
    pre: "Commercial",
    title: "& IT/ITES",
    text: "A new chapter in commercial excellence is unfolding as Exotica’s iconic commercial destination is on the horizon.",
  },
  {
    href: "/csr",
    img: "/images/web-csr-banner.webp",
    pos: "72% 50%",
    alt: "Community welfare activity organised by Exotica Housing",
    icon: "/images/icon2.svg",
    pre: "Corporate Social",
    title: "Responsibility",
    text: "True progress is not just measured in square feet, but in the smiles we inspire, the communities we uplift, and the lives we touch.",
  },
];

export const one32Highlights = [
  { icon: "/images/service/01.png", t: "Prime CBD Location", d: "On the Noida Expressway in Sector 132, next to major MNCs and thriving residential hubs." },
  { icon: "/images/service/02.png", t: "Future-Ready Design", d: "Smart building management, high-speed elevators (11+ lifts) and flexible floor plates." },
  { icon: "/images/service/03.png", t: "Investment Potential", d: "Strong appreciation and rental yields in Noida’s rapidly growing commercial corridor." },
  { icon: "/images/service/06.png", t: "Green Building", d: "Designed for sustainability and targeting LEED Platinum certification." },
];

export const projectFacts: Record<string, { status: string; type: string }> = {
  dreamville: { status: "10 Acres", type: "Apartments" },
  fresco: { status: "80% Open", type: "Apartments" },
  "exotica-elegance": { status: "Indirapuram", type: "Residences" },
  "exotica-eastern-court": { status: "NH-24", type: "Apartments" },
  "exotica-east-square": { status: "Ghaziabad", type: "Apartments" },
};

export const testimonials = [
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

export const banks = [
  { src: "/images/bank-of-baroda.png", alt: "bob" },
  { src: "/images/idfc.png", alt: "idfc" },
  { src: "/images/axisbank.png", alt: "axisbank" },
  { src: "/images/hdfc.png", alt: "hdfc" },
  { src: "/images/icici.png", alt: "icici" },
  { src: "/images/punjab-national.png", alt: "punjab national" },
  { src: "/images/SBI.svg", alt: "sbi" },
];

/* ---------- About ---------- */
export const journey: { year: string; title: string; body?: string; list?: string[] }[] = [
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

/* ---------- Awards: [image file name, title, short tag] ---------- */
export const awards: [string, string, string][] = [
  ["Reality-Award-For-Developer-Of-The-Year", "Reality Award For Developer Of The Year", "Developer"],
  ["Best-Green-Group-Housing-Quality-Development", "Best Green Group Housing Quality Development", "Green Housing"],
  ["Indian-Green-Building-Council-IGBC-Cetrificate", "Indian Green Building Council (IGBC) Cetrificate", "IGBC"],
  ["Double-Helical-National-Health-Award", "Double Helical National Health Award", "Health"],
  ["Reward-and-Recognition-Programme-2013", "Reward & Recognition Programme 2013", "Recognition"],
];

/* ---------- CSR ---------- */
export const csrObjectives = [
  { icon: "/images/iconpr1.png", text: "To create a measurable, lasting impact on the socio-economic well-being of local communities." },
  { icon: "/images/iconpr2.png", text: "To foster inclusive, community-led growth through partnerships, education, and empowerment." },
  { icon: "/images/iconpr3.png", text: "To build relationships rooted in trust, transparency, and mutual respect." },
];

export const csrAreas = [
  { img: "/images/slide1.webp", alt: "Community welfare activity organised by Exotica Housing", t: "Education", d: "Supporting educational institutions, learning initiatives, and nurturing talent among underprivileged youth to enable brighter futures." },
  { img: "/images/slide2.webp", alt: "Community support and social welfare initiative by Exotica Housing", t: "Healthcare", d: "Providing vaccinations and health education to the children of construction workers, with a focus on maternal and child wellness." },
  { img: "/images/slide3.webp", alt: "Community development initiative by Exotica Housing", t: "Environment", d: "Reducing our environmental footprint by embracing green practices, conserving resources, and encouraging eco-conscious living." },
  { img: "/images/empowering-women.webp", alt: "Women empowerment initiative by Exotica Housing", t: "Empowering Women", d: "Skilling and uplifting women with livelihood opportunities, empowering them to support their families and shape their futures." },
  { img: "/images/children’s-development.webp", alt: "Initiative supporting children's development by Exotica Housing", t: "Children's Day", d: "Creating safe, nurturing spaces such as crèches for the children of our construction labourers, ensuring care while parents work." },
];

export const csrAlbums = [
  { title: "Children’s Day Celebrations", cover: "/images/childrensdaycelebration.webp", alt: "Children's Day celebration organised by Exotica Housing", photos: ["/images/csr/childrensdaycelebration.webp", ...[1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((n) => `/images/csr/children-day/${n}.webp`)] },
  { title: "Blanket Distribution to Workers", cover: "/images/blanket-dist.webp", alt: "Blanket distribution drive by Exotica Housing for community support", photos: ["/images/csr/blanket-dist.webp", ...[1, 2, 3, 4, 6, 7, 8, 9].map((n) => `/images/csr/blanket-distribution/${n}.webp`)] },
  { title: "Christmas Celebrations 2018", cover: "/images/christmas.webp", alt: "Christmas celebration organised as part of Exotica Housing's CSR activities", photos: ["/images/csr/christmas.webp", ...[2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/images/csr/chirstmas/${n}.webp`)] },
];

/* ---------- Career ---------- */
export const culture = [
  { img: "/images/what-we-offer.webp", alt: "Employee benefits and workplace opportunities at Exotica Housing", title: "What we offer", text: "A dynamic environment where innovation, collaboration, and growth drive meaningful careers." },
  { img: "/images/Diversity-Inclusion.webp", alt: "Diversity and inclusion at Exotica Housing", title: "Diversity & Inclusion", text: "A workplace where diverse perspectives are valued, fostering an inclusive and empowering culture." },
  { img: "/images/we-are-exotica.webp", alt: "People and workplace culture at Exotica Housing", title: "We are EXOTICA", text: "A company built on passion, integrity, and innovation, where our people are at the heart of everything we create." },
];

/* ---------- Contact ---------- */
export const offices = [
  { title: "Corporate Office", lines: ["H-63, Sector 63, Noida,", "Uttar Pradesh 201301"], phones: ["0120-4915555"], emails: ["info@exoticahousing.in", "sales@exoticahousing.in"] },
  { title: "Exotica Dreamville Maintenance Office", lines: ["GH-01/A, Sector 16C,", "Noida Extension"], phones: ["0120-4525630"], emails: [] as string[] },
  { title: "Exotica Fresco Maintenance Office", lines: ["GH05/A, Noida-Greater Noida Expressway,", "Sector 137, Noida"], phones: ["0120-7152774"], emails: [] as string[] },
];

export const CONTACT_MAP =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d224134.3164380247!2d77.376659!3d28.626804!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce557ffebcf51%3A0xa944efa5680f2ab6!2sExotica%20Housing%20%7C%20Top%20Builders%20in%20Noida!5e0!3m2!1sen!2sus!4v1746097010079!5m2!1sen!2sus";

/* ---------- Media ---------- */
/** [url, logo file, title, publisher] */
export const coverage: string[][] = [
  ["https://www.tribuneindia.com/news/business/exotica-one-32-noidas-premium-it-commercial-project-set-to-redefine-sector-132/", "the_tribune", "Tribune India", "The Tribune"],
  ["https://www.business-standard.com/content/specials/top-luxury-its-ites-projects-in-noida-exotica-one32-leads-the-pack-125120900716_1.html", "business-standard", "Business Standard", "Business Standard"],
  ["https://theprint.in/ani-press-releases/exotica-one-32-noidas-premium-it-commercial-project-set-to-redefine-sector-132/2800085/", "theprint", "The Print", "ThePrint"],
  ["https://www.hindustantimes.com/genesis/exotica-one32-commercial-project-in-noida-integrates-ai-enabled-technology-101766038682875.html", "hindustantimes", "Hindustantimes", "Hindustan Times"],
  ["https://news.abplive.com/brand-wire/exotica-one32-the-future-of-high-end-luxury-office-spaces-in-noida-1823386", "abplive", "Abplive", "ABP Live news"],
  ["https://www.aninews.in/news/business/exotica-one-32-noidas-premium-it-amp-commercial-project-set-to-redefine-sector-13220251206174615/", "ani", "Ani News", "ANI news"],
  ["https://www.instagram.com/p/DUrm7i4jTl-/?igsh=MWZkYnQyMmxjZmNvYw%3D%3D", "instagram", "Instagram", "Instagram"],
  ["https://dwello.in/news/noidas-next-big-project-exotica-housing-plans-500-crore-commercial-development", "dwello", "Dwello", "Dwello"],
  ["https://urbanacres.in/exotica-housing-expands-with-noida-commercial-project/", "urbanacres", "Urbanacres", "Urban Acres"],
  ["https://x.com/EconomicTimes/status/2022964149970497971", "twitter", "Twitter", "Twitter"],
  ["https://www.msn.com/en-in/money/topstories/ncr-s-exotica-housing-plans-500-crore-commercial-development-in-noida/ar-AA1WcObH?ocid=finance-verthp-feeds", "msn", "MSN", "MSN"],
];

/** [thumbnail, full image] in /uploads/news */
export const clippings: string[][] = [
  ["the-times-of-india-october-11-2025.webp", "the-times-of-india-october-11-2025.jpeg"],
  ["1.webp", "l1.webp"], ["4.webp", "l4.webp"], ["5.webp", "l5.webp"], ["2.webp", "l2.webp"], ["3.webp", "l3.webp"], ["6.webp", "l6.webp"], ["7.webp", "l7.webp"],
];

export const videos = ["Kjx1jm6m3SA", "XKPNvUv8Gt0", "oNOiWyadBnw", "bnnec8V5ET4", "UNQfaW4Y8T4", "BpZGYw-q-uo"];

/* ---------- Exotica One32 ---------- */
export const one32Advantages = [
  { icon: "/images/service/01.png", t: "Prime CBD Location & Connectivity", d: "Strategically situated on the Noida Expressway in Sector 132, directly adjacent to major MNCs (Adobe, Infosys) and thriving residential hubs (Jaypee Wish Town), ensuring high footfall and seamless connectivity to Delhi-NCR and the upcoming Jewar Airport." },
  { icon: "/images/service/02.png", t: "Future-Ready Infrastructure & Design", d: "Exotica one32 boasts modern infrastructure, platinum LEED certification (expected), smart building management systems, high-speed elevators (11+ lifts), and flexible floor plates, creating an advanced and efficient workspace." },
  { icon: "/images/service/03.png", t: "Exceptional Investment Potential", d: "Benefit from robust property appreciation and attractive rental yields in Noida's rapidly growing commercial corridor. The high demand for premium office spaces in this CBD zone ensures a lucrative return on your investment." },
];

export const one32Buyers = [
  ["Leading Corporate Houses:", "Seeking a prestigious and strategically located headquarters."],
  ["IT & Tech Giants:", "Demanding smart, scalable, and collaborative workspaces with robust connectivity."],
  ["Financial Institutions & Consultancies:", "Requiring a high-visibility, high-tech address to serve a premium clientele."],
  ["High-Net-Worth Individuals (HNIs) & NRIs:", "Looking for stable, high-yield commercial assets with long-term capital appreciation."],
  ["Co-working & Flexible Office Space Providers:", "Expanding their premium offerings in a high-demand business hub."],
  ["Startups & Growing Enterprises:", "Aiming for a dynamic, inspiring, and well-connected base for their operations."],
  ["Any Business Prioritizing:", "Employee well-being, sustainability, and a commanding corporate presence."],
];

export const one32Features = [
  ["/images/service/04.png", "Intelligent Building Management Systems (BMS)"],
  ["/images/service/05.png", "High-Speed Fiber Optic Internet & IT Backbone"],
  ["/images/service/06.png", "LEED/IGBC Platinum Certified Green Design"],
  ["/images/service/07.png", "Grand Double-Height Lobbies & Concierge Services"],
  ["/images/service/08.png", "Advanced 24/7 Security & Contactless Access"],
  ["/images/service/09.png", "Dedicated Cooling Lines for Server Rooms"],
];

export const one32Faqs = [
  ["Q1: What types of office spaces are available in Exotica one32 Noida?", "Exotica one32 offers premium IT/ITES lockable and un-lockable office spaces with flexible floor plates, ranging typically from 780 – 3,200 sq ft (super area), catering to various business scales."],
  ["Q2: What is the RERA registration number for Exotica one32 Noida?", "Exotica one32 Noida is RERA registered with the number UPRERAPRJ731857/04/2025, ensuring transparency and regulatory compliance for your investment."],
  ["Q3: What makes Sector 132 Noida a prime location for an office?", "Sector 132 is a designated Central Business District (CBD) in Noida, situated directly on the Noida Expressway. It benefits from excellent metro and road connectivity, proximity to major IT companies (Adobe, Infosys) and high-density residential areas (Jaypee Wish Town), ensuring a robust talent pool and business ecosystem."],
  ["Q4: What are the key amenities available in Exotica one32 office buildings?", "Exotica one32 offers world-class amenities including smart building management systems, high-speed elevators (11+ lifts), ample multi-level parking, 24/7 security with advanced surveillance, power backup, integrated security access, a grand lobby, and dedicated cooling lines for server rooms. It also features wellness zones, food courts, and cafes."],
  ["Q5: What is the investment potential of buying an office in Exotica one32?", "Given its prime location, modern infrastructure, and the continuous growth of Noida's commercial sector, Exotica one32 presents a promising investment opportunity. The demand for premium office spaces in this commercial zone continues to support its long-term investment potential."],
  ["Q6: Is Exotica one32 a green building?", "Yes, Exotica one32 is designed with sustainability in mind, incorporating energy-efficient systems, rainwater harvesting, and waste management. It is targeting LEED Platinum certification, reflecting a commitment to eco-friendly operations."],
  ["Q7: Can I customize my office space in Exotica one32?", "Yes, the office spaces in Exotica one32 are designed with flexible floor plates, allowing businesses to customize layouts to suit their specific operational needs, whether for open-plan collaborative areas or private cabins."],
  ["Q8: What are the connectivity advantages for businesses in Exotica one32?", "Its location on the Noida Expressway provides direct access to Delhi, Greater Noida, Yamuna Expressway, and the FNG Expressway. It's also minutes away from Sector 137 Metro Station, making it highly accessible for employees and clients."],
  ["Q9: What is Exotica Group's reputation in commercial real estate?", "Exotica Group has over two decades of excellence, known for delivering high-quality residential and commercial projects. They have a strong reputation for architectural brilliance, superior construction quality, timely delivery, and a customer-centric approach, making them a trusted developer."],
  ["Q10: Are there any specific businesses that would thrive in Exotica one32?", "Businesses benefiting most include IT/ITES firms, corporate headquarters, financial services, consultancies, e-commerce companies, and any enterprise seeking a prestigious, technologically advanced, and well-connected office in a vibrant business hub."],
];
