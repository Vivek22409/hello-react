import { useEffect, useRef, useState } from 'react'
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
  const openButtonRef = useRef(null)
  const closeButtonRef = useRef(null)
  const wasOpen = useRef(false)

  // Close the menu whenever the page changes.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // While open: lock page scroll, close on Escape, and move focus into the menu.
  // When it closes, put focus back on the hamburger button.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) openButtonRef.current?.focus()
      wasOpen.current = false
      return
    }
    wasOpen.current = true
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className="site-header">
        <button
          ref={openButtonRef}
          type="button"
          className="icon-button"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          <Menu size={22} />
        </button>
        <Logo />
      </header>

      <div
        className={`menu-backdrop${open ? ' is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <nav
        id="site-menu"
        className={`menu-drawer${open ? ' is-open' : ''}`}
        aria-label="Main menu"
        inert={!open}
      >
        <div className="menu-drawer-head">
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X size={22} />
          </button>
          <Logo />
        </div>

        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <p className="menu-drawer-foot">{SITE.tagline}</p>
      </nav>
    </>
  )
}
