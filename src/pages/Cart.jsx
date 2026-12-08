import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import { Button, Container, Field } from '../components/ui'
import { site } from '../lib/data'
import { loadJSON, num, saveJSON, toman } from '../lib/format'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Cart() {
  const { items, subtotal, count, setQty, remove, clear } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [shippingId, setShippingId] = useState(site.shipping[0].id)
  const [codeInput, setCodeInput] = useState('')
  const [coupon, setCoupon] = useState(null)
  const [codeError, setCodeError] = useState('')
  const [orderId, setOrderId] = useState(null)

  const shipping = site.shipping.find((s) => s.id === shippingId)
  const discount = coupon ? Math.round((subtotal * coupon.percent) / 100) : 0
  const total = subtotal - discount + shipping.price

  const applyCode = (e) => {
    e.preventDefault()
    const managed = loadJSON('toshop-coupons', []).find((c) => c.active && c.uses > 0 && c.code.toLowerCase() === codeInput.trim().toLowerCase())
    const found = managed || site.discountCodes.find((c) => c.code.toLowerCase() === codeInput.trim().toLowerCase())
    setCoupon(found || null)
    setCodeError(found ? '' : 'کد تخفیف معتبر نیست.')
  }

  const checkout = () => {
    if (!user) return navigate('/login')
    const id = Date.now().toString().slice(-8)
    const order = { id: `TS-${id}`, email: user.email, customer: user.name, items: items.map((l) => ({ id: l.id, qty: l.qty })), itemsCount: count, total, shipping: shippingId, status: 'در حال پردازش', date: new Date().toISOString(), coupon: coupon?.code || null }
    if (coupon?.id) saveJSON('toshop-coupons', loadJSON('toshop-coupons', []).map((c) => c.id === coupon.id ? { ...c, uses: Math.max(0, c.uses - 1) } : c))
    saveJSON('toshop-orders', [...loadJSON('toshop-orders', []), order])
    clear()
    setOrderId(id)
  }

  if (orderId)
    return (
      <Container className="py-20 text-center">
        <div className="mx-auto max-w-md rounded-3xl bg-white p-10 shadow-sm">
          <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-yellow-100 text-yellow-700"><Icon name="check" className="size-8" /></div>
          <h1 className="font-display text-3xl">سفارش شما ثبت شد</h1>
          <p className="mt-2 text-slate-500">شماره سفارش: <bdi>{num(orderId)}</bdi></p>
          <Button to="/" className="mt-6">بازگشت به فروشگاه</Button>
        </div>
      </Container>
    )

  if (items.length === 0)
    return (
      <Container className="py-20 text-center">
        <h1 className="font-display text-3xl">سبد خرید شما خالی است</h1>
        <Button to="/shop" className="mt-6">رفتن به فروشگاه</Button>
      </Container>
    )

  return (
    <Container className="py-8">
      <h1 className="mb-6 font-display text-3xl">سبد خرید <span className="text-lg text-slate-500">({num(count)} عدد)</span></h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <ul className="space-y-4 lg:col-span-2">
          {items.map(({ id, qty, product }) => (
            <li key={id} className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm">
              <img src={product.image} alt="" className="size-20 rounded-2xl bg-white object-contain" />
              <div className="min-w-0 flex-1">
                <Link to={product.hidden ? '/assemble' : `/product/${product.slug}`} className="line-clamp-2 font-bold hover:text-yellow-700">{product.name}</Link>
                <p className="mt-1 text-sm text-slate-500">{toman(product.price)}</p>
              </div>
              <div className="flex items-center overflow-hidden rounded-full border border-slate-300 print:hidden">
                <button className="grid size-9 place-items-center hover:bg-slate-100" onClick={() => setQty(id, qty - 1)} aria-label="کم کردن"><Icon name="minus" className="size-4" /></button>
                <span className="w-8 text-center font-bold">{num(qty)}</span>
                <button className="grid size-9 place-items-center hover:bg-slate-100" onClick={() => setQty(id, qty + 1)} aria-label="زیاد کردن"><Icon name="plus" className="size-4" /></button>
              </div>
              <span className="hidden w-36 text-end font-bold sm:block">{toman(product.price * qty)}</span>
              <button className="grid size-9 place-items-center rounded-full text-red-600 hover:bg-red-50 print:hidden" onClick={() => remove(id)} aria-label="حذف"><Icon name="trash" className="size-4" /></button>
            </li>
          ))}
        </ul>

        <aside className="h-fit space-y-5 rounded-3xl bg-white p-6 shadow-sm">
          <fieldset>
            <legend className="mb-2 font-bold">نحوه ارسال</legend>
            <div className="space-y-2 print:hidden">
              {site.shipping.map((s) => (
                <label key={s.id} className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 has-[:checked]:border-yellow-600 has-[:checked]:bg-yellow-50">
                  <span className="flex items-center gap-2">
                    <input type="radio" name="shipping" className="accent-yellow-700" checked={shippingId === s.id} onChange={() => setShippingId(s.id)} />
                    {s.label}
                  </span>
                  {s.price > 0 && <span className="text-sm">{toman(s.price)}</span>}
                </label>
              ))}
            </div>
            <p className="hidden print:block">{shipping.label}</p>
          </fieldset>

          <form onSubmit={applyCode} className="flex items-end gap-2 print:hidden">
            <Field label="کد تخفیف" className="flex-1" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="کد تخفیف را وارد کنید" dir="ltr" />
            <Button variant="dark" type="submit">اعمال</Button>
          </form>
          {codeError && <p className="text-sm text-red-600">{codeError}</p>}

          <dl className="space-y-2 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between"><dt>جمع کالاها</dt><dd>{toman(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-yellow-700"><dt>تخفیف ({num(coupon.percent)}٪)</dt><dd>- {toman(discount)}</dd></div>}
            <div className="flex justify-between"><dt>هزینه ارسال</dt><dd>{shipping.price ? toman(shipping.price) : 'رایگان'}</dd></div>
            <div className="flex justify-between border-t border-slate-100 pt-3 text-lg font-bold"><dt>جمع کل</dt><dd className="text-yellow-700">{toman(total)}</dd></div>
          </dl>

          <div className="flex flex-col gap-2 print:hidden">
            <Button onClick={checkout}>تکمیل خرید</Button>
            <Button variant="outline" onClick={() => window.print()}><Icon name="print" className="size-4" />چاپ فاکتور</Button>
            <Button variant="ghost" to="/shop">ادامه خرید</Button>
          </div>
        </aside>
      </div>
    </Container>
  )
}
