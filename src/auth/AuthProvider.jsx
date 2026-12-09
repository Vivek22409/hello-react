import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext.js'

// DEMO LOGIN ONLY.
// Accounts and the current session are kept in this browser's localStorage.
// Nothing is sent to a server, so this does not truly protect content:
// anyone can read the members-only text in the site's code. To make it
// real, swap these functions for a sign-in service such as Supabase or
// Firebase and load the exclusive content from that service.

const USERS_KEY = 'spiritual-adventure:demo-users'
const SESSION_KEY = 'spiritual-adventure:demo-session'

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

// Store a SHA-256 hash rather than the password itself.
async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

const normaliseEmail = (email) => email.trim().toLowerCase()

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJson(SESSION_KEY, null))

  const startSession = useCallback((nextUser) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }, [])

  const signUp = useCallback(
    async ({ name, email, password }) => {
      const key = normaliseEmail(email)
      const users = readJson(USERS_KEY, {})
      if (users[key]) {
        throw new Error('An account with this email already exists. Log in instead.')
      }
      users[key] = { name: name.trim(), passwordHash: await hashPassword(password) }
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
      startSession({ name: name.trim(), email: key })
    },
    [startSession],
  )

  const logIn = useCallback(
    async ({ email, password }) => {
      const key = normaliseEmail(email)
      const account = readJson(USERS_KEY, {})[key]
      if (!account || account.passwordHash !== (await hashPassword(password))) {
        throw new Error('That email and password don’t match an account.')
      }
      startSession({ name: account.name, email: key })
    },
    [startSession],
  )

  const logOut = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, signUp, logIn, logOut }), [user, signUp, logIn, logOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
