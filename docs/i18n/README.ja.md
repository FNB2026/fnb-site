# FNB 公式サイト（日本語）

[简体中文](../../README.md) | [English](./README.en.md) | **日本語** | [العربية](./README.ar.md)

FNB 公式サイトでは、プロダクトのビジョン、4 つの主要入口（いま・つながり・記憶・マイ / `Flow / Node / Block / Me`）、開発状況、公開記事、および各プラットフォームのダウンロードを提供しています。

## ローカル開発・プレビュー

```bash
cd /Volumes/MacDev/fnb-site
npm ci
npm run dev
npm run build
npm run preview
```

トップページの構成は `src/main.jsx`、`src/site-content.js`（中国語・英語コンテンツ）、`src/components/` にあります。公開記事は `public/articles/`、1:1 モバイル Web デモは `public/demo/` に配置されています。

## デュアルサイト公開パイプライン

- **グローバルサイト（`www.fnbapp.net`）**: Wrangler CLI を用いて Cloudflare Workers へ公開。
- **中国本土サイト（`www.fnbapp.cn`）**: 制限付き SSH + `rsync` により Caddy 配下の `/var/www/fnb-releases/current` へ原子的に反映。
- **GitHub Pages**: `gh-pages` ブランチへ反映。

## リリース検証

```bash
cd /Volumes/MacDev/fnb-site && node --test scripts/tests/*.test.mjs
cd /Volumes/MacDev/fnb-site && node scripts/smoke-check-release.mjs
cd /Volumes/MacDev/fnb && npm run release:preflight -- --strict --smoke
```

## 多言語対応ロードマップ

- 現在 `src/site-content.js` にて `zh-Hans` と `en` が公開済みです。
- 今後は `../fnb/docs/i18n/l10n-matrix.json` に従い、17 言語（CJK・欧米／キリル・南／東南アジア・中東 RTL）へ順次拡大します。
