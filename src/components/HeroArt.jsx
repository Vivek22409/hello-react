// A soft, watercolour-style illustration: an open book under a crescent moon,
// with a feather quill and a few stars. Pure SVG, no image files.
export default function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 520 300" role="img" aria-label="An open book with a quill under a crescent moon">
      <defs>
        <radialGradient id="wash1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#bfe0fb" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#bfe0fb" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wash2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d9ecfc" stopOpacity="1" />
          <stop offset="100%" stopColor="#d9ecfc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wash3" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e7defa" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#e7defa" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="page" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eef6fd" />
        </linearGradient>
      </defs>

      {/* watercolour washes */}
      <ellipse cx="260" cy="170" rx="250" ry="120" fill="url(#wash2)" />
      <ellipse cx="170" cy="130" rx="150" ry="100" fill="url(#wash1)" />
      <ellipse cx="370" cy="110" rx="130" ry="90" fill="url(#wash3)" />

      {/* moon */}
      <circle cx="392" cy="70" r="30" fill="#fdf6d8" />
      <circle cx="406" cy="62" r="27" fill="#e4effb" />

      {/* stars */}
      {[
        [118, 58, 1],
        [160, 34, 0.7],
        [320, 40, 0.8],
        [446, 128, 0.7],
        [84, 120, 0.6],
      ].map(([x, y, s], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2Z"
          fill="#7fb6e6"
        />
      ))}

      {/* book shadow */}
      <ellipse cx="260" cy="262" rx="170" ry="12" fill="#a9cbe8" opacity="0.45" />

      {/* book */}
      <path d="M260 236c-40-18-92-22-150-12V128c58-10 110-6 150 12Z" fill="url(#page)" stroke="#3f78ab" strokeWidth="2" />
      <path d="M260 236c40-18 92-22 150-12V128c-58-10-110-6-150 12Z" fill="url(#page)" stroke="#3f78ab" strokeWidth="2" />
      <path d="M110 224v12c58-10 110-6 150 12 40-18 92-22 150-12v-12" fill="none" stroke="#3f78ab" strokeWidth="2" />
      <line x1="260" y1="140" x2="260" y2="248" stroke="#3f78ab" strokeWidth="2" />

      {/* text lines */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} stroke="#9cc3e6" strokeWidth="2" strokeLinecap="round">
          <path d={`M130 ${150 + i * 15}c35-5 70-3 110 8`} fill="none" />
          <path d={`M280 ${158 + i * 15}c40-11 75-13 110-8`} fill="none" />
        </g>
      ))}

      {/* quill */}
      <g transform="rotate(28 345 120)">
        <path d="M345 40c22 18 26 52 8 92l-8 26-8-26c-18-40-14-74 8-92Z" fill="#ffffff" stroke="#3f78ab" strokeWidth="2" />
        <path d="M345 46v128" stroke="#3f78ab" strokeWidth="1.6" />
        {[60, 76, 92, 108].map((y) => (
          <g key={y} stroke="#9cc3e6" strokeWidth="1.4">
            <path d={`M345 ${y + 8}l-12-10`} />
            <path d={`M345 ${y + 8}l12-10`} />
          </g>
        ))}
      </g>
    </svg>
  )
}
