import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import { Button, Container, Field, SectionTitle } from '../components/ui'
import { assemble, getProduct, shopProducts } from '../lib/data'
import { loadJSON, num, saveJSON, toman } from '../lib/format'
import { useCart } from '../context/CartContext'

function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/70 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl">{title}</h2>
          <button onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-slate-100" aria-label="بستن"><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

function PickCard({ product, selected, onClick, label = 'انتخاب' }) {
  return (
    <div className={`flex flex-col rounded-2xl border-2 p-3 text-center transition ${selected ? 'border-yellow-600 bg-yellow-50' : 'border-slate-200'}`}>
      <img src={product.image} alt="" className="mx-auto aspect-square w-full object-contain" />
      <p className="mt-2 line-clamp-2 min-h-12 text-sm font-bold">{product.name}</p>
      <p className="my-2 text-sm text-yellow-700">{toman(product.price)}</p>
      <Button className="mt-auto" variant={selected ? 'primary' : 'outline'} onClick={onClick}>{selected ? 'انتخاب شد' : label}</Button>
    </div>
  )
}

export default function Assemble() {
  const { addMany } = useCart()
  const navigate = useNavigate()
  const [picks, setPicks] = useState({})
  const [gameIds, setGameIds] = useState([])
  const [withService, setWithService] = useState(false)
  const [modal, setModal] = useState(null) // slot key | 'games'
  const [sent, setSent] = useState(false)

  const service = getProduct(assemble.serviceId)
  const games = assemble.gameIds.map(getProduct)

  const total = useMemo(() => {
    const parts = Object.values(picks).reduce((s, id) => s + getProduct(id).price, 0)
    const g = gameIds.reduce((s, id) => s + getProduct(id).price, 0)
    return parts + g + (withService ? service.price : 0)
  }, [picks, gameIds, withService, service.price])

  const ids = [...Object.values(picks), ...gameIds, ...(withService ? [service.id] : [])]
  const slot = assemble.slots.find((s) => s.key === modal)

  const toggleGame = (id) => setGameIds((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]))

  const submitConsult = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    saveJSON('toshop-consults', [...loadJSON('toshop-consults', []), { ...data, date: new Date().toISOString() }])
    e.currentTarget.reset()
    setSent(true)
  }

  return (
    <>
      <section className="bg-slate-900 py-14 text-center text-white">
        <Container>
          <h1 className="font-display text-4xl">سیستم اسمبل هوشمند قطعات کامپیوتر توشاپ</h1>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-300">
            با انتخاب و خرید قطعات کامپیوتر، به راحتی آب خوردن سیستم خودتو اسمبل کن! تازه میتونی از خدمات اسمبل توشاپ استفاده کنی و حتی بازی های مورد علاقتو انتخاب کنی تا سیستمت رو آماده تحویل بگیری!
          </p>
        </Container>
      </section>

      <Container className="py-12">
        <section className="mb-14 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="font-display text-2xl">مشاوره خرید قطعات کامپیوتر نیاز دارید؟</h2>
          <p className="mt-2 leading-8 text-slate-600">
            برای دریافت مشاوره اسمبل کامپیوتر، کارشناسان توشاپ همه روزه در خدمت شما هستند. پس از تکمیل فرم مشاوره، لیست قطعات پیشنهادی متناسب با بودجه وارد شده به ایمیل شما ارسال خواهد شد. پس از آن ظرف مدت ۲ ساعت کارشناسان ما با شما تماس خواهند گرفت.
          </p>
          <form onSubmit={submitConsult} className="mt-5 grid gap-4 md:grid-cols-4 md:items-end">
            <Field label="نوع سیستم درخواستی" name="type" as="select" required>
              {assemble.systemTypes.map((t) => <option key={t}>{t}</option>)}
            </Field>
            <Field label="بودجه (تومان)" name="budget" type="number" min="0" required dir="ltr" />
            <Field label="ایمیل" name="email" type="email" required dir="ltr" />
            <Button type="submit">ارسال فرم مشاوره</Button>
          </form>
          {sent && <p className="mt-3 text-sm text-yellow-700" role="status">فرم مشاوره ثبت شد.</p>}
        </section>

        <SectionTitle title="انتخاب قطعات کامپیوتر" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {assemble.slots.map((s) => {
            const picked = picks[s.key] && getProduct(picks[s.key])
            return (
              <div key={s.key} className={`rounded-3xl border-2 bg-white p-4 text-center shadow-sm transition ${picked ? 'border-yellow-600' : 'border-transparent'}`}>
                <button onClick={() => setModal(s.key)} className="block w-full" aria-label={`انتخاب ${s.label}`}>
                  <img src={picked ? picked.image : s.icon} alt="" className={`mx-auto size-24 object-contain ${picked ? '' : 'opacity-80'}`} />
                  <h3 className="mt-2 font-bold">{s.label}</h3>
                  <p className="mt-1 min-h-10 text-sm text-slate-500">{picked ? picked.name : 'هیچ محصولی انتخاب نشده است'}</p>
                </button>
                <p className="mt-1 font-bold text-yellow-700">{toman(picked ? picked.price : 0)}</p>
                {picked && (
                  <button onClick={() => setPicks(({ [s.key]: _, ...rest }) => rest)} className="mt-1 text-sm text-red-600 hover:underline">حذف</button>
                )}
              </div>
            )
          })}
          <div className={`rounded-3xl border-2 bg-white p-4 text-center shadow-sm ${gameIds.length ? 'border-yellow-600' : 'border-transparent'}`}>
            <button onClick={() => setModal('games')} className="block w-full" aria-label="انتخاب بازی">
              <img src="/images/slots/gamepad.png" alt="" className="mx-auto size-24 object-contain" />
              <h3 className="mt-2 font-bold">بازی ها</h3>
              <p className="mt-1 min-h-10 text-sm text-slate-500">{gameIds.length ? `${num(gameIds.length)} بازی انتخاب شده` : 'هیچ بازی انتخاب نشده است'}</p>
            </button>
          </div>
        </div>

        <section className="mt-10 grid gap-6 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-2xl">خدمات توشاپ</h2>
            <label className="mt-3 flex cursor-pointer items-center gap-3">
              <input type="checkbox" className="size-5 accent-yellow-700" checked={withService} onChange={(e) => setWithService(e.target.checked)} />
              <span>اسمبل و نصب ویندوز و درایورها — <b>{toman(service.price)}</b></span>
            </label>
          </div>
          <div className="text-center md:text-end">
            <p className="text-slate-500">قیمت سیستم شما تا این لحظه</p>
            <p className="my-2 text-3xl font-bold text-yellow-700" aria-live="polite">{toman(total)}</p>
            <Button disabled={!ids.length} onClick={() => { addMany(ids); navigate('/cart') }}>افزودن به سبد خرید</Button>
          </div>
        </section>
      </Container>

      {slot && (
        <Modal title={`لطفا ${slot.label} را انتخاب کنید`} onClose={() => setModal(null)}>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {shopProducts.filter((p) => p.sub === slot.sub).map((p) => (
              <PickCard key={p.id} product={p} selected={picks[slot.key] === p.id} onClick={() => { setPicks((x) => ({ ...x, [slot.key]: p.id })); setModal(null) }} />
            ))}
          </div>
        </Modal>
      )}
      {modal === 'games' && (
        <Modal title="لطفا بازی های مدنظر را انتخاب کنید" onClose={() => setModal(null)}>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {games.map((g) => (
              <PickCard key={g.id} product={g} selected={gameIds.includes(g.id)} onClick={() => toggleGame(g.id)} />
            ))}
          </div>
          <div className="mt-6 text-end"><Button variant="dark" onClick={() => setModal(null)}>بستن</Button></div>
        </Modal>
      )}
    </>
  )
}
