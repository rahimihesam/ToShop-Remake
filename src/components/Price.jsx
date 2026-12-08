import { toman, discountPercent } from '../lib/format'

export default function Price({ product, size = 'md' }) {
  const off = discountPercent(product.price, product.oldPrice)
  const main = size === 'lg' ? 'text-2xl' : 'text-base'
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className={`${main} font-bold text-yellow-700`}>{toman(product.price)}</span>
      {product.oldPrice && (
        <>
          <span className="text-sm text-slate-400 line-through">{Number(product.oldPrice).toLocaleString('fa-IR')}</span>
          <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-600">
            {off.toLocaleString('fa-IR')}٪ تخفیف
          </span>
        </>
      )}
    </div>
  )
}
