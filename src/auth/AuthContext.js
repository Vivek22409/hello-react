import { createContext } from 'react'

// Holds { user, signUp, logIn, logOut }. Provided by AuthProvider.
export const AuthContext = createContext(null)
