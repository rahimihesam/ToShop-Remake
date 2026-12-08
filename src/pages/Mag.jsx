import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import ProductRow from '../components/ProductRow'
import { Button, Container, Field, SectionTitle } from '../components/ui'
import { getProduct, mag, shopProducts, site } from '../lib/data'
import { loadJSON, saveJSON } from '../lib/format'

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {mag.faq.map((item, n) => {
        const isOpen = open === n
        return (
          <div key={item.q} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <button
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-bold"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : n)}
            >
              {item.q}
              <Icon name="down" className={`size-5 shrink-0 transition ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <p className="px-5 pb-5 leading-8 text-slate-600">{item.a}</p>}
          </div>
        )
      })}
    </div>
  )
}

export default function Mag() {
  const { review } = mag
  const reviewed = getProduct(review.productId)
  const [subscribed, setSubscribed] = useState(false)

  const subscribe = (e) => {
    e.preventDefault()
    const email = new FormData(e.currentTarget).get('email')
    saveJSON('toshop-newsletter', [...new Set([...loadJSON('toshop-newsletter', []), email])])
    e.currentTarget.reset()
    setSubscribed(true)
  }

  return (
    <>
      <section className="bg-slate-900 py-12 text-white">
        <Container>
          <p className="font-display text-xl text-yellow-400">{site.name} مگ</p>
          <h1 className="mt-2 font-display text-4xl">{review.title}</h1>
        </Container>
      </section>

      <Container className="grid items-center gap-8 py-12 md:grid-cols-3">
        <div className="space-y-4 leading-9 text-slate-700 md:col-span-2">
          {review.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          {reviewed && <Button to={`/product/${reviewed.slug}`}>مشاهده محصول</Button>}
        </div>
        <img src={review.image} alt={review.title} className="rounded-3xl bg-black" />
      </Container>

      <section className="py-10">
        <Container>
          <SectionTitle title="پیشنهاد توشاپ" />
          <ProductRow products={shopProducts.filter((p) => p.oldPrice)} />
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <ul className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {mag.badges.map((b) => (
              <li key={b} className="rounded-2xl bg-yellow-700 px-4 py-5 text-center font-bold text-white">{b}</li>
            ))}
          </ul>
          <SectionTitle title="امکانات و خدمات توشاپ" text="کامپیوترت رو بساز! کافیه هرجایی که گیر کردی با ما تماس بگیری." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mag.features.map((f) => (
              <div key={f.title} className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow-100 text-yellow-700"><Icon name={f.icon} /></span>
                <div><h3 className="font-bold">{f.title}</h3><p className="mt-1 text-sm leading-7 text-slate-600">{f.text}</p></div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <SectionTitle title="نظرات مشتریان" text="نظر مشتریان در مورد توشاپ" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mag.testimonials.map((t) => (
              <figure key={t.name} className="rounded-3xl bg-white p-6 shadow-sm">
                <blockquote className="leading-8 text-slate-700">{t.text}</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <img src={t.avatar} alt="" className="size-12 rounded-full object-cover" />
                  <div><p className="font-bold">{t.name}</p><p className="text-xs text-slate-500">{t.date}</p></div>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <SectionTitle title="سوالات متداول" />
          <Faq />
        </Container>
      </section>

      <Container className="py-12">
        <form onSubmit={subscribe} className="mx-auto max-w-2xl rounded-3xl bg-yellow-700 p-8 text-center text-white">
          <h2 className="font-display text-3xl">عضویت در خبرنامه</h2>
          <p className="mt-2 text-yellow-50">با عضویت در خبرنامه توشاپ، از آخرین اخبار و تخفیفات مطلع شوید.</p>
          <div className="mt-6 flex gap-2">
            <input name="email" type="email" required placeholder="ایمیل شما" aria-label="ایمیل" dir="ltr" className="min-w-0 flex-1 rounded-full px-5 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-white" />
            <Button variant="dark" type="submit">مشترک شوید</Button>
          </div>
          {subscribed && <p className="mt-3 text-sm" role="status">عضویت شما ثبت شد.</p>}
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          سوال دیگری دارید؟ <Link to="/contact" className="font-bold text-yellow-700">با ما تماس بگیرید</Link>
        </p>
      </Container>
    </>
  )
}
