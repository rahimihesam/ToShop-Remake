import { Link } from 'react-router-dom'
import Icon from './Icon'
import Price from './Price'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { add } = useCart()
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/product/${product.slug}`} className="block aspect-square overflow-hidden bg-white p-4">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="size-full object-contain transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Link
          to={`/product/${product.slug}`}
          className="line-clamp-2 min-h-12 text-sm font-bold leading-6 text-slate-800 hover:text-yellow-700"
        >
          {product.name}
        </Link>
        <Price product={product} />
        <button
          onClick={() => add(product.id)}
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-yellow-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-yellow-800"
        >
          <Icon name="cart" className="size-4" />
          افزودن به سبد
        </button>
      </div>
    </article>
  )
}
