import { useRef } from 'react'
import ProductCard from './ProductCard'
import Icon from './Icon'

export default function ProductRow({ products }) {
  const ref = useRef(null)
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  const btn =
    'absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-yellow-800 shadow-md hover:bg-yellow-50'
  return (
    <div className="relative">
      <button className={`${btn} -end-3`} onClick={() => scroll(1)} aria-label="قبلی">
        <Icon name="right" />
      </button>
      <button className={`${btn} -start-3`} onClick={() => scroll(-1)} aria-label="بعدی">
        <Icon name="left" />
      </button>
      <div ref={ref} className="flex snap-x gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none]">
        {products.map((p) => (
          <div key={p.id} className="w-56 shrink-0 snap-start md:w-64">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  )
}
