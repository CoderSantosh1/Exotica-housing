/** Small white cards with a ring icon (reference "Why Choose Us" cards). */
export type FeatureItem = { icon?: string; title: string; text?: string; num?: string };

export default function FeatureCards({ items, cols = 4, overlap = false }: { items: FeatureItem[]; cols?: 2 | 3 | 4; overlap?: boolean }) {
  return (
    <div className={`wgrid wgrid--${cols} ${overlap ? "wgrid--overlap" : ""}`}>
      {items.map((c, i) => (
        <article className="wcard reveal" key={c.title}>
          <span className="wcard__icon">
            {c.icon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.icon} alt="" width={28} height={28} />
            ) : (
              <b>{c.num ?? String(i + 1).padStart(2, "0")}</b>
            )}
          </span>
          <h3>{c.title}</h3>
          {c.text && <p>{c.text}</p>}
        </article>
      ))}
    </div>
  );
}
