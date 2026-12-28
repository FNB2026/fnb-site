<div dir="rtl">

# الموقع الرسمي لـ FNB (العربية)

[简体中文](../../README.md) | [English](./README.en.md) | [日本語](./README.ja.md) | **العربية**

يقدّم الموقع الرسمي لـ **FNB** رؤية المنتج، والمداخل الأربعة الأساسية (`Flow / Node / Block / Me`)، وحالة التطوير، والمقالات العامة، وتنزيلات المنصات المتعددة.

## التطوير والمعاينة محلياً

```bash
cd /Volumes/MacDev/fnb-site
npm ci
npm run dev
npm run build
npm run preview
```

يوجد محتوى الصفحة الرئيسية في `src/main.jsx` و`src/site-content.js` و`src/components/`، بينما تقع المقالات العامة في `public/articles/` والتجربة التفاعلية للهاتف في `public/demo/`.

## خط النشر المزدوج

- **الموقع العالمي (`www.fnbapp.net`)**: يُنشر عبر Wrangler CLI على Cloudflare Workers.
- **موقع البر الرئيسي للصين (`www.fnbapp.cn`)**: يُنشر عبر SSH المقيّد و`rsync` خلف Caddy.
- **GitHub Pages**: يُنشر على فرع `gh-pages`.

## التحقق بعد الإصدار

```bash
cd /Volumes/MacDev/fnb-site && node --test scripts/tests/*.test.mjs
cd /Volumes/MacDev/fnb-site && node scripts/smoke-check-release.mjs
cd /Volumes/MacDev/fnb && npm run release:preflight -- --strict --smoke
```

## خارطة التعدد اللغوي

- اللغتان `zh-Hans` و`en` متاحتان حالياً في `src/site-content.js`.
- يتبع التوسّع العالمي ملف `../fnb/docs/i18n/l10n-matrix.json` لـ 17 لغة تشمل اللغات من اليمين إلى اليسار (RTL) مثل العربية والفارسية والعبرية.

</div>
