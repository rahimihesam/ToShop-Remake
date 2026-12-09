// تنها نقطهٔ دسترسی به داده‌ها. به جای بک‌اند، همه‌چیز از فایل‌های JSON در src/data می‌آید.
import productData from '../data/products.json'
import categoryData from '../data/categories.json'
import { loadJSON } from './format'

const products = loadJSON('toshop-product-overrides', productData)
const categories = loadJSON('toshop-category-overrides', categoryData)
import site from '../data/site.json'
import home from '../data/home.json'
import assemble from '../data/assemble.json'
import mag from '../data/mag.json'
import about from '../data/about.json'

export { categories, site, home, assemble, mag, about }

export const allProducts = products
export const shopProducts = products.filter((p) => !p.hidden && p.active !== false)

export const getProduct = (id) => products.find((p) => p.id === id && p.active !== false)
export const getByTag = (tag, limit) => {
  const list = shopProducts.filter((p) => p.tags.includes(tag))
  return limit ? list.slice(0, limit) : list
}
export const getRelated = (product, limit = 4) =>
  shopProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit)
export const getCategory = (id) => categories.find((c) => c.id === id)
