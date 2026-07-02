export default function Logo({ size = 40, showText = true, light = false }) {
  const ink = light ? '#fffbf5' : '#0e3b36'
  const coral = '#ff6f59'
  const sky = '#8ecae6'

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="29" stroke={ink} strokeWidth="2.5" strokeDasharray="3 5" />
        <circle cx="32" cy="32" r="22" fill={ink} />
        <path d="M32 14 L38 30 L32 27 L26 30 Z" fill={coral} />
        <path d="M32 50 L26 34 L32 37 L38 34 Z" fill={sky} />
        <circle cx="32" cy="32" r="3.2" fill="#fffbf5" />
        <path d="M32 9 V14 M32 50 V55 M9 32 H14 M50 32 H55" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      </svg>
      {showText && (
        <span style={{
          fontFamily: "'Fraunces', serif",
          fontWeight: 700,
          fontSize: size * 0.55,
          color: ink,
          letterSpacing: '-0.02em',
        }}>
          Tripster
        </span>
      )}
    </span>
  )
}
