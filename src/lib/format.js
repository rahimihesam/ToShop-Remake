export const toman = (n) => `${Number(n).toLocaleString('fa-IR')} تومان`
export const num = (n) => Number(n).toLocaleString('fa-IR')
export const discountPercent = (price, oldPrice) =>
  oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0

export const loadJSON = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}
export const saveJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* حافظه پر یا غیرفعال است */
  }
}
