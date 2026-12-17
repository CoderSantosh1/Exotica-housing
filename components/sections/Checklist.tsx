/** Hairline list with a gold diamond. Text before ": " is shown bold. */
export default function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="checklist" data-stagger>
      {items.map((h) => {
        const i = h.indexOf(": ");
        return (
          <li key={h}>
            <i aria-hidden="true" />
            <span>{i > 0 ? <><b>{h.slice(0, i + 1)}</b> {h.slice(i + 2)}</> : h}</span>
          </li>
        );
      })}
    </ul>
  );
}
