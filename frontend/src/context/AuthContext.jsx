import { createContext, useContext, useState } from 'react'
import { getUser, logout as removeToken } from '../services/api'

const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

// Keeps the logged-in user available to every component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(getUser)

  function login(token) {
    localStorage.setItem('token', token)
    setUser(getUser())
  }
  function logout() {
    removeToken()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
