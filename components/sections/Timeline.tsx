/** Journey: centre line draws while scrolling, items alternate sides. */
export default function Timeline({ items }: { items: { year: string; title: string; body?: string; list?: string[] }[] }) {
  return (
    <div className="timeline">
      <span className="timeline__line" aria-hidden="true"><i data-draw /></span>
      <ol>
        {items.map((j, k) => (
          <li className={`tl ${k % 2 ? "tl--r" : ""}`} key={j.year + j.title} data-anim="fade">
            <span className="tl__year">{j.year}</span>
            <span className="tl__dot" aria-hidden="true" />
            <div className="tl__card">
              <h3>{j.title}</h3>
              {j.body && <p>{j.body}</p>}
              {j.list && <ul>{j.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
