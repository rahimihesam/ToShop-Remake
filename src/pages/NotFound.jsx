import { Button, Container } from '../components/ui'

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-display text-7xl text-yellow-700">۴۰۴</p>
      <h1 className="mt-4 text-2xl font-bold">صفحه‌ای که دنبالش بودید پیدا نشد</h1>
      <Button to="/" className="mt-8">بازگشت به خانه</Button>
    </Container>
  )
}
