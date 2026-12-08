import { useState } from 'react'
import Icon from '../components/Icon'
import { Button, Container, Field } from '../components/ui'
import { site } from '../lib/data'
import { loadJSON, saveJSON } from '../lib/format'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    // بدون بک‌اند: پیام‌ها فقط در مرورگر ذخیره می‌شوند.
    saveJSON('toshop-messages', [...loadJSON('toshop-messages', []), { ...data, date: new Date().toISOString() }])
    e.currentTarget.reset()
    setSent(true)
  }

  return (
    <>
      <section className="bg-white py-12 text-center">
        <h1 className="font-display text-4xl">ارتباط با ما</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-500">نظر، پیشنهاد یا سوالی دارید؟ برای ما بنویسید.</p>
      </section>

      <Container className="grid gap-8 py-12 lg:grid-cols-3">
        <ul className="space-y-4 lg:col-span-1">
          {[
            ['pin', 'آدرس', site.address],
            ['phone', 'تلفن', site.phone],
            ['mail', 'ایمیل', site.email],
          ].map(([icon, label, value]) => (
            <li key={label} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow-100 text-yellow-700"><Icon name={icon} /></span>
              <div><p className="text-sm text-slate-500">{label}</p><p className="font-bold" dir="auto">{value}</p></div>
            </li>
          ))}
        </ul>

        <form onSubmit={submit} className="space-y-4 rounded-3xl bg-white p-6 shadow-sm lg:col-span-2">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="نام" name="name" required placeholder="نام" />
            <Field label="ایمیل" name="email" type="email" required placeholder="ایمیل" dir="ltr" />
          </div>
          <Field label="موضوع" name="subject" required placeholder="موضوع" />
          <Field label="پیام" name="message" as="textarea" rows={7} required placeholder="پیام" />
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-yellow-700" role="status">{sent && 'پیام شما ثبت شد. ممنون!'}</p>
            <Button type="submit">ارسال پیام</Button>
          </div>
        </form>
      </Container>
    </>
  )
}
