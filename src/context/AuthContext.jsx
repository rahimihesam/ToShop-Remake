import { createContext, useContext, useState } from 'react'
import { loadJSON, saveJSON } from '../lib/format'

// نسخهٔ نمایشی: حساب‌ها در مرورگر ذخیره می‌شوند؛ برای انتشار واقعی باید API و احراز هویت سمت سرور اضافه شود.
const AuthContext = createContext(null)
const USERS = 'toshop-users'
const SESSION = 'toshop-session'
const DEMO_ACCOUNTS = [
  { name: 'صاحب فروشگاه', email: 'owner@toshop.local', password: 'owner123', role: 'owner' },
  { name: 'مدیر فروشگاه', email: 'admin@toshop.local', password: 'admin123', role: 'admin' },
]
async function hash(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON(SESSION, null))
  const register = async ({ name, email, password }) => {
    const users = loadJSON(USERS, [])
    const mail = email.trim().toLowerCase()
    if (DEMO_ACCOUNTS.some((u) => u.email === mail) || users.some((u) => u.email === mail)) throw new Error('این ایمیل قبلا ثبت نام کرده است.')
    const account = { name: name.trim(), email: mail, password: await hash(mail + password), role: 'user' }
    users.push(account); saveJSON(USERS, users)
    const session = { name: account.name, email: account.email, role: 'user' }
    saveJSON(SESSION, session); setUser(session)
  }
  const login = async ({ email, password }) => {
    const mail = email.trim().toLowerCase()
    const demo = DEMO_ACCOUNTS.find((u) => u.email === mail && u.password === password)
    const users = loadJSON(USERS, [])
    let found = users.find((u) => u.email === mail)
    if (demo && !found) { found = { name: demo.name, email: demo.email, password: 'demo-account', role: demo.role }; users.push(found); saveJSON(USERS, users) }
    if (!demo && (!found || found.password !== (await hash(mail + password)))) throw new Error('ایمیل یا رمز عبور اشتباه است.')
    const account = demo ? { ...demo, ...found } : found
    const session = { name: account.name, email: account.email, role: account.role || 'user', phone: account.phone || '' }
    saveJSON(SESSION, session); setUser(session)
  }
  const updateProfile = async (updates) => {
    const session = { ...user, ...updates }
    saveJSON(SESSION, session); setUser(session)
    const users = loadJSON(USERS, [])
    saveJSON(USERS, users.map((u) => u.email === user.email ? { ...u, ...updates } : u))
  }
  const logout = () => { localStorage.removeItem(SESSION); setUser(null) }
  return <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
