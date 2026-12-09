import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import Icon from './Icon'
import { Container } from './ui'
import { site, categories } from '../lib/data'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { num } from '../lib/format'

function SearchDialog({ open, onClose }) {
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  const submit = (e) => {
    e.preventDefault()
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`)
    setQ('')
    onClose()
  }
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/70 p-4 pt-24 backdrop-blur-sm" onClick={onClose}>
      <form
        role="search"
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-2xl overflow-hidden rounded-full bg-white shadow-2xl"
      >
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جستجوی محصول..."
          aria-label="جستجو"
          className="flex-1 bg-transparent px-6 py-4 text-lg focus:outline-none"
        />
        <button className="bg-orange-600 px-6 text-white hover:bg-orange-700" aria-label="جستجو">
          <Icon name="search" />
        </button>
      </form>
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => localStorage.getItem('toshop-theme') === 'dark')
  const [searching, setSearching] = useState(false)
  const { count } = useCart()
  const { user, logout } = useAuth()
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('toshop-theme', dark ? 'dark' : 'light')
  }, [dark])

  const iconBtn = 'relative grid size-10 place-items-center rounded-full text-slate-700 transition hover:bg-orange-50 hover:text-orange-700'

  return (
    <header className="sticky top-0 z-40 rounded-b-3xl bg-white/95 shadow-md backdrop-blur print:hidden">
      <Container className="flex h-16 items-center gap-4">
        <Link to="/" className="font-display text-3xl text-orange-600">
          {site.name}
        </Link>

        <nav
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-1 rounded-b-3xl bg-white p-4 shadow-md lg:static lg:flex lg:flex-1 lg:flex-row lg:justify-center lg:gap-2 lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {site.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
                  isActive ? 'bg-orange-100 text-orange-800' : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <Icon name={item.icon} className="size-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1 lg:ms-0">
          <Link to="/contact" className={iconBtn} aria-label="تماس با ما">
            <Icon name="phone" />
          </Link>
          <button className={iconBtn} onClick={() => setDark((value) => !value)} aria-label={dark ? 'فعال‌کردن حالت روشن' : 'فعال‌کردن حالت تاریک'} title={dark ? 'حالت روشن' : 'حالت تاریک'}>
            {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button className={iconBtn} onClick={() => setSearching(true)} aria-label="جستجو">
            <Icon name="search" />
          </button>
          <Link to="/cart" className={iconBtn} aria-label="سبد خرید">
            <Icon name="cart" />
            {count > 0 && (
              <span className="absolute -end-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
                {num(count)}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className={iconBtn} title={`داشبورد (${user.name})`} aria-label="داشبورد"><Icon name="user" /></Link>
              <button className={iconBtn} onClick={logout} title={`خروج (${user.name})`} aria-label="خروج"><Icon name="logout" /></button>
            </>
          ) : (
            <Link to="/login" className={iconBtn} aria-label="ورود / ثبت نام">
              <Icon name="user" />
            </Link>
          )}
          <button className={`${iconBtn} lg:hidden`} onClick={() => setOpen((o) => !o)} aria-label="منو" aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </Container>
      <SearchDialog open={searching} onClose={() => setSearching(false)} />
    </header>
  )
}

function Footer() {
  const col = 'mb-4 border-b border-white/20 pb-3 font-display text-2xl'
  const link = 'text-slate-300 transition hover:text-white'
  return (
    <footer className="mt-16 rounded-t-3xl bg-slate-900 text-slate-200 print:hidden">
      <Container className="grid gap-8 py-12 md:grid-cols-3">
        <div>
          <h2 className={`${col} text-orange-400`}>{site.name}</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><Icon name="pin" className="mt-0.5 size-4 shrink-0" />{site.address}</li>
            <li className="flex gap-2"><Icon name="phone" className="size-4 shrink-0" /><a className={link} href={`tel:${site.phone.replace(/\s/g, '')}`} dir="ltr">{site.phone}</a></li>
            <li className="flex gap-2"><Icon name="mail" className="size-4 shrink-0" /><a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
        <div>
          <h2 className={col}>محصولات</h2>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}><Link className={link} to={`/shop?cat=${c.id}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={col}>دسترسی سریع</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className={link} to="/">خانه</Link></li>
            <li><Link className={link} to="/shop">تمام دسته بندی ها</Link></li>
            <li><Link className={link} to="/about">درباره ی ما</Link></li>
            <li><Link className={link} to="/contact">ارتباط با ما</Link></li>
            <li><Link className={link} to="/mag">سوالات متداول</Link></li>
          </ul>
        </div>
      </Container>
      <div className="bg-black py-4 text-center text-sm text-slate-400">{site.copyright}</div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)

    const main = document.querySelector('.app-shell main')
    if (!main) return

    const cardSelector = [
      'article',
      '.dashboard-card',
      '.rounded-3xl.shadow-md',
      '.rounded-2xl.shadow-sm',
      '.rounded-3xl.border',
      '.rounded-2xl.border',
      '[class*="card"]',
    ].join(',')

    let frame = 0
    const animateCards = () => {
      const cards = [...main.querySelectorAll(cardSelector)].filter((element) => {
        // Avoid animating nested elements already contained by another detected card.
        return !element.parentElement?.closest('.card-enter')
      })
      cards.forEach((card, index) => {
        card.classList.remove('card-enter')
        card.style.animationDelay = `${Math.min(index, 8) * 65}ms`
        // Re-add on the next frame so the entrance also runs after client-side navigation.
        requestAnimationFrame(() => card.classList.add('card-enter'))
      })
    }

    frame = requestAnimationFrame(animateCards)
    const observer = new MutationObserver(() => {
      // Catch cards rendered asynchronously or after conditional UI updates.
      const newCards = [...main.querySelectorAll(`${cardSelector}:not(.card-enter)`)]
      newCards.forEach((card, index) => {
        card.style.animationDelay = `${Math.min(index, 8) * 65}ms`
        requestAnimationFrame(() => card.classList.add('card-enter'))
      })
    })
    observer.observe(main, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [pathname])
  return (
    <div className="app-shell flex min-h-screen flex-col bg-slate-50 font-sans text-slate-800">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
