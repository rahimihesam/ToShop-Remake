import { Link } from 'react-router-dom'
import HeroCarousel from '../components/HeroCarousel'
import ProductRow from '../components/ProductRow'
import ProductCard from '../components/ProductCard'
import { Container, GradientCard, SectionTitle } from '../components/ui'
import { categories, getByTag, home, shopProducts } from '../lib/data'

function ProductSection({ title, products }) {
  if (!products.length) return null
  return (
    <section className="py-10">
      <Container>
        <SectionTitle title={title} />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  const offers = shopProducts.filter((p) => p.oldPrice)
  return (
    <>
      <Container className="grid gap-4 pt-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <HeroCarousel slides={home.heroSlides} />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          {home.sideBanners.map((b) => (
            <GradientCard key={b.title} {...b} />
          ))}
        </div>
      </Container>

      <section className="py-10">
        <Container>
          <SectionTitle title="پیشنهاد توشاپ" />
          <ProductRow products={offers} />
        </Container>
      </section>

      <Container className="grid gap-4 md:grid-cols-2">
        {home.promos[0].map((b) => (
          <GradientCard key={b.title} {...b} />
        ))}
      </Container>

      <section className="py-14">
        <Container>
          <SectionTitle title="دسته بندی ها" />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {categories.map((c) => (
              <Link key={c.id} to={`/shop?cat=${c.id}`} className="group flex flex-col items-center gap-4 text-center">
                <span className="grid aspect-square w-full place-items-center overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition group-hover:-translate-y-1 group-hover:shadow-lg">
                  <img src={c.image} alt="" className="size-full object-contain" />
                </span>
                <span className="rounded-full bg-yellow-700 px-6 py-2 text-sm font-bold text-white transition group-hover:bg-yellow-800">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Container className="grid gap-4 md:grid-cols-2">
        {home.promos[1].map((b) => (
          <GradientCard key={b.title} {...b} />
        ))}
      </Container>

      <ProductSection title="پر فروشترین ها" products={getByTag('popular', 4)} />
      <ProductSection title="پر طرفدارترین ها" products={getByTag('fav', 4)} />
      <ProductSection title="تخفیف داره" products={getByTag('offer', 4)} />
    </>
  )
}
