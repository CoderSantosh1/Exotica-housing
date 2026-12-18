import type { BuyerProfile } from "@/lib/types";

/** Hairline list with a gold diamond. Items can be plain text, or { title, text } where the title is bold. */
export default function Checklist({ items }: { items: (string | BuyerProfile)[] }) {
  return (
    <ul className="checklist" data-stagger>
      {items.map((h) => {
        const key = typeof h === "string" ? h : h.title;
        return (
          <li key={key}>
            <i aria-hidden="true" />
            <span>{typeof h === "string" ? h : <><b>{h.title}:</b> {h.text}</>}</span>
          </li>
        );
      })}
    </ul>
  );
}
