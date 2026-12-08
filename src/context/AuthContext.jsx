import { createContext, useContext, useState } from 'react'
import { loadJSON, saveJSON } from '../lib/format'

// توجه: چون بک‌اندی وجود ندارد، کاربران فقط در localStorage همین مرورگر ذخیره می‌شوند.
// این بخش نمایشی است و برای احراز هویت واقعی مناسب نیست.
const AuthContext = createContext(null)
const USERS = 'toshop-users'
const SESSION = 'toshop-session'

async function hash(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON(SESSION, null))

  const register = async ({ name, email, password }) => {
    const users = loadJSON(USERS, [])
    const mail = email.trim().toLowerCase()
    if (users.some((u) => u.email === mail)) throw new Error('این ایمیل قبلا ثبت نام کرده است.')
    users.push({ name: name.trim(), email: mail, password: await hash(mail + password) })
    saveJSON(USERS, users)
    const session = { name: name.trim(), email: mail }
    saveJSON(SESSION, session)
    setUser(session)
  }

  const login = async ({ email, password }) => {
    const mail = email.trim().toLowerCase()
    const found = loadJSON(USERS, []).find((u) => u.email === mail)
    if (!found || found.password !== (await hash(mail + password)))
      throw new Error('ایمیل یا رمز عبور اشتباه است.')
    const session = { name: found.name, email: found.email }
    saveJSON(SESSION, session)
    setUser(session)
  }

  const logout = () => {
    localStorage.removeItem(SESSION)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
