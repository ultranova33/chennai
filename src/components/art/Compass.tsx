/** Old-chart compass rose, drawn in the current ink colour. */
export default function Compass({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="none" stroke="var(--ink)" strokeWidth="1">
        <circle cx="50" cy="50" r="30" />
        <circle cx="50" cy="50" r="26" strokeDasharray="1 3" />
      </g>
      <path d="M50 8 L56 50 L50 92 L44 50 Z" fill="var(--ink)" />
      <path d="M8 50 L50 44 L92 50 L50 56 Z" fill="var(--ink)" opacity="0.75" />
      <path d="M50 8 L56 50 L50 50 Z" fill="var(--brick)" />
      <path d="M22 22 L52 48 L78 78 L48 52 Z" fill="var(--zari)" opacity="0.8" />
      <path d="M78 22 L52 48 L22 78 L48 52 Z" fill="var(--zari)" opacity="0.8" />
      <circle cx="50" cy="50" r="3" fill="var(--paper-3)" stroke="var(--ink)" />
      <text x="50" y="6" textAnchor="middle" fontSize="9" fontFamily="var(--font-big-shoulders)" fontWeight="800" fill="var(--ink)">
        N
      </text>
    </svg>
  );
}
