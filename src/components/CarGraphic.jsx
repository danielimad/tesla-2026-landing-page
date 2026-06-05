// A stylized, futuristic EV silhouette built purely from SVG paths + gradients.
// No external image assets — it stays crisp at any size and matches the dark/red theme.
export default function CarGraphic({ className = '' }) {
  return (
    <svg
      viewBox="0 0 800 320"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3a3a" />
          <stop offset="45%" stopColor="#1c1c1c" />
          <stop offset="100%" stopColor="#0d0d0d" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5b6b78" />
          <stop offset="100%" stopColor="#202830" />
        </linearGradient>
        <linearGradient id="lightbar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e82127" stopOpacity="0" />
          <stop offset="50%" stopColor="#e82127" />
          <stop offset="100%" stopColor="#e82127" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e82127" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#e82127" stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* ground reflection */}
      <ellipse cx="400" cy="280" rx="340" ry="22" fill="#000" opacity="0.6" filter="url(#soft)" />

      {/* rear light bar */}
      <rect x="120" y="150" width="560" height="6" rx="3" fill="url(#lightbar)" />

      {/* car body */}
      <path
        d="M70 210
           C 90 175 150 168 210 162
           C 250 130 320 112 400 112
           C 480 112 545 132 590 162
           C 660 168 715 178 730 210
           C 735 222 730 232 715 234
           L 95 234
           C 76 232 66 222 70 210 Z"
        fill="url(#body)"
        stroke="#000"
        strokeWidth="1.5"
      />

      {/* greenhouse / glass */}
      <path
        d="M268 150
           C 300 128 345 120 400 120
           C 455 120 500 130 528 150
           C 470 142 330 142 268 150 Z"
        fill="url(#glass)"
        opacity="0.9"
      />

      {/* body crease highlight */}
      <path
        d="M120 200 C 260 188 540 188 685 200"
        stroke="#4a4a4a"
        strokeWidth="1.5"
        opacity="0.7"
      />

      {/* headlight */}
      <path d="M712 198 c 12 0 18 6 18 12 l -26 0 c 0 -8 2 -12 8 -12 Z" fill="#fff" opacity="0.85" />
      <rect x="690" y="196" width="34" height="3" rx="1.5" fill="#e82127" />

      {/* wheels */}
      <g>
        <circle cx="250" cy="238" r="44" fill="url(#wheelGlow)" />
        <circle cx="250" cy="238" r="34" fill="#0a0a0a" stroke="#2a2a2a" strokeWidth="3" />
        <circle cx="250" cy="238" r="14" fill="#161616" stroke="#3a3a3a" strokeWidth="2" />
        {[0, 45, 90, 135].map((a) => (
          <rect
            key={a}
            x="248"
            y="206"
            width="4"
            height="20"
            rx="2"
            fill="#333"
            transform={`rotate(${a} 250 238)`}
          />
        ))}
      </g>
      <g>
        <circle cx="555" cy="238" r="44" fill="url(#wheelGlow)" />
        <circle cx="555" cy="238" r="34" fill="#0a0a0a" stroke="#2a2a2a" strokeWidth="3" />
        <circle cx="555" cy="238" r="14" fill="#161616" stroke="#3a3a3a" strokeWidth="2" />
        {[0, 45, 90, 135].map((a) => (
          <rect
            key={a}
            x="553"
            y="206"
            width="4"
            height="20"
            rx="2"
            fill="#333"
            transform={`rotate(${a} 555 238)`}
          />
        ))}
      </g>
    </svg>
  )
}
