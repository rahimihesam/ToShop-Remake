import { createContext, useContext, useState } from 'react'
import { loadJSON, saveJSON } from '../lib/format'

// Prototype auth only: browser localStorage is not a secure authentication/authorization system.
const AuthContext = createContext(null)
const USERS = 'toshop-users'
const SESSION = 'toshop-session'

function initialSession() {
  const session = loadJSON(SESSION, null)
  const users = loadJSON(USERS, [])
  if (users.length && !users.some((u) => u.role === 'owner')) {
    users[0] = { ...users[0], role: 'owner' }
    saveJSON(USERS, users)
    if (session?.email === users[0].email) return { ...session, role: 'owner' }
  }
  return session
}

async function hash(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(initialSession)

  const register = async ({ name, email, password }) => {
    const users = loadJSON(USERS, [])
    const mail = email.trim().toLowerCase()
    if (users.some((u) => u.email === mail)) throw new Error('این ایمیل قبلا ثبت نام کرده است.')
    // First account is the local demo store owner; later registrations are customers.
    const role = users.length === 0 ? 'owner' : 'customer'
    users.push({ name: name.trim(), email: mail, password: await hash(mail + password), role, createdAt: new Date().toISOString() })
    saveJSON(USERS, users)
    const session = { name: name.trim(), email: mail, role }
    saveJSON(SESSION, session)
    setUser(session)
  }

  const login = async ({ email, password }) => {
    const mail = email.trim().toLowerCase()
    const found = loadJSON(USERS, []).find((u) => u.email === mail)
    if (!found || found.password !== (await hash(mail + password))) throw new Error('ایمیل یا رمز عبور اشتباه است.')
    const session = { name: found.name, email: found.email, role: found.role || 'customer' }
    saveJSON(SESSION, session)
    setUser(session)
  }

  const updateProfile = ({ name }) => {
    if (!user) return
    const users = loadJSON(USERS, []).map((u) => u.email === user.email ? { ...u, name: name.trim() } : u)
    saveJSON(USERS, users)
    const session = { ...user, name: name.trim() }
    saveJSON(SESSION, session)
    setUser(session)
  }

  const updateUserRole = (email, role) => {
    const users = loadJSON(USERS, []).map((u) => u.email === email ? { ...u, role } : u)
    saveJSON(USERS, users)
  }

  const getUsers = () => loadJSON(USERS, []).map(({ password, ...u }) => u)
  const logout = () => { localStorage.removeItem(SESSION); setUser(null) }

  return <AuthContext.Provider value={{ user, register, login, logout, updateProfile, updateUserRole, getUsers }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
