import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { smoke } from '../smoke-check-release.mjs';

const badge = readFileSync(new URL('../../public/brand/mps-beian-badge.png', import.meta.url));
const html = name => new Response('<title>' + name + '</title>');
const redirect = location => new Response(null, { status: 302, headers: { location } });

function fixture(url, options) {
  const { pathname, hostname, searchParams } = new URL(url);
  if (pathname.startsWith('/dl/')) {
    const line = /mobile|android/.test(pathname) ? 'mobile' : /docker/.test(pathname) ? 'server' :
      /pocket/.test(pathname) ? 'pocket' : 'node-launcher';
    const file = pathname.split('/').pop();
    const prefix = { server: 'docker/', pocket: 'pocket/' }[line] || line + '-v';
    return redirect(searchParams.get('source') === 'cn'
      ? `https://cnb.cool/fnb-dist/fnb-releases/-/releases/download/${line}-v1.2.3/${file}`
      : `https://releases.fnbapp.net/${prefix}1.2.3/${file}`);
  }
  if (options.method === 'HEAD') return new Response();
  if (hostname === 'releases.fnbapp.net') {
    const line = pathname.split('/')[1].replace(/-v.*$/, '').replace('docker', 'server');
    return Response.json({ product_line: line, [line === 'server' ? 'container_images' : 'artifacts']: [{ version: '1.2.3' }] });
  }
  if (pathname.endsWith('.png')) return new Response(badge, { headers: { 'content-type': 'image/png' } });
  if (pathname === '/privacy') return redirect('/privacy/');
  return html(pathname);
}

test('all 45 probes including both slash variants, server images and the two download mirrors', async () => {
  const rows = await smoke({ request: fixture });
  assert.deepEqual(rows.filter(row => row.result !== 'PASS'), []);
  assert.equal(rows.length, 45);
  assert.equal(rows.filter(row => row.detail.startsWith('302 → 200 · /privacy/')).length, 2);
});

test('invalid titles, SPA fallback, cross-origin redirect, non-200 and corrupt PNG fail independently', async () => {
  const rows = await smoke({ request(url, options) {
    const path = new URL(url).pathname;
    if (path === '/terms') return html('  / ');
    if (path === '/terms/') return html('');
    if (path === '/account-deletion') return redirect('https://example.org/account-deletion/');
    if (path === '/support/') return new Response(null, { status: 503 });
    if (path.endsWith('.png')) return new Response(badge.subarray(0, 32), { headers: { 'content-type': 'image/png' } });
    return fixture(url, options);
  } });
  assert.equal(rows.filter(row => row.result === 'FAIL').length, 9);
  assert.ok(rows.some(row => row.detail.includes('SPA')));
});

test('bad manifests, wrong mirror and HTML downloads cannot pass as binaries', async () => {
  const rows = await smoke({ request(url, options) {
    if (url.includes('docker/1.2.3/manifest')) return Response.json({ product_line: 'server', container_images: [] });
    if (url.includes('android?source=cn')) return redirect('https://example.org/file');
    if (url.endsWith('/windows')) return new Response(null, { headers: { 'content-type': 'text/html' } });
    return fixture(url, options);
  }, expected: { 'https://www.fnbapp.cn': 'stale' } });
  for (const term of ['清单产品线', '镜像或版本', 'HTML', '本次构建']) {
    assert.ok(rows.some(row => row.result === 'FAIL' && row.detail.includes(term)));
  }
});

test('regional redirect rechecks .net with stay=1 and a stale published version blocks release', async () => {
  const rows = await smoke({ request(url, options) {
    if (url === 'https://www.fnbapp.net/') return redirect('https://www.fnbapp.cn/');
    return fixture(url, options);
  }, versions: { mobile: '1.2.4' } });
  assert.ok(rows.some(row => row.detail.includes('stay=1 → 200') && row.result === 'PASS'));
  assert.ok(rows.some(row => row.detail.includes('最新 Tag 版本为 1.2.4') && row.result === 'FAIL'));
});
