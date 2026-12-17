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

export const jobs: Job[] = [
  {
    slug: "planning-manager",
    title: "Planning Manager",
    type: "Full-time",
    experience: "7+ Years",
    location: "H-63, Sector 63, Noida -201304",
    description:
      "The Planning Manager will play a pivotal role in project planning, scheduling, budgeting, and monitoring of real estate development projects (commercial, or mixed-use). This role ensures timely execution through meticulous coordination, resource planning, and robust control mechanisms aligned with the organization’s business goals.",
    responsibilities: [
      { b: "Project Planning & Scheduling:", t: "Prepare detailed project schedules using MS Project / Primavera P6, define construction timelines, and create master construction programs." },
      { b: "Project Monitoring & Progress Tracking:", t: "Monitor on-site execution vs. plan, provide progress reports, ensure adherence to timelines, and develop recovery plans." },
      { b: "Resource and Budget Planning:", t: "Collaborate with teams for timely availability of resources, monitor cost trends, and assist in preparing project reports and cash flow projections." },
      { b: "Stakeholder Coordination:", t: "Interface with internal departments, liaise with architects, consultants, and contractors, and support the Tendering team." },
      { b: "Documentation & Compliance:", t: "Maintain comprehensive planning documentation and ensure compliance with RERA timelines and other statutory obligations." },
    ],
    skills: [
      "Bachelor’s degree in Civil Engineering, Construction Management, Architecture, or a related field.",
      "7+ years of relevant experience in project planning within commercial or mixed-use real estate projects.",
      "Proficient in project management tools: Primavera P6, MS Project, Excel, and ERP systems.",
      "Strong understanding of construction processes, scheduling techniques, budgeting, BOQs, and cost control.",
      "Ability to prepare and update project schedules, recovery plans, and risk impact reports.",
    ],
  },
  {
    slug: "senior-architect",
    title: "Senior Architect",
    type: "Full-time",
    experience: "12-15 Years",
    location: "H-63, Sector 63, Noida -201304",
    description:
      "We are currently seeking a highly accomplished Senior Architect with 12–15 years of experience in architectural design and end-to-end project management within the real estate sector. The ideal candidate will lead the design and execution of commercial and mixed-use developments, ensuring architectural excellence, innovation, and compliance across the project lifecycle.",
    responsibilities: [
      { t: "Lead the development of architectural designs for commercial, residential, and mixed-use projects." },
      { t: "Deliver innovative, functional, and sustainable design solutions." },
      { t: "Produce detailed architectural drawings, 3D models, and design presentations using AutoCAD, Revit, SketchUp, etc." },
      { t: "Oversee the entire architectural project cycle from conceptualization to handover." },
      { t: "Coordinate with consultants, contractors, vendors, and government authorities." },
      { t: "Ensure all designs meet local building codes, zoning laws, and environmental standards." },
      { t: "Conduct regular site inspections to ensure construction matches design intent and quality benchmarks." },
    ],
    skills: [
      "Bachelor’s or Master’s degree in Architecture (B.Arch / M.Arch).",
      "12–15 years of proven experience in architectural design and project leadership within real estate.",
      "Advanced proficiency in AutoCAD, Revit, SketchUp, and related architectural software.",
      "Experience in designing and executing high-rise residential and commercial buildings.",
      "Strong knowledge of building materials, structural systems, and modern construction methods.",
      "Excellent project management and stakeholder coordination skills.",
      "High attention to detail with a proactive, problem-solving mindset.",
    ],
  },
  {
    slug: "guest-relation-executive",
    title: "Guest Relation Executive",
    type: "Full-time",
    experience: "0-3 Years",
    location: "A-3A, Sector 132, Noida – 201304",
    description:
      "As a Guest Relation Executive, you will be the first point of contact for our company. Your role is to provide a warm welcome to our guests, handle front-desk activities, and ensure a seamless and professional experience for all visitors.",
    responsibilities: [
      { t: "Welcome and greet all visitors, clients, and guests with a courteous and professional attitude." },
      { t: "Handle incoming calls, respond to queries, transfer calls, and record messages when necessary." },
      { t: "Manage front desk activities, including visitor logs, passes, and security protocols." },
      { t: "Coordinate meeting room bookings and schedule appointments." },
      { t: "Manage all incoming/outgoing couriers, emails, and other official communication." },
      { t: "Provide accurate and helpful information to visitors and callers." },
    ],
    skills: [
      "Bachelor’s degree in any discipline (MBA Optional).",
      "0-3 years of experience. Prior experience in Hospitality, Retail, or Aviation is preferred.",
      "Freshers with strong communication skills are welcome to apply.",
      "Strong verbal communication and interpersonal skills.",
      "Proficient in MS Office (Word, Excel).",
      "Presentable, well-groomed, and professional demeanor.",
      "Excellent time management and multitasking abilities.",
    ],
  },
];
