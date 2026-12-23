// MiuixDesign — end-to-end smoke test for the built static site.
// The app is derived from FireGuo1145/miuix-react (a Miuix React port) with Chinese UI and an original OOBE layer.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const siteDir = path.join(root, 'site');
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.json':'application/json', '.webmanifest':'application/manifest+json', '.jpg':'image/jpeg', '.png':'image/png' };
const server = http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { rel = '/'; }
  if (rel === '/') rel = '/index.html';
  const target = path.resolve(siteDir, '.' + rel);
  if (!target.startsWith(siteDir + path.sep) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404, { 'content-type': 'text/plain' }); res.end('not found'); return;
  }
  res.writeHead(200, { 'content-type': mime[path.extname(target)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(target).pipe(res);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port + '/';
const candidates = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean);
const executablePath = candidates.find(p => fs.existsSync(p));
if (!executablePath) throw new Error('No Chromium browser found. Set BROWSER_PATH to an Edge or Chrome executable.');
const browser = await chromium.launch({ executablePath, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', err => errors.push('pageerror: ' + err.message));
page.on('console', msg => { if (msg.type() === 'error') errors.push('console: ' + msg.text()); });
let passed = 0;
const ok = label => { passed++; console.log('PASS  ' + label); };
const nav = page.locator('nav[aria-label="主导航"]');
const rootTheme = () => page.locator('.miuix-theme-root').getAttribute('data-miuix-theme');

await page.goto(base, { waitUntil: 'networkidle' });
assert.equal(await page.title(), 'MiuixDesign · Miuix 风格 HTML 界面展示');
await page.locator('.ob-splash').waitFor();
assert.match(await page.locator('.ob-splash').innerText(), /跳过动画/);
assert.match(await page.locator('.ob-splash').innerText(), /正在准备你的首次体验/);
assert.equal(await page.locator('.ob-logo').evaluate(el => el.complete && el.naturalWidth > 0), true);
assert.equal(await page.locator('.ob-stream').evaluate(el => getComputedStyle(el).animationName), 'obSweep');
assert.equal(await page.locator('.ob-logo').evaluate(el => getComputedStyle(el).animationName), 'obLogoIn');
// reduced-motion context shortens the timer to 1.1s; it must still advance automatically.
await page.locator('.ob-cover').waitFor({ state: 'visible', timeout: 4000 });
assert.equal(await page.locator('.ob-progress-label').innerText(), '1 / 5');
assert.match(await page.locator('.ob-cover').innerText(), /开始设置/);
ok('OOBE 开屏：粉彩流光、扩散圆环、图标动画，减弱动效下自动进入第 1 步');

await page.getByRole('button', { name: '开始设置', exact: true }).click();
assert.match(await page.locator('.ob-title').innerText(), /选择你的外观模式/);
assert.equal(await rootTheme(), 'light');
await page.getByRole('button', { name: '深色模式', exact: true }).click();
await page.waitForFunction(() => document.querySelector('.miuix-theme-root')?.getAttribute('data-miuix-theme') === 'dark');
assert.equal(await rootTheme(), 'dark');
ok('OOBE 外观步骤：浅色 / 深色模式真实切换 Miuix 主题');

await page.getByRole('button', { name: '下一步', exact: true }).click();
assert.match(await page.locator('.ob-title').innerText(), /明亮，但有边界/);
const agree = page.getByRole('button', { name: '同意并继续', exact: true });
assert.equal(await agree.isDisabled(), true);
await page.locator('.ob-consent').click();
assert.equal(await page.locator('.ob-consent').getAttribute('aria-checked'), 'true');
assert.equal(await agree.isDisabled(), false);
await agree.click();
assert.match(await page.locator('.ob-title').innerText(), /让它更像你/);
assert.equal(await page.locator('.ob-pref').count(), 3);
const haptic = page.getByRole('switch', { name: '触感反馈' });
assert.equal(await haptic.getAttribute('aria-checked'), 'true');
await haptic.click();
assert.equal(await page.getByRole('switch', { name: '触感反馈' }).getAttribute('aria-checked'), 'false');
await page.getByRole('button', { name: '完成设置', exact: true }).click();
assert.match(await page.locator('.ob-title').innerText(), /一切就绪/);
await page.getByRole('button', { name: '进入展示', exact: true }).click();
await nav.waitFor();
assert.equal(await nav.getByRole('button').count(), 5);
await page.waitForFunction(() => typeof window.localStorage.getItem('miuixdesign:onboarded') === 'string');
assert.equal(await page.evaluate(() => localStorage.getItem('miuixdesign:onboarded')), '1');
assert.equal(await page.evaluate(() => localStorage.getItem('miuixdesign:color-mode')), 'dark');
ok('OOBE：隐私门槛、真实开关、完成进入 miuix-react 展示；主题与完成状态持久化');

await page.reload({ waitUntil: 'networkidle' });
assert.equal(await page.locator('.ob-splash').count(), 0);
assert.equal(await rootTheme(), 'dark');
assert.equal(await nav.getByRole('button').count(), 5);
assert.match(await page.locator('.demo-screen-body').innerText(), /首页/);
ok('刷新后跳过开屏并恢复深色主题');

await page.locator('.demo-quick-controls .demo-pill-btn').filter({ hasText: '浅色' }).click();
await page.waitForFunction(() => document.querySelector('.miuix-theme-root')?.getAttribute('data-miuix-theme') === 'light');
assert.equal(await rootTheme(), 'light');
const search = page.getByPlaceholder('搜索组件');
await search.focus(); await search.fill('开关');
await page.getByRole('option', { name: '开关', exact: true }).click();
await page.getByText('已选择：开关').waitFor({ timeout: 3000 });
const sw = page.getByRole('switch', { name: '关闭的开关' });
assert.equal(await sw.getAttribute('aria-checked'), 'false');
await sw.click();
assert.equal(await page.getByRole('switch', { name: '关闭的开关' }).getAttribute('aria-checked'), 'true');
const cb = page.getByRole('checkbox', { name: '复选框 1' });
assert.equal(await cb.getAttribute('aria-checked'), 'false');
await cb.click();
assert.equal(await page.getByRole('checkbox', { name: '复选框 1' }).getAttribute('aria-checked'), 'true');
await page.getByRole('button', { name: '取消', exact: true }).click();
assert.equal(await page.getByRole('button', { name: '点击：1', exact: true }).count(), 1);
await page.getByRole('button', { name: /浮层对话框/ }).click();
const dialog = page.getByRole('dialog');
await dialog.waitFor();
assert.match(await dialog.innerText(), /Miuix 对话框/);
await dialog.getByRole('button', { name: '取消', exact: true }).click();
await dialog.waitFor({ state: 'detached' });
await page.getByRole('button', { name: /浮层底部面板/ }).click();
await page.getByRole('button', { name: '完成', exact: true }).click();
await page.waitForTimeout(300);
ok('miuix-react Home：搜索建议、开关、三态复选、按钮、对话框与底部面板均可交互');

await nav.getByRole('button', { name: '图标' }).click();
await page.getByPlaceholder('搜索 Miuix 图标').waitFor();
assert.match(await page.locator('.demo-screen-body').innerText(), /Miuix 图标/);
await nav.getByRole('button', { name: '颜色' }).click();
await page.getByText('当前主题颜色').waitFor();
await nav.getByRole('button', { name: '文字样式' }).click();
await page.getByText('标题样式', { exact: true }).waitFor();
await nav.getByRole('button', { name: '设置' }).click();
await page.getByText('显示顶部应用栏').waitFor();
assert.match(await page.locator('.demo-screen-body').innerText(), /重新体验开屏引导/);
ok('底部导航：图标、颜色、文字样式、设置页面均能切换并渲染中文内容');

const replay = page.getByRole('button', { name: /重新体验开屏引导/ });
await replay.scrollIntoViewIfNeeded();
await replay.click();
await page.locator('.ob-splash').waitFor();
assert.match(await page.locator('.ob-splash').innerText(), /跳过动画/);
await page.getByRole('button', { name: '跳过动画', exact: true }).click();
await page.locator('.ob-cover').waitFor();
ok('设置中的“重新体验开屏引导”可重播 OOBE 开屏动画');

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
const mp = await mobile.newPage();
mp.on('pageerror', err => errors.push('mobile pageerror: ' + err.message));
mp.on('console', msg => { if (msg.type() === 'error') errors.push('mobile console: ' + msg.text()); });
await mp.goto(base, { waitUntil: 'networkidle' });
await mp.locator('.ob-splash').waitFor();
let dims = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
assert.ok(dims.sw <= dims.iw + 1, 'mobile splash overflow: ' + JSON.stringify(dims));
await mp.getByRole('button', { name: '跳过动画', exact: true }).click();
await mp.locator('.ob-cover').waitFor();
dims = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
assert.ok(dims.sw <= dims.iw + 1, 'mobile cover overflow: ' + JSON.stringify(dims));
await mp.getByRole('button', { name: '跳过', exact: true }).click();
await mp.locator('nav[aria-label="主导航"]').waitFor();
dims = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
assert.ok(dims.sw <= dims.iw + 1, 'mobile home overflow: ' + JSON.stringify(dims));
const mnav = mp.locator('nav[aria-label="主导航"]');
assert.equal(await mnav.getByRole('button').count(), 5);
await mnav.getByRole('button', { name: '设置' }).click();
await mp.getByText('重新体验开屏引导').waitFor();
dims = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
assert.ok(dims.sw <= dims.iw + 1, 'mobile settings overflow: ' + JSON.stringify(dims));
ok('移动端 390px：开屏、欢迎页、Home、Settings 无横向溢出，5 项 Miuix 导航可用');
await mobile.close();
await context.close();
await browser.close();
await new Promise(resolve => server.close(resolve));
assert.deepEqual(errors, [], 'browser errors: ' + errors.join(' | '));
console.log('\nALL ' + passed + ' CHECKS PASSED');
