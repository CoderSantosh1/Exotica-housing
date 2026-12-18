import { Mail, Phone } from "@/components/ui/Icons";
import { offices } from "@/lib/data/contact";

export default function OfficeCards() {
  return (
    <div className="ogrid" data-stagger>
      {offices.map((o, i) => (
        <article className={`office ${i === 0 ? "office--dark" : ""}`} key={o.title}>
          <span className="office__n">{String(i + 1).padStart(2, "0")}</span>
          <h3>{o.title}</h3>
          <p>{o.lines.map((l) => <span key={l}>{l}<br /></span>)}</p>
          <div className="office__links">
            {o.phones.map((p) => <a key={p} href={`tel:${p}`}><Phone />{p}</a>)}
            {o.emails.map((e) => <a key={e} href={`mailto:${e}`}><Mail />{e}</a>)}
          </div>
        </article>
      ))}
    </div>
  );
}
