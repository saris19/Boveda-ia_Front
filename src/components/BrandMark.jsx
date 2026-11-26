// Brand mark: a safe's combination dial.
export default function BrandMark({ size = 32, className = "brand-mark" }) {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {ticks.map((deg) => (
        <line
          key={deg}
          x1="16" y1="3.6" x2="16" y2={deg % 90 === 0 ? 6.6 : 5.4}
          stroke="currentColor" strokeWidth={deg % 90 === 0 ? 1.6 : 1}
          transform={`rotate(${deg} 16 16)`}
        />
      ))}
      <circle cx="16" cy="16" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 8.8v4.4M16 18.8v4.4M8.8 16h4.4M18.8 16h4.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="16" r="1.8" fill="currentColor" />
    </svg>
  );
}
