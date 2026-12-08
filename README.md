# توشاپ (React + Tailwind + JSON)

بازنویسی سایت ToShop با React. بک‌اند لاراول حذف شده و داده‌ها از فایل‌های JSON خوانده می‌شود. تمام استایل‌ها فقط با Tailwind CSS است.

## اجرا
```bash
npm install
npm run dev      # حالت توسعه
npm run build    # خروجی نهایی در dist/
```

## ساختار
```
public/images/        عکس‌ها (محصولات، آیکن قطعات، بازی‌ها، بنرها)
src/data/             «دیتابیس» سایت (فقط JSON)
  products.json       همه محصولات (قیمت، تخفیف، عکس، دسته، مشخصات)
  categories.json     دسته‌ها و زیردسته‌ها
  site.json           اطلاعات تماس، منو، روش‌های ارسال، کد تخفیف
  home.json           اسلایدها و بنرهای صفحه اصلی
  assemble.json       تنظیمات اسمبل هوشمند
  mag.json            مقاله، نظرات مشتریان، سوالات متداول
  about.json          متن درباره ما
src/lib/data.js       تنها نقطه دسترسی به JSON ها
src/context/          سبد خرید و کاربر (localStorage)
src/components/       Layout، کارت محصول، کاروسل و ...
src/pages/            Home, Shop, Product, Cart, Contact, About, Auth, Mag, Assemble
```

## نکته‌ها
- محصول جدید = یک آبجکت جدید در `products.json`. بقیه سایت (فروشگاه، جستجو، اسمبل، سبد) خودکار آپدیت می‌شود.
- `samplePrice: true` یعنی قیمت آن محصول در سایت قدیمی نبوده و نمونه است؛ قیمت واقعی را جایگزین کنید.
- سبد خرید، کاربران، سفارش‌ها، پیام‌های تماس و خبرنامه در `localStorage` مرورگر ذخیره می‌شوند. ثبت‌نام/ورود فقط نمایشی است و برای احراز هویت واقعی مناسب نیست.
- کد تخفیف آزمایشی: `TOSHOP10` (در `site.json`).
- فایل `src/index.css` فقط `@import "tailwindcss"` و تعریف فونت‌ها در `@theme` است؛ هیچ CSS دستی‌ای ندارد.
