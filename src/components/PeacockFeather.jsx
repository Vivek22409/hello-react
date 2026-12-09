// Peacock-feather logo mark: a curved quill with soft fronds and the
// feather's "eye" (gold, teal, royal blue and a deep navy centre).
export default function PeacockFeather({ size = 24, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <g transform="rotate(32 16 16)">
        {/* fronds */}
        <path d="M16 1.5C25 5.5 25.5 16 16 25.5 6.5 16 7 5.5 16 1.5Z" fill="#7cc576" opacity="0.45" />
        <g stroke="#5aa95a" strokeWidth="0.9" strokeLinecap="round" fill="none">
          <path d="M16 19.5l-4.2-3M16 19.5l4.2-3" />
          <path d="M16 22.5l-3-2.2M16 22.5l3-2.2" />
        </g>
        {/* quill */}
        <path d="M16 31C15.6 25 15.8 15 16 4" stroke="#3f78ab" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        {/* eye */}
        <ellipse cx="16" cy="10.5" rx="6" ry="7.5" fill="#e2b63e" />
        <ellipse cx="16" cy="11" rx="4.6" ry="5.9" fill="#2fa38c" />
        <ellipse cx="16" cy="11.6" rx="3.1" ry="4" fill="#1f6fc0" />
        <ellipse cx="16" cy="12" rx="1.7" ry="2.2" fill="#0d2a5c" />
      </g>
    </svg>
  )
}
