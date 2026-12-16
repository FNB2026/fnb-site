<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/fnb-lockup-ink.svg" />
    <img src="public/brand/fnb-lockup-paper.svg" alt="FNB · 简牍方章" width="520" />
  </picture>
</p>

# FNB official website

FNB 官网介绍产品愿景、四个入口的产品构想、研发状态和公开研究。

## 本地开发与预览

```bash
npm ci
npm run dev
npm run build
npm run preview
```

首页内容位于 `src/main.jsx` 与 `src/components/`，样式位于 `src/styles.css`。五篇公开文章和文章样式位于 `public/articles/`，移动端 1:1 在线体验位于 `public/demo/`，Vite 会将它们原样复制到 `dist/`。

## 发布链路

截至 2026-12-06，本仓库的 GitHub Actions 构建 `main` 并将 `dist/` 发布到 `gh-pages`，GitHub Pages 从该分支根目录取站点文件。[Pages 工作流](.github/workflows/pages.yml)

生产域名 `www.fnbapp.net` 由 Cloudflare 的 `fnb-site` Worker 承接，通过 Wrangler 部署 `dist/` 静态资源服务（未配置 Workers Builds 自动触发器）。凡主仓（`/Volumes/MacDev/fnb`）推进任一发布线（`node-launcher-v*` / `server-v*` / `mobile-v*` / `pocket-v*`），必须同步执行：**更新下载卡片版本号、更新日期（所有已上线终端在中英文双语卡片中均需写明）与包体大小 → `npm run build` → `git push origin main`（同步 `gh-pages`）→ `npx --yes wrangler@3 deploy --assets dist --name fnb-site --compatibility-date 2026-12-13`（发布 `www.fnbapp.net`）→ 校验 `dist/index.html` 与线上生产首页 SHA-256 一致**，并同步主仓 `deploy/cloudflare/download-router.js` 与 `deploy/cloudflare/deploy.sh`：

```bash
npm run build
git push origin main
npx --yes wrangler@3 deploy --assets dist --name fnb-site --compatibility-date 2026-12-13
shasum -a 256 dist/index.html
curl -fsSL https://www.fnbapp.net/ | shasum -a 256
```

`ndg.fnbapp.net` 由独立的 `ndg-official-site` Worker 承接。FNB 生产验收覆盖首页（桌面端与 `<=768px` 自动切换的独立移动端视图 `src/MobileApp.jsx`）、五篇文章、`/demo/` 在线交互体验、关联样式与脚本、移动端底部 Dock 导航，以及项目状态和公开项目链接。

## 后续规划备注

- **虚拟引擎演示接入（待排期）**：后续计划将主仓 `sim-studio` 虚拟仿真引擎的交互演示效果接入官网，用于在线体验关系与记忆演化过程。
- **日夜双态与敦煌图标增量同步（待排期）**：按主仓 `app/src/v2/theme.ts` 接入「砚台暖炭夜色」夜间主题与敦煌几何 Dock 图标。
