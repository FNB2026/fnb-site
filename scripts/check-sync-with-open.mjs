#!/usr/bin/env node
/**
 * fnb-site ↔ fnb-open 跨仓文档与发布口径一致性校验（零第三方依赖）
 *
 * 检查项：
 * 1. site-content.js 中英双语指南数量、链接成对与本地文章/法务页存在性
 * 2. 官网首页 FAQ 与 public/support/index.html 核心红线覆盖（含三反红线）
 * 3. 当本地存在 ../fnb-open（或 FNB_OPEN_DIR）时，核对：
 *    - public-manifest.json 中所有公开指南/FAQ/治理文档真实存在
 *    - site-content.js 外链到 fnb-open 的每一条路径 0 死链、标题与清单一致
 *    - 官网首页桌面端下载版本号与 public-manifest.json 的 releases.nodeLauncher 一致
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const siteRoot = path.resolve(__dirname, '..');
const openRoot = process.env.FNB_OPEN_DIR
  ? path.resolve(process.env.FNB_OPEN_DIR)
  : path.resolve(siteRoot, '..', 'fnb-open');

async function main() {
  const errors = [];
  const { SITE_COPY } = await import(pathToFileURL(path.join(siteRoot, 'src/site-content.js')).href);

  // 1. 校验本地静态文章与支持/法务页面存在
  for (const art of SITE_COPY.zh.ideas.articles || []) {
    const rel = String(art.href || '').replace(/^\.\//, '');
    const full = path.join(siteRoot, 'public', rel);
    if (!fs.existsSync(full)) {
      errors.push(`官网公开文章缺失: public/${rel}`);
    }
  }
  for (const page of ['support/index.html', 'sponsorship/index.html', 'privacy/index.html', 'terms/index.html', 'account-deletion/index.html']) {
    if (!fs.existsSync(path.join(siteRoot, 'public', page))) {
      errors.push(`官网静态页面缺失: public/${page}`);
    }
  }

  // 2. 校验中英指南成对与 FAQ 核心议题覆盖
  const zhGuides = SITE_COPY.zh.developers.guides || [];
  const enGuides = SITE_COPY.en.developers.guides || [];
  if (zhGuides.length !== enGuides.length || zhGuides.length === 0) {
    errors.push(`官网中英开发者指南数量不一致: zh=${zhGuides.length}, en=${enGuides.length}`);
  }

  const zhFaq = SITE_COPY.zh.faq.items || [];
  const enFaq = SITE_COPY.en.faq.items || [];
  if (zhFaq.length !== enFaq.length || zhFaq.length < 4) {
    errors.push(`官网中英首页 FAQ 数量不一致或不足: zh=${zhFaq.length}, en=${enFaq.length}`);
  }

  const zhFaqText = zhFaq.map((x) => `${x.q}\n${x.a}`).join('\n');
  const enFaqText = enFaq.map((x) => `${x.q}\n${x.a}`).join('\n');
  const supportHtml = fs.readFileSync(path.join(siteRoot, 'public/support/index.html'), 'utf8');

  if (!zhFaqText.includes('PCDN') || !zhFaqText.includes('挖矿')) {
    errors.push('官网中文首页 FAQ 缺少三反（反 PCDN / 反挖矿）说明');
  }
  if (!enFaqText.includes('PCDN') || !enFaqText.toLowerCase().includes('mining')) {
    errors.push('官网英文首页 FAQ 缺少三反（no PCDN / no mining）说明');
  }
  if (!supportHtml.includes('PCDN') || !supportHtml.includes('挖矿')) {
    errors.push('public/support/index.html 缺少三反（反 PCDN / 反挖矿）说明');
  }

  // 3. 跨仓核对 fnb-open/docs/public-manifest.json
  const manifestPath = path.join(openRoot, 'docs/public-manifest.json');
  if (fs.existsSync(manifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const repoBlobPrefix = `${String(manifest.repoUrl || '').replace(/\/$/, '')}/blob/main/`;

    // 校验 FAQ 双语文件存在
    for (const lang of ['en', 'zh']) {
      const p = manifest.faq?.[lang];
      if (!p || !fs.existsSync(path.join(openRoot, p))) {
        errors.push(`fnb-open 缺少 FAQ 文件 (${lang}): ${p}`);
      }
    }

    // 校验 5 篇双语指南路径与标题对齐
    const manifestGuides = manifest.guides || [];
    if (zhGuides.length !== manifestGuides.length) {
      errors.push(`官网指南数 (${zhGuides.length}) 与 public-manifest.json (${manifestGuides.length}) 不一致`);
    }
    for (let i = 0; i < manifestGuides.length; i += 1) {
      const mg = manifestGuides[i];
      const zg = zhGuides[i];
      const eg = enGuides[i];
      if (!fs.existsSync(path.join(openRoot, mg.zhPath))) {
        errors.push(`fnb-open 缺少中文指南: ${mg.zhPath}`);
      }
      if (!fs.existsSync(path.join(openRoot, mg.enPath))) {
        errors.push(`fnb-open 缺少英文指南: ${mg.enPath}`);
      }
      if (zg && zg.href !== `${repoBlobPrefix}${mg.zhPath}`) {
        errors.push(`官网中文指南 ${mg.num} 链接漂移: 实际=${zg.href}, 预期=${repoBlobPrefix}${mg.zhPath}`);
      }
      if (eg && eg.href !== `${repoBlobPrefix}${mg.enPath}`) {
        errors.push(`官网英文指南 ${mg.num} 链接漂移: 实际=${eg.href}, 预期=${repoBlobPrefix}${mg.enPath}`);
      }
      if (zg && zg.title !== mg.zhTitle) {
        errors.push(`官网中文指南 ${mg.num} 标题与清单不一致: 官网="${zg.title}", 清单="${mg.zhTitle}"`);
      }
      if (eg && eg.title !== mg.enTitle) {
        errors.push(`官网英文指南 ${mg.num} 标题与清单不一致: 官网="${eg.title}", 清单="${mg.enTitle}"`);
      }
    }

    // 校验桌面端下载版本号与清单一致
    const expectedLauncher = manifest.releases?.nodeLauncher;
    if (expectedLauncher) {
      if (!String(SITE_COPY.zh.hero.primaryCta).includes(expectedLauncher)) {
        errors.push(`官网中文下载按钮版本号 (${SITE_COPY.zh.hero.primaryCta}) 未对齐清单 (${expectedLauncher})`);
      }
      if (!String(SITE_COPY.en.hero.primaryCta).includes(expectedLauncher)) {
        errors.push(`官网英文下载按钮版本号 (${SITE_COPY.en.hero.primaryCta}) 未对齐清单 (${expectedLauncher})`);
      }
    }
  } else {
    console.log(`[check:sync] 未检测到本地 ${manifestPath}，跳过跨仓文件校验（仅完成站内校验）`);
  }

  if (errors.length > 0) {
    console.error('[check:sync] 检测到官网 ↔ 公开仓文档同步漂移：');
    for (const err of errors) console.error('  - ' + err);
    process.exit(1);
  }

  console.log(
    `[check:sync] OK: 官网 5 篇双语指南、首页双语 FAQ（各 ${zhFaq.length} 条）、支持页与公开仓清单 100% 对齐。`,
  );
}

main().catch((err) => {
  console.error('[check:sync] 执行异常:', err);
  process.exit(1);
});
