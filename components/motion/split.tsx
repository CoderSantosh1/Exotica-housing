import { Fragment, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

/**
 * Splits the text inside any JSX into spans while rendering, so the server and
 * the browser output the same HTML (no DOM changes after load).
 *  - "chars": every letter becomes <span class="ch" style="--i:n"> inside a word wrapper (.hwd)
 *  - "words": every word becomes <span class="hw"> (scroll highlight)
 *  - "anim": every word becomes <span class="w"><span class="wi"> (rising headings, data-anim="words")
 * Nested elements (like the gold <Hl> accent) are kept.
 */
export function splitNode(node: ReactNode, mode: "chars" | "words" | "anim", counter = { n: 0 }): ReactNode {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
      .split(/(\s+)/)
      .map((part, k) => {
        if (!part) return null;
        if (/^\s+$/.test(part)) return part;
        if (mode === "words") return <span className="hw" key={k}>{part}</span>;
        if (mode === "anim")
          return (
            <span className="w" key={k}>
              <span className="wi">{part}</span>
            </span>
          );
        return (
          <span className="hwd" key={k}>
            {Array.from(part).map((c, j) => (
              <span className="ch" key={j} style={{ "--i": counter.n++ } as CSSProperties}>
                {c}
              </span>
            ))}
          </span>
        );
      });
  }
  if (Array.isArray(node)) return node.map((c, k) => <Fragment key={k}>{splitNode(c, mode, counter)}</Fragment>);
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    if (el.props.children === undefined) return el;
    return cloneElement(el, undefined, splitNode(el.props.children, mode, counter));
  }
  return node;
}
