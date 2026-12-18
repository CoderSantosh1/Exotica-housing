import { ArrowUpRight } from "@/components/ui/Icons";
import { jobs } from "@/lib/data/jobs";

/** Open positions as rows; gold fill sweeps in on hover. Plain <a> (query-string URLs). */
export default function JobList() {
  return (
    <div className="jobs" data-stagger>
      {jobs.map((j, i) => (
        <a href={`/job-detail?job=${j.slug}`} className="job" key={j.slug}>
          <span className="job__n">{String(i + 1).padStart(2, "0")}</span>
          <div className="job__title">
            <h3>{j.title}</h3>
            <span className="job__loc">{j.location}</span>
          </div>
          <div><span className="job__k">Job Type</span><span className="job__v">{j.type}</span></div>
          <div><span className="job__k">Experience</span><span className="job__v">{j.experience}</span></div>
          <span className="job__go"><ArrowUpRight /></span>
        </a>
      ))}
    </div>
  );
}
