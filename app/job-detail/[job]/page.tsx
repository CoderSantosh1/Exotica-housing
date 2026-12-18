import { splitNode } from "@/components/motion/split";
import { notFound } from "next/navigation";
import CareerForm from "@/components/forms/CareerForm";
import { Hl, Label, Section } from "@/components/ui";
import { Checklist, PageBanner } from "@/components/sections";
import { Briefcase, Clock, Pin } from "@/components/ui/Icons";
import { jobs } from "@/lib/data/jobs";

export function generateStaticParams() {
  return jobs.map((j) => ({ job: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/job-detail/[job]">) {
  const { job } = await params;
  const j = jobs.find((x) => x.slug === job);
  return {
    title: j ? `${j.title} | Careers at Exotica Housing` : "Top builder in Sector 63 Noida - Exotica Housing",
    description: "We are top builder in sector 63 Noida that have provided top projects. Exotica housing is the best real estate & infrastructure company across the India.",
    alternates: { canonical: `/job-detail?job=${job}` },
  };
}

export default async function JobDetail({ params }: PageProps<"/job-detail/[job]">) {
  const { job } = await params;
  const j = jobs.find((x) => x.slug === job);
  if (!j) notFound();
  return (
    <>
      <PageBanner desktop="/images/career-banner1.webp" mobile="/images/mob-careers-banner.webp" alt="Careers at Exotica Housing banner, join our real estate team in Noida" title={j.title} crumb={[{ label: "Career", href: "/career" }, { label: j.title }]} />
      <Section tone="white">
        <div className="jd">
          <div data-anim="fade">
            <Label>Job Description</Label>
            <p className="lead">{j.description}</p>
            <h2 className="jd__h">Key Responsibilities</h2>
            <Checklist items={j.responsibilities.map((r) => (r.b ? `${r.b.replace(/:$/, "")}: ${r.t}` : r.t))} />
            <h2 className="jd__h">Skills &amp; Qualifications</h2>
            <Checklist items={j.skills} />
          </div>
          <aside className="jd-side" data-anim="fade">
            <h2>Job Overview</h2>
            <ul>
              <li><span><Pin /></span><div><b>Location</b>{j.location}</div></li>
              <li><span><Briefcase /></span><div><b>Job Type</b>{j.type}</div></li>
              <li><span><Clock /></span><div><b>Experience</b>{j.experience}</div></li>
            </ul>
            <a href="#apply" className="btn btn--gold btn--block">Apply Now</a>
          </aside>
        </div>
      </Section>
      <Section tone="dark" id="apply">
        <div className="split2">
          <div>
            <Label light>Apply</Label>
            <h2 className="h-title" data-anim="words" data-split="1">{splitNode(<>Start your journey with us. Shape the future with <Hl>purpose.</Hl></>, "anim")}</h2>
          </div>
          <CareerForm job={j.title} />
        </div>
      </Section>
    </>
  );
}
