import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function HeroCarousel({ slides, interval = 5000 }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (n) => setI((n + slides.length) % slides.length)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), interval)
    return () => clearInterval(t)
  }, [paused, slides.length, interval])

  const arrow =
    'absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-yellow-800 shadow transition hover:bg-white'

  return (
    <section
      className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-slate-900 shadow-md lg:aspect-auto lg:h-full lg:min-h-96"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, n) => (
        <Link
          key={s.image}
          to={s.to}
          aria-hidden={n !== i}
          tabIndex={n === i ? 0 : -1}
          className={`absolute inset-0 transition-opacity duration-700 ${n === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <img src={s.image} alt={s.title} className="size-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-16 text-white">
            <h2 className="font-display text-3xl">{s.title}</h2>
            <p className="text-sm text-white/85">{s.text}</p>
          </div>
        </Link>
      ))}
      <button className={`${arrow} start-3`} onClick={() => go(i - 1)} aria-label="اسلاید قبلی">
        <Icon name="right" className="size-6" />
      </button>
      <button className={`${arrow} end-3`} onClick={() => go(i + 1)} aria-label="اسلاید بعدی">
        <Icon name="left" className="size-6" />
      </button>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {slides.map((s, n) => (
          <button
            key={s.image}
            onClick={() => setI(n)}
            aria-label={`اسلاید ${n + 1}`}
            className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  )
}
