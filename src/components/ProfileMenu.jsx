import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, ChevronDown, Heart, LogOut } from 'lucide-react'

// "Asha Rao" -> "AR", "Kabir" -> "K"
function initialsOf(name) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const picked = words.length > 1 ? [words[0], words.at(-1)] : words
  return picked.map((w) => Array.from(w)[0].toUpperCase()).join('') || '?'
}

// Round profile button in the header. Opens a small account menu.
export default function ProfileMenu({ user, onLogOut }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const trigger = useRef(null)
  const close = () => setOpen(false)

  // Close on a click elsewhere, or on Escape (and return to the button).
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (!box.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Close when Tab moves past the last item.
  const onBlur = (e) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close()
  }

  return (
    <div className="profile" ref={box} onBlur={onBlur}>
      <button
        ref={trigger}
        type="button"
        className="profile-button"
        aria-label={`Your account, ${user.name}`}
        aria-expanded={open}
        aria-controls="profile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="avatar" aria-hidden="true">
          {initialsOf(user.name)}
        </span>
        <span className="profile-name">{user.name.split(' ')[0]}</span>
        <ChevronDown size={16} className="profile-chevron" aria-hidden="true" />
      </button>

      {open && (
        <div className="profile-menu" id="profile-menu">
          <div className="profile-card">
            <span className="avatar avatar-large" aria-hidden="true">
              {initialsOf(user.name)}
            </span>
            <div className="profile-details">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>
          </div>
          <Link to="/favorites" onClick={close}>
            <Heart size={17} aria-hidden="true" /> My favourites
          </Link>
          <Link to="/reading-room" onClick={close}>
            <BookOpen size={17} aria-hidden="true" /> Reading room
          </Link>
          <button
            type="button"
            className="profile-logout"
            onClick={() => {
              close()
              onLogOut()
            }}
          >
            <LogOut size={17} aria-hidden="true" /> Log out
          </button>
        </div>
      )}
    </div>
  )
}
