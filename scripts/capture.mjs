// Capture documentation screenshots from the built static site. Requires playwright-core + Edge/Chrome.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const siteDir = path.join(root, 'site');
const out = path.join(root, 'docs', 'screenshots');
fs.mkdirSync(out, { recursive: true });
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => { let rel = '/'; try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch {} if (rel === '/') rel = '/index.html'; const target = path.resolve(siteDir, '.' + rel); if (!target.startsWith(siteDir + path.sep) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': mime[path.extname(target)] || 'application/octet-stream' }); fs.createReadStream(target).pipe(res); });
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port + '/';
const candidates = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean);
const executablePath = candidates.find(p => fs.existsSync(p));
if (!executablePath) throw new Error('No browser found; set BROWSER_PATH.');
const browser = await chromium.launch({ executablePath, headless: true });
const snap = async (p, name, extra = {}) => { await p.waitForTimeout(280); await p.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 88, ...extra }); console.log('captured', name); };
const onboardedInit = () => { try { localStorage.setItem('miuixdesign:onboarded', '1'); localStorage.setItem('miuixdesign:color-mode', 'light'); } catch {} };

// 1) Main app pages (existing user, light start) — desktop phone frame.
const desktop = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
await desktop.addInitScript(onboardedInit);
const p = await desktop.newPage();
await p.goto(base, { waitUntil: 'networkidle' });
await p.locator('nav[aria-label="主导航"]').waitFor();
await snap(p, 'home');
await p.locator('.demo-quick-controls .demo-pill-btn').filter({ hasText: '深色' }).click();
await p.waitForFunction(() => document.querySelector('.miuix-theme-root')?.getAttribute('data-miuix-theme') === 'dark');
await snap(p, 'home-dark');
await p.locator('.demo-quick-controls .demo-pill-btn').filter({ hasText: '浅色' }).click();
await p.waitForFunction(() => document.querySelector('.miuix-theme-root')?.getAttribute('data-miuix-theme') === 'light');
const nav = p.locator('nav[aria-label="主导航"]');
for (const [label, name] of [['图标','icons'], ['颜色','colors'], ['文字样式','typography'], ['设置','settings']]) {
  await nav.getByRole('button', { name: label, exact: true }).click();
  await p.waitForTimeout(650);
  await snap(p, name);
}
await p.locator('.demo-quick-controls .demo-pill-btn').filter({ hasText: '深色' }).click();
await p.waitForFunction(() => document.querySelector('.miuix-theme-root')?.getAttribute('data-miuix-theme') === 'dark');
await snap(p, 'settings-dark');
await p.locator('.demo-quick-controls .demo-pill-btn').filter({ hasText: '浅色' }).click();
await desktop.close();

// 2) OOBE fresh user, normal motion — capture opening animation and the five steps.
const fresh = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
const op = await fresh.newPage();
await op.goto(base, { waitUntil: 'networkidle' });
await op.locator('.ob-splash').waitFor();
await op.waitForTimeout(940);
await op.screenshot({ path: path.join(out, 'oobe-splash.jpg'), type: 'jpeg', quality: 90 });
console.log('captured oobe-splash');
await op.locator('.ob-cover').waitFor({ state: 'visible', timeout: 7000 });
await snap(op, 'oobe-cover');
await op.getByRole('button', { name: '开始设置', exact: true }).click();
await snap(op, 'oobe-theme');
await op.getByRole('button', { name: '深色模式', exact: true }).click();
await snap(op, 'oobe-theme-dark');
await op.getByRole('button', { name: '下一步', exact: true }).click();
await snap(op, 'oobe-privacy');
await op.locator('.ob-consent').click();
await snap(op, 'oobe-privacy-checked');
await op.getByRole('button', { name: '同意并继续', exact: true }).click();
await snap(op, 'oobe-preferences-dark');
await op.getByRole('button', { name: '完成设置', exact: true }).click();
await snap(op, 'oobe-finish-dark');
await fresh.close();

// 3) Mobile screenshots.
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
await mobile.addInitScript(onboardedInit);
const mp = await mobile.newPage();
await mp.goto(base, { waitUntil: 'networkidle' });
await mp.locator('nav[aria-label="主导航"]').waitFor();
await snap(mp, 'mobile-home');
await mp.locator('nav[aria-label="主导航"]').getByRole('button', { name: '设置', exact: true }).click();
await mp.getByText('显示顶部应用栏', { exact: true }).waitFor();
await snap(mp, 'mobile-settings');
await mobile.close();
const mobFresh = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
const mf = await mobFresh.newPage();
await mf.goto(base, { waitUntil: 'networkidle' });
await mf.locator('.ob-splash').waitFor();
await snap(mf, 'mobile-oobe-splash');
await mf.locator('.ob-cover').waitFor({ timeout: 4000 });
await snap(mf, 'mobile-oobe-cover');
await mf.getByRole('button', { name: '开始设置', exact: true }).click();
await snap(mf, 'mobile-oobe-theme');
await mobFresh.close();
await browser.close();
await new Promise(resolve => server.close(resolve));
console.log('screenshots written to ' + out);
