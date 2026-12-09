import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Feather, Menu, X } from 'lucide-react'
import { SITE } from '../site.js'
import { NAV_LINKS } from '../nav.js'

function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${SITE.name} home`}>
      <Feather size={20} strokeWidth={1.75} aria-hidden="true" />
      <span>{SITE.name.toLowerCase()}</span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the menu whenever the page changes.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Lock page scroll and allow Escape to close while the menu is open.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className="site-header">
        <button
          type="button"
          className="icon-button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Logo />
      </header>

      <nav id="site-menu" className={`menu-overlay${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} tabIndex={open ? 0 : -1}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
