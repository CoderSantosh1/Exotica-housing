/** Minimal numbered features with hairlines; a gold line grows on hover. */
export type FeatureItem = { icon?: string; title: string; text?: string; num?: string };

export default function FeatureCards({ items, cols = 4 }: { items: FeatureItem[]; cols?: 2 | 3 | 4; overlap?: boolean }) {
  return (
    <div className={`wgrid wgrid--${cols}`} data-stagger>
      {items.map((c, i) => (
        <article className="wcard" key={c.title}>
          <div className="wcard__top">
            <span className="wcard__n">{c.num ?? String(i + 1).padStart(2, "0")}</span>
            {c.icon && (
              <span className="wcard__icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.icon} alt="" width={30} height={30} />
              </span>
            )}
          </div>
          <h3>{c.title}</h3>
          {c.text && <p>{c.text}</p>}
        </article>
      ))}
    </div>
  );
}
