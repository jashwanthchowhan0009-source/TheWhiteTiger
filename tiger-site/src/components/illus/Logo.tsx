/** Compact SherrByte mark: three claw strokes + an amber eye. */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="11" fill="var(--ink)" />
      <path className="claw c1" d="M11 9 C9 17 10 25 13 32" />
      <path className="claw c2" d="M19 7 C17 16 18 25 21 33" />
      <path className="claw c3" d="M28 9 C26 17 27 24 30 30" />
      <ellipse cx="21" cy="20" rx="6.2" ry="4.3" fill="#d98b4a" />
      <ellipse className="pupil" cx="21" cy="20" rx="1.3" ry="3.4" fill="var(--ink)" />
    </svg>
  );
}
