import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icon'
import { Container } from '../components/ui'
import { categories, shopProducts } from '../lib/data'
import { num } from '../lib/format'

const PAGE_SIZE = 9
const sorters = {
  default: null,
  cheap: (a, b) => a.price - b.price,
  expensive: (a, b) => b.price - a.price,
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || ''
  const sub = params.get('sub') || ''
  const q = (params.get('q') || '').trim()
  const sort = params.get('sort') || 'default'
  const page = Math.max(1, Number(params.get('page')) || 1)
  const [openCat, setOpenCat] = useState(cat)

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries({ page: '', ...patch }).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    setParams(next)
  }

  const filtered = useMemo(() => {
    let list = shopProducts.filter(
      (p) => (!cat || p.category === cat) && (!sub || p.sub === sub) && (!q || p.name.toLowerCase().includes(q.toLowerCase())),
    )
    if (sorters[sort]) list = [...list].sort(sorters[sort])
    return list
  }, [cat, sub, q, sort])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const catBtn = (active) =>
    `flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-start font-bold transition ${active ? 'bg-yellow-100 text-yellow-800' : 'hover:bg-slate-100'}`

  return (
    <Container className="grid gap-8 py-8 lg:grid-cols-4">
      <aside className="lg:col-span-1">
        <h1 className="mb-4 font-display text-2xl">دسته بندی ها</h1>
        <ul className="space-y-1 rounded-3xl bg-white p-3 shadow-sm">
          <li>
            <button className={catBtn(!cat)} onClick={() => update({ cat: '', sub: '' })}>همه محصولات</button>
          </li>
          {categories.map((c) => {
            const open = openCat === c.id
            return (
              <li key={c.id}>
                <button
                  className={catBtn(cat === c.id && !sub)}
                  aria-expanded={open}
                  onClick={() => {
                    setOpenCat(open ? '' : c.id)
                    update({ cat: c.id, sub: '' })
                  }}
                >
                  {c.name}
                  <Icon name="down" className={`size-4 transition ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <ul className="my-1 space-y-1 pe-2 ps-6">
                    {c.subs.map((s) => (
                      <li key={s}>
                        <button
                          onClick={() => update({ cat: c.id, sub: s })}
                          className={`w-full rounded-xl px-3 py-1.5 text-start text-sm transition ${sub === s && cat === c.id ? 'font-bold text-yellow-700' : 'text-slate-600 hover:text-yellow-700'}`}
                        >
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </aside>

      <section className="lg:col-span-3">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            {num(filtered.length)} محصول{q && <> برای «{q}»</>}
          </p>
          <label className="flex items-center gap-2 text-sm">
            مرتب‌سازی:
            <select
              value={sort}
              onChange={(e) => update({ sort: e.target.value === 'default' ? '' : e.target.value })}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-600/30"
            >
              <option value="default">پیش‌فرض</option>
              <option value="cheap">ارزان‌ترین</option>
              <option value="expensive">گران‌ترین</option>
            </select>
          </label>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center text-slate-500 shadow-sm">
            محصولی پیدا نشد. <Link to="/shop" className="font-bold text-yellow-700">دیدن همه محصولات</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {pages > 1 && (
          <nav className="mt-8 flex justify-center gap-2" aria-label="صفحه‌بندی">
            {Array.from({ length: pages }, (_, n) => n + 1).map((n) => (
              <button
                key={n}
                onClick={() => update({ page: n === 1 ? '' : String(n) })}
                aria-current={n === current ? 'page' : undefined}
                className={`grid size-10 place-items-center rounded-full font-bold transition ${n === current ? 'bg-yellow-700 text-white' : 'bg-white text-slate-700 shadow-sm hover:bg-yellow-50'}`}
              >
                {num(n)}
              </button>
            ))}
          </nav>
        )}
      </section>
    </Container>
  )
}
