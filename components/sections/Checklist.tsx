import { Check } from "@/components/ui/Icons";

/** Gold-tick list. Text before ": " is shown bold. */
export default function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map((h) => {
        const i = h.indexOf(": ");
        return (
          <li key={h}>
            <Check />
            <span>{i > 0 ? <><b>{h.slice(0, i + 1)}</b> {h.slice(i + 2)}</> : h}</span>
          </li>
        );
      })}
    </ul>
  );
}
