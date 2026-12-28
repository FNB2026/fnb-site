# FNB Official Website (English)

[简体中文](../../README.md) | **English** | [日本語](./README.ja.md) | [العربية](./README.ar.md)

The FNB official website introduces the product vision, the four core entries (`Flow / Node / Block / Me`), development status, public essays, and multi-platform downloads.

## Local Development & Preview

```bash
cd /Volumes/MacDev/fnb-site
npm ci
npm run dev
npm run build
npm run preview
```

Home page content lives in `src/main.jsx`, `src/site-content.js` (bilingual `zh` + `en` copy blocks), and `src/components/`. Styles live in `src/styles.css` and `src/styles-v2.css`. Five public essays live in `public/articles/`, and the 1:1 interactive mobile web demo lives in `public/demo/`. Vite copies them verbatim to `dist/`.

## Dual-Site Deployment Pipeline

The [Pages workflow](../../.github/workflows/pages.yml) runs Node 22 tests and builds once on `main`, then publishes the identical `dist/` artifact to three targets:

- **Global site (`www.fnbapp.net`)**: deployed to Cloudflare Workers via Wrangler CLI.
- **Mainland China site (`www.fnbapp.cn`)**: deployed via restricted SSH + `rsync` to `/var/www/fnb-releases/current` behind Caddy.
- **GitHub Pages (`gh-pages`)**: published on the existing branch.

## Release Verification

```bash
cd /Volumes/MacDev/fnb-site && node --test scripts/tests/*.test.mjs
cd /Volumes/MacDev/fnb-site && node scripts/smoke-check-release.mjs
cd /Volumes/MacDev/fnb && npm run release:preflight -- --strict --smoke
```

## Multilingual Roadmap

- `zh-Hans` and `en` are live in `src/site-content.js`.
- Global expansion follows `../fnb/docs/i18n/l10n-matrix.json` (17 target locales across CJK, Europe/Cyrillic, South/Southeast Asia, and Middle East RTL) with dynamic `<html lang dir>`, SEO `hreflang`, and script-matched open-source fonts.
