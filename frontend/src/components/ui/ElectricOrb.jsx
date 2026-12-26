export default function ElectricOrb({ className = 'h-28 w-28' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id="orb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        </pattern>
        <radialGradient id="orb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B6CFF" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#6D4AFF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#6D4AFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="orb-core" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9B7FFF" />
          <stop offset="55%" stopColor="#6D4AFF" />
          <stop offset="100%" stopColor="#3F1FBF" />
        </linearGradient>
        <linearGradient id="orb-bolt" x1="80" y1="65" x2="125" y2="135" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E7FF8A" />
          <stop offset="100%" stopColor="#C9F24D" />
        </linearGradient>
        <filter id="orb-bolt-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#08090C" floodOpacity="0.35" />
        </filter>
      </defs>

      <rect width="200" height="200" fill="#08090C" />
      <rect width="200" height="200" fill="url(#orb-grid)" />
      <circle cx="100" cy="100" r="92" fill="url(#orb-glow)" className="orb-pulse" />

      <g className="orb-ring">
        <circle
          cx="100"
          cy="100"
          r="78"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.4"
          strokeDasharray="3 9"
        />
        <circle cx="100" cy="22" r="4.5" fill="#C9F24D" />
        <circle cx="100" cy="178" r="2.5" fill="#8B6CFF" />
      </g>

      <g className="orb-ring-reverse">
        <ellipse
          cx="100"
          cy="100"
          rx="84"
          ry="32"
          fill="none"
          stroke="rgba(201,242,77,0.38)"
          strokeWidth="1.4"
          transform="rotate(-25 100 100)"
        />
        <circle cx="176" cy="64.5" r="3.2" fill="#C9F24D" />
      </g>

      <g className="orb-core">
        <circle
          cx="100"
          cy="100"
          r="46"
          fill="url(#orb-core)"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.5"
        />
        <path
          d="M88 76a20 20 0 0 1 26-5"
          fill="none"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <g
          transform="translate(56 53) scale(2.6)"
          fill="url(#orb-bolt)"
          filter="url(#orb-bolt-shadow)"
        >
          <path d="M20.5 7 10 21h6.2L15.5 29 26 15h-6.2l.7-8Z" />
        </g>
      </g>

      <circle cx="54" cy="86" r="2" fill="#C9F24D" opacity="0.85" />
      <circle cx="150" cy="132" r="1.8" fill="#FFFFFF" opacity="0.55" />
      <circle cx="62" cy="138" r="1.6" fill="#8B6CFF" opacity="0.8" />
    </svg>
  )
}
