/** Rotating circular text badge (pure SVG + CSS). */
export default function RoundBadge({ text = "Creating Space for Life • Since 2005 • ", center = "2005", className = "" }: { text?: string; center?: string; className?: string }) {
  return (
    <div className={`rbadge ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id="rb-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#rb-circle" textLength="486" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span>{center}</span>
    </div>
  );
}
