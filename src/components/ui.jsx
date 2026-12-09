import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
const variants = {
  primary: 'bg-orange-600 text-white hover:bg-orange-700',
  outline: 'border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white',
  dark: 'bg-slate-900 text-white hover:bg-slate-700',
  ghost: 'text-slate-700 hover:bg-slate-100',
  danger: 'text-red-600 hover:bg-red-50',
}

export function Button({ variant = 'primary', to, className = '', ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`
  return to ? <Link to={to} className={cls} {...props} /> : <button className={cls} {...props} />
}

export const Container = ({ className = '', ...props }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 ${className}`} {...props} />
)

export const SectionTitle = ({ title, text }) => (
  <div className="mx-auto mb-8 max-w-xl text-center">
    <h2 className="font-display text-3xl text-slate-900 md:text-4xl">{title}</h2>
    {text && <p className="mt-2 text-slate-500">{text}</p>}
  </div>
)

export const Field = ({ label, className = '', as: Tag = 'input', ...props }) => (
  <label className={`block text-sm font-medium text-slate-700 ${className}`}>
    {label}
    <Tag
      className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
      {...props}
    />
  </label>
)

export const GradientCard = ({ title, text, color, to }) => {
  const inner = (
    <div className={`flex h-full min-h-40 flex-col justify-end rounded-3xl bg-gradient-to-br ${color} p-6 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl`}>
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="mt-1 text-sm text-white/85">{text}</p>
    </div>
  )
  return to ? <Link to={to} className="block h-full">{inner}</Link> : inner
}
