// Small decorative divider: a line, three dots, a line.
export default function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span className="ornament-line" />
      <span className="ornament-dot" />
      <span className="ornament-dot is-big" />
      <span className="ornament-dot" />
      <span className="ornament-line" />
    </div>
  )
}
