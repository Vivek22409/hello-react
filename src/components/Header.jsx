import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { CircleUserRound, Feather, Menu, Moon, Sun, X } from 'lucide-react'
import ProfileMenu from './ProfileMenu.jsx'
import { SITE } from '../site.js'
import { NAV_LINKS } from '../nav.js'
import { useAuth } from '../auth/useAuth.js'
import { useTheme } from '../useTheme.js'

function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${SITE.name} home`}>
      <Feather size={20} strokeWidth={1.75} aria-hidden="true" />
      <span>{SITE.name}</span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logOut } = useAuth()
  const [theme, toggleTheme] = useTheme()
  const isDark = theme === 'dark'

  // Go home first, then end the session once we're there. Logging out
  // first would make a members-only page bounce to /login instead.
  const logOutWhenHome = useRef(false)
  const handleLogOut = () => {
    setOpen(false)
    if (pathname === '/') {
      logOut()
      return
    }
    logOutWhenHome.current = true
    navigate('/')
  }

  useEffect(() => {
    if (logOutWhenHome.current && pathname === '/') {
      logOutWhenHome.current = false
      logOut()
    }
  }, [pathname, logOut])

  // Close the menu whenever the page changes.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Close the menu if the window is widened to where the links show in a row
  // (same width as the .header-nav media query in index.css).
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1100px)')
    const onChange = (e) => {
      if (e.matches) setOpen(false)
    }
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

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
        <Logo />

        {/* Wide screens: links in a row. Narrow screens: the Menu button below. */}
        <nav className="header-nav" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span className="menu-label" aria-hidden="true">
            {open ? 'Close' : 'Menu'}
          </span>
        </button>

        <button
          type="button"
          className="theme-toggle"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
          onClick={toggleTheme}
        >
          {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>

        <div className="header-auth">
          {user ? (
            <ProfileMenu user={user} onLogOut={handleLogOut} />
          ) : (
            <Link to="/login" className="button button-small">
              <CircleUserRound size={17} aria-hidden="true" />
              Log in
            </Link>
          )}
        </div>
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
          <li className="menu-account">
            {user ? (
              <button type="button" onClick={handleLogOut} tabIndex={open ? 0 : -1}>
                Log out
              </button>
            ) : (
              <NavLink to="/login" tabIndex={open ? 0 : -1}>
                Log in
              </NavLink>
            )}
          </li>
        </ul>
      </nav>
    </>
  )
}
