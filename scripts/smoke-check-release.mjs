#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const net = 'https://www.fnbapp.net';
const cn = 'https://www.fnbapp.cn';
const r2 = 'https://releases.fnbapp.net';
const cnb = 'https://cnb.cool/fnb-dist/fnb-releases/-/releases/download';
const pages = ['/', '/privacy', '/privacy/', '/terms', '/terms/', '/account-deletion', '/account-deletion/', '/support/'];
// Pin the approved 62 x 67 PNG, including its pixel data. Reject HTML and truncated images.
const badgeDigest = 'd76f91abf96e543c4dd4fa49960dbfc433c721ee0c23a732a7383991f9900426';
const lanes = [
  ['node-launcher', 'latest', 'node-launcher-v', ['macos', 'windows', 'linux-amd64', 'linux-arm64', 'install.sh', 'sha256']],
  ['mobile', 'mobile/latest', 'mobile-v', ['android', 'mobile/latest/SHA256SUMS.txt']],
  ['server', 'docker/latest', 'docker/', ['docker-compose.yml', 'docker/latest/env']],
  ['pocket', 'pocket/latest', 'pocket/', ['pocket', 'pocket?abi=armeabi-v7a']],
];

function requireCheck(ok, message) {
  if (!ok) throw new Error(message);
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function title(html) {
  const value = html.replace(/<!--[\s\S]*?-->/g, '').match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i)?.[1]
    .replace(/&#(x[\da-f]+|\d+);/gi, (_, n) => String.fromCodePoint(Number(n.replace(/^x/i, '0x'))))
    .replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/\s+/g, ' ').trim();
  requireCheck(value, '缺少有效 title');
  return value;
}

export async function smoke({ request = fetch, expected = {}, versions = {} } = {}) {
  const rows = [];
  async function check(target, task) {
    const row = { target, result: 'FAIL', detail: '' };
    rows.push(row);
    try {
      const value = await task(row);
      row.result = 'PASS';
      return value;
    } catch (error) {
      row.detail = [row.detail, error.message, error.cause?.code].filter(Boolean).join(' · ');
    }
  }

  async function get(url, options = {}) {
    for (let attempt = 1; ; attempt++) {
      try {
        return await request(url, { signal: AbortSignal.timeout(15000), redirect: 'manual', ...options });
      } catch (error) {
        const transient = ['UND_ERR_CONNECT_TIMEOUT', 'ECONNRESET', 'ETIMEDOUT', 'EAI_AGAIN'].includes(error.cause?.code);
        if (attempt >= 3 || (!transient && error.name !== 'TimeoutError')) throw error;
        console.warn('[smoke] retry', new URL(url).pathname, attempt, error.cause?.code || error.name);
      }
    }
  }

  async function website(origin) {
    let home;
    for (const path of pages) {
      await check(origin + path, async row => {
        const url = origin + path;
        let response = await get(url);
        row.detail = String(response.status);
        // A mainland runner can hit the regional redirect. Never use .cn as evidence for .net.
        if (origin === net && response.status === 302 && response.headers.get('location') === cn + path) {
          await response.body?.cancel();
          response = await get(url + '?stay=1');
          row.detail += ' → stay=1 → ' + response.status;
        }
        if ([301, 302, 307, 308].includes(response.status)) {
          const to = new URL(response.headers.get('location') || '', url);
          await response.body?.cancel();
          requireCheck(to.origin === origin && to.pathname === (path.endsWith('/') ? path.slice(0, -1) : path + '/'),
            '仅允许同站尾斜杠规范化');
          response = await get(to.href);
          row.detail += ' → ' + response.status;
        }
        requireCheck(response.status === 200, '页面请求失败');
        const html = await response.text();
        const name = title(html);
        row.detail += ' · ' + name.slice(0, 90);
        if (path === '/') {
          home = name;
          if (expected[origin]) requireCheck(sha256(html) === expected[origin], '首页与本次构建不一致');
        } else {
          requireCheck(home && home !== name, home ? '回退到首页 SPA' : '首页标题不可用');
        }
      });
    }
  }

  async function redirect(route, source) {
    const url = new URL(net + '/dl/' + route);
    url.searchParams.set('source', source);
    const response = await get(url.href, { method: 'HEAD' });
    requireCheck(response.status === 302 && response.headers.get('location'), '路由应返回 302，实际 ' + response.status);
    return new URL(response.headers.get('location'), url);
  }

  async function release([line, path, prefix, routes]) {
    const version = await check('R2 /dl/' + path + '/manifest.json', async row => {
      const url = await redirect(path + '/manifest.json', 'global');
      const v = url.pathname.match(/(\d+\.\d+\.\d+)\/manifest\.json$/)?.[1];
      requireCheck(v && url.href === `${r2}/${prefix}${v}/manifest.json`, 'R2 清单地址错误');
      const response = await get(url.href);
      row.detail = '302 → ' + response.status + ' · ' + url.pathname;
      requireCheck(response.status === 200, '清单请求失败');
      const data = await response.json();
      requireCheck(!versions[line] || versions[line] === v, '最新 Tag 版本为 ' + versions[line]);
      const entries = line === 'server' ? data.container_images : data.artifacts;
      requireCheck(data.product_line === line && Array.isArray(entries) && entries.length &&
        entries.every(item => item.version === v), '清单产品线、产物或版本错误');
      return v;
    });
    for (const alias of routes) {
      const route = alias.includes('/') ? alias : 'latest/' + alias;
      for (const source of ['global', 'cn']) {
        const isCN = source === 'cn';
        await check((isCN ? 'CNB' : 'R2') + ' /dl/' + route, async row => {
          const url = await redirect(route, source);
          const base = isCN ? `${cnb}/${line}-v` : `${r2}/${prefix}`;
          requireCheck(version && url.href.startsWith(base + version + '/'), '镜像或版本与清单不符');
          const response = await get(url.href, { method: 'HEAD', redirect: 'follow' });
          row.detail = '302 → ' + response.status + ' · ' + url.pathname.split('/').pop();
          requireCheck(response.status === 200 && !/html/i.test(response.headers.get('content-type') || '') &&
            response.headers.get('content-length') !== '0', '下载不可用或返回 HTML');
        });
      }
    }
  }

  await Promise.all([website(cn), website(net), ...lanes.map(release),
    check(cn + '/brand/mps-beian-badge.png', async row => {
      const response = await get(row.target);
      row.detail = response.status + ' · ' + response.headers.get('content-type');
      requireCheck(response.status === 200 && /^image\/png\b/i.test(response.headers.get('content-type')) &&
        sha256(new Uint8Array(await response.arrayBuffer())) === badgeDigest, '警徽与已验证 PNG 不符');
    }),
  ]);
  return rows.sort((a, b) => a.target.localeCompare(b.target));
}

export async function main(options) {
  const rows = await smoke(options);
  console.table(rows);
  const failures = rows.filter(row => row.result === 'FAIL').length;
  console.log(`[smoke] ${rows.length - failures}/${rows.length} PASS · ${failures} FAIL`);
  if (failures) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main({ expected: { [net]: process.env.NET_INDEX_SHA256, [cn]: process.env.CN_INDEX_SHA256 } });
}
