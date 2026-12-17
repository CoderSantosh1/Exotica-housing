/** Big slow-moving words band. */
export default function TextMarquee({ words, dark = false }: { words: string[]; dark?: boolean }) {
  const row = words.map((w, i) => (
    <span key={i} className="tmarquee__item">
      {w}
      <i aria-hidden="true">✦</i>
    </span>
  ));
  return (
    <div className={`tmarquee ${dark ? "tmarquee--dark" : ""}`} aria-label={words.join(", ")}>
      <div className="tmarquee__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}
