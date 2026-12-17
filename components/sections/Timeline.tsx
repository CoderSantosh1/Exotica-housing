/** Year cards on a vertical line. */
export default function Timeline({ items }: { items: { year: string; title: string; body?: string; list?: string[] }[] }) {
  return (
    <ol className="timeline">
      {items.map((j) => (
        <li className="tl reveal" key={j.year + j.title}>
          <span className="tl__year">{j.year}</span>
          <div className="tl__card">
            <h3>{j.title}</h3>
            {j.body && <p>{j.body}</p>}
            {j.list && <ul>{j.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </div>
        </li>
      ))}
    </ol>
  );
}
