# پورتفولیوی توحید رستمی

سایت پورتفولیوی تک‌صفحه‌ای، ساخته‌شده با **Next.js 16 + TypeScript + Tailwind CSS v4 + Framer Motion**.
دوزبانه (فارسی/انگلیسی) با دکمه سوییچ EN/FA، انیمیشن‌دار، و بر اساس پالت رنگی گرم قهوه‌ای/کهربایی که فرستادی.

---

## اجرای پروژه روی سیستم خودت

پیش‌نیاز: [Node.js](https://nodejs.org) نسخه ۲۰.۹ یا بالاتر.

```bash
# نصب پکیج‌ها
npm install

# اجرای نسخه توسعه (development)
npm run dev
```

بعد آدرس `http://localhost:3000` رو تو مرورگر باز کن.

برای ساخت نسخه نهایی و تست آن به‌صورت لوکال:

```bash
npm run build
npm run start
```

---

## ساختار پروژه (خلاصه)

```
app/                       صفحه اصلی، layout، فونت‌ها، favicon، تصویر Open Graph
components/                تمام بخش‌های سایت (Hero، About، Skills، Experience، ...)
lib/content.ts             تمام متن‌های EN/FA + اطلاعات تماس
lib/icon-map.tsx           نگاشت آیکون تکنولوژی‌ها (React، Vue، Python، ...)
public/                    فایل‌های استاتیک (از جمله عکس پروفایل)
```

---
