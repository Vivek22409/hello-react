import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { SITE } from '../site.js'
import { TOPICS } from '../data/topics.js'
import { NAV_LINKS } from '../nav.js'
import Ornament from './Ornament.jsx'

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <Ornament />
      <div className="footer-grid">
        <div>
          <h3 className="eyebrow">Socials</h3>
          <div className="social-row">
            <a className="social-button" href={SITE.repoUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <Link className="social-button" to="/contact" aria-label="Contact">
              <Mail size={18} strokeWidth={1.75} />
            </Link>
          </div>

          <h3 className="eyebrow">Colophon</h3>
          <p className="fine-print">
            Built with React and Vite. Type set in Crimson Text and Instrument Sans.
          </p>
          <p className="fine-print">
            © {new Date().getFullYear()} {SITE.name}. English renderings made from the original texts.
          </p>
        </div>

        <div>
          <h3 className="eyebrow">Browse</h3>
          <ul className="footer-links">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow">Topics</h3>
          <ul className="footer-links">
            {TOPICS.slice(0, 6).map((t) => (
              <li key={t.slug}>
                <Link to={`/topics/${t.slug}`}>{t.name}</Link>
              </li>
            ))}
            <li>
              <Link to="/topics">Explore all</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
