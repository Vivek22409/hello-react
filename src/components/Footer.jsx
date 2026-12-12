import { SITE } from '../site.js'

// lucide-react has no brand icons, so these three are drawn here.
const SOCIALS = [
  {
    name: 'Instagram',
    href: SITE.socials.instagram,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    name: 'Facebook',
    href: SITE.socials.facebook,
    icon: (
      <path
        fill="currentColor"
        d="M13.6 22v-8.6h2.9l.5-3.5h-3.4V7.7c0-1 .4-1.9 1.9-1.9h1.6V2.9S15.8 2.6 14.5 2.6c-2.9 0-4.7 1.7-4.7 4.8v2.5H6.7v3.5h3.1V22z"
      />
    ),
  },
  {
    name: 'YouTube',
    href: SITE.socials.youtube,
    icon: (
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M5 5h14a3.5 3.5 0 0 1 3.5 3.5v7a3.5 3.5 0 0 1-3.5 3.5H5a3.5 3.5 0 0 1-3.5-3.5v-7A3.5 3.5 0 0 1 5 5zm5 3.7v6.6l5.7-3.3z"
      />
    ),
  },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h2 className="eyebrow">Socials</h2>
          <ul className="social-row">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  className="social-button"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${s.name} (opens in a new tab)`}
                  title={s.name}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-colophon">
          <h2 className="eyebrow">Colophon</h2>
          <p>Built with React and Vite. Type set in Crimson Text and Instrument Sans.</p>
        </div>
      </div>

      <p className="footer-legal">
        © {new Date().getFullYear()} {SITE.name}. English renderings made from the original texts.
      </p>
    </footer>
  )
}
