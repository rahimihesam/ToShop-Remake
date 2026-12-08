import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Field } from '../components/ui'
import { site } from '../lib/data'
import { useAuth } from '../context/AuthContext'

export default function Auth({ mode }) {
  const isLogin = mode === 'login'
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setError('')
    if (!isLogin && data.password !== data.confirm) return setError('رمز عبور و تکرار آن یکسان نیستند.')
    setBusy(true)
    try {
      await (isLogin ? login(data) : register(data))
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-[70vh] place-items-center px-4 py-12">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <div className="flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-yellow-600 to-amber-900 p-10 text-center text-white">
          <h2 className="font-display text-4xl">خوش آمدید</h2>
          <p className="text-yellow-50">
            {isLogin ? 'اگه حساب کاربری نداری، همین الان یکی بساز!' : 'اگه قبلا ثبت نام کردی میتونی از این قسمت وارد بشی.'}
          </p>
          <Button variant="outline" to={isLogin ? '/register' : '/login'} className="border-white text-white hover:bg-white hover:text-yellow-800">
            {isLogin ? 'ثبت نام کنید' : 'وارد شوید'}
          </Button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-10">
          <Link to="/" className="font-display text-2xl text-yellow-700">{site.name}</Link>
          <h1 className="text-xl font-bold">{isLogin ? 'وارد شوید' : 'ثبت نام در توشاپ'}</h1>
          {!isLogin && <Field label="نام" name="name" required autoComplete="name" />}
          <Field label="ایمیل" name="email" type="email" required autoComplete="email" dir="ltr" />
          <Field label="رمز عبور" name="password" type="password" required minLength={6} autoComplete={isLogin ? 'current-password' : 'new-password'} dir="ltr" />
          {!isLogin && <Field label="تکرار رمز عبور" name="confirm" type="password" required minLength={6} autoComplete="new-password" dir="ltr" />}
          {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
          <Button type="submit" className="w-full" disabled={busy}>{isLogin ? 'ورود' : 'ثبت نام'}</Button>
          {isLogin && <div className="rounded-xl bg-yellow-50 p-3 text-xs leading-6 text-slate-700"><b>حساب‌های آزمایشی پنل:</b><br/>Owner: owner@toshop.local / owner123<br/>Admin: admin@toshop.local / admin123</div>}
        </form>
      </div>
    </div>
  )
}
