import { ArrowRight } from "@/components/ui/Icons";
import { jobs } from "@/lib/jobs";

/** Open positions. Plain <a> because job URLs use a query string. */
export default function JobList() {
  return (
    <div className="jobs">
      {jobs.map((j) => (
        <article className="job reveal" key={j.slug}>
          <div>
            <h3><a href={`/job-detail?job=${j.slug}`}>{j.title}</a></h3>
            <p className="job__loc">{j.location}</p>
          </div>
          <div><span className="job__k">Job Type</span><span className="job__v">{j.type}</span></div>
          <div><span className="job__k">Experience</span><span className="job__v">{j.experience}</span></div>
          <a href={`/job-detail?job=${j.slug}`} className="btn btn--gold">View More <ArrowRight /></a>
        </article>
      ))}
    </div>
  );
}
