# FNB official website

FNB 官网介绍产品愿景、四个入口的产品构想、研发状态和公开研究。

## 本地开发与预览

```bash
npm ci
npm run dev
npm run build
npm run preview
```

首页内容位于 `src/main.jsx` 与 `src/components/`，样式位于 `src/styles.css`。四篇公开文章和文章样式位于 `public/`，Vite 会将它们原样复制到 `dist/`；首页另附《FNB 宣言》指向 `fnb-open` 的直达入口。

## 发布链路

截至 2026-12-06，本仓库的 GitHub Actions 构建 `main` 并将 `dist/` 发布到 `gh-pages`，GitHub Pages 从该分支根目录取站点文件。[Pages 工作流](.github/workflows/pages.yml)

生产域名 `www.fnbapp.net` 由 Cloudflare 的 `fnb-site` Worker 承接。当前 Worker 版本通过控制台上传 `dist/` 静态资源服务，未配置 Workers Builds 自动触发器。为避免 `gh-pages` 与生产 Worker 产物漂移，发布前建议校验本地 `dist/index.html` 与线上生产首页的 SHA-256 摘要是否一致，或后续切换至 Cloudflare Workers Builds 单轨自动部署：

```bash
shasum -a 256 dist/index.html
curl -fsSL https://www.fnbapp.net/ | shasum -a 256
```

`ndg.fnbapp.net` 由独立的 `ndg-official-site` Worker 承接。FNB 生产验收覆盖首页、四篇文章、关联样式与脚本、移动端导航，以及项目状态和公开项目链接。
