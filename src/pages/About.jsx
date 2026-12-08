import Icon from '../components/Icon'
import { Container, SectionTitle } from '../components/ui'
import { about, site } from '../lib/data'

export default function About() {
  return (
    <>
      <section className="bg-yellow-700 py-16 text-white">
        <Container className="flex flex-col items-center gap-8 md:flex-row">
          <div className="flex-1">
            <h1 className="font-display text-4xl">درباره ی ما</h1>
            <p className="mt-4 max-w-2xl leading-8 text-yellow-50">{about.intro}</p>
          </div>
          <img src={site.logo} alt={site.name} className="h-40 rounded-3xl bg-white p-4" />
        </Container>
      </section>

      <Container className="py-14">
        <SectionTitle title="خدمات ما" text={about.servicesText} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.services.map((s) => (
            <div key={s.title} className="rounded-3xl bg-white px-6 py-10 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-yellow-100 text-yellow-700"><Icon name={s.icon} className="size-8" /></span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
            </div>
          ))}
        </div>
      </Container>

      <section className="bg-white py-14">
        <Container>
          <SectionTitle title="محصولات ما" text={about.productsText} />
        </Container>
      </section>
    </>
  )
}
