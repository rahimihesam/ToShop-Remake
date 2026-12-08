import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import Price from '../components/Price'
import ProductCard from '../components/ProductCard'
import { Button, Container, SectionTitle } from '../components/ui'
import { getCategory, getProduct, getRelated } from '../lib/data'
import { num } from '../lib/format'
import { useCart } from '../context/CartContext'
import NotFound from './NotFound'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { add } = useCart()
  const navigate = useNavigate()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product || product.hidden) return <NotFound />
  const category = getCategory(product.category)
  const related = getRelated(product)

  const addToCart = () => {
    add(product.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <Container className="py-8">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500" aria-label="مسیر">
        <Link to="/" className="hover:text-yellow-700">خانه</Link> /
        <Link to={`/shop?cat=${product.category}`} className="hover:text-yellow-700">{category?.name}</Link> /
        <span className="text-slate-800">{product.sub}</span>
      </nav>

      <div className="grid gap-8 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2">
        <div className="grid aspect-square place-items-center rounded-2xl bg-white p-4">
          <img src={product.image} alt={product.name} className="size-full object-contain" />
        </div>

        <div className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold leading-10 text-slate-900">{product.name}</h1>
          <Price product={product} size="lg" />
          {product.brand && (
            <p className="text-slate-600"><span className="font-bold text-slate-800">برند:</span> <bdi>{product.brand}</bdi></p>
          )}
          <p className="leading-8 text-slate-600">{product.description}</p>

          {product.specs?.length > 0 && (
            <div>
              <h2 className="mb-2 font-bold">مشخصات</h2>
              <dl className="divide-y divide-slate-100 rounded-2xl border border-slate-200 text-sm">
                {product.specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="font-medium" dir="auto">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="flex items-center gap-3">
            <span className="font-bold">تعداد:</span>
            <div className="flex items-center overflow-hidden rounded-full border border-slate-300">
              <button className="grid size-10 place-items-center hover:bg-slate-100" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="کم کردن">
                <Icon name="minus" className="size-4" />
              </button>
              <span className="w-10 text-center font-bold" aria-live="polite">{num(qty)}</span>
              <button className="grid size-10 place-items-center hover:bg-slate-100" onClick={() => setQty((q) => q + 1)} aria-label="زیاد کردن">
                <Icon name="plus" className="size-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button onClick={() => { add(product.id, qty); navigate('/cart') }}>خرید</Button>
            <Button variant="outline" onClick={addToCart}>
              <Icon name={added ? 'check' : 'cart'} className="size-4" />
              {added ? 'اضافه شد' : 'اضافه کردن به سبد خرید'}
            </Button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <SectionTitle title="محصولات مشابه" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </Container>
  )
}
