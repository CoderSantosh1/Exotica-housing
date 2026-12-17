import { Mail, Phone, Pin } from "@/components/ui/Icons";
import { offices } from "@/lib/content";

export default function OfficeCards() {
  return (
    <div className="ogrid">
      {offices.map((o, i) => (
        <article className={`office reveal ${i === 0 ? "office--dark" : ""}`} key={o.title}>
          <span className="office__icon"><Pin /></span>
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
