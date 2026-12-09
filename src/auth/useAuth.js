import { useContext } from 'react'
import { AuthContext } from './AuthContext.js'

// Returns { user, signUp, logIn, logOut }. `user` is null when logged out.
export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside <AuthProvider>')
  return auth
}
