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
const server = http.createServer((req, res) => {
  let rel = '/';
  try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch {}
  if (rel === '/') rel = '/index.html';
  const target = path.resolve(siteDir, '.' + rel);
  if (!target.startsWith(siteDir + path.sep) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404); res.end(); return;
  }
  res.writeHead(200, { 'content-type': mime[path.extname(target)] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port + '/';
const candidates = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean);
const executablePath = candidates.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('No browser found; set BROWSER_PATH.');
const browser = await chromium.launch({ executablePath, headless: true });
const snap = async (page, name, extra = {}) => {
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 88, ...extra });
  console.log('captured', name);
};
const onboardedInit = () => {
  try {
    localStorage.setItem('miuixdesign:onboarded', '1');
    localStorage.setItem('miuixdesign:color-mode', 'light');
  } catch {}
};
const changeTheme = async (page, label) => {
  await page.getByRole('button', { name: /主题设置/ }).click();
  await page.getByRole('menuitemradio', { name: label, exact: true }).click();
  await page.waitForTimeout(260);
};

// 1) Main app pages, desktop (official-style expanded glass rail and top bar).
const desktop = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
await desktop.addInitScript(onboardedInit);
const p = await desktop.newPage();
await p.goto(base, { waitUntil: 'networkidle' });
await p.locator('.demo-sidebar nav[aria-label="主导航"]').waitFor();
await snap(p, 'home');
const nav = p.locator('.demo-sidebar nav[aria-label="主导航"]');
for (const [label, name] of [['图标','icons'], ['颜色','colors'], ['文字样式','typography'], ['设置','settings']]) {
  await nav.getByRole('button', { name: label, exact: true }).click();
  await p.waitForTimeout(600);
  await snap(p, name);
}
await p.getByRole('button', { name: /关于 MiuixDesign/ }).click();
await p.locator('.about-page').waitFor();
await snap(p, 'about');
await p.locator('.about-scroll').evaluate((el) => el.scrollTo({ top: 320 }));
await snap(p, 'about-scrolled');
await p.locator('.about-scroll').evaluate((el) => el.scrollTo({ top: 0 }));
await p.getByRole('button', { name: /第三方组件与来源/ }).click();
await snap(p, 'about-notices');
await p.getByRole('dialog').getByRole('button', { name: '完成', exact: true }).click();
await p.getByRole('button', { name: '返回设置' }).click();
await p.getByText('显示顶部应用栏', { exact: true }).waitFor();
await changeTheme(p, '深色');
await snap(p, 'settings-dark');
await nav.getByRole('button', { name: '首页', exact: true }).click();
await p.waitForTimeout(500);
await snap(p, 'home-dark');
await desktop.close();

// 2) Fresh user, desktop — the welcome layer and the four OOBE steps.
const fresh = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
const op = await fresh.newPage();
await op.goto(base, { waitUntil: 'networkidle' });
await op.locator('.hco-startup').waitFor();
await op.waitForTimeout(1850);
await op.screenshot({ path: path.join(out, 'oobe-startup.jpg'), type: 'jpeg', quality: 90 });
console.log('captured oobe-startup');
await op.getByRole('button', { name: '继续：开始设置' }).click();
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

// 3) Mobile main app pages, reduced motion, device pixel ratio 2.
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
await mobile.addInitScript(onboardedInit);
const mp = await mobile.newPage();
await mp.goto(base, { waitUntil: 'networkidle' });
await mp.locator('.miuix-floating-nav').waitFor();
await snap(mp, 'mobile-home');
for (const [label, name] of [['图标','mobile-icons'], ['颜色','mobile-colors'], ['文字样式','mobile-typography'], ['设置','mobile-settings']]) {
  await mp.locator('nav[aria-label="主导航"]').getByRole('button', { name: label, exact: true }).click();
  await mp.waitForTimeout(500);
  await snap(mp, name);
}
await mp.getByRole('button', { name: /关于 MiuixDesign/ }).click();
await mp.locator('.about-page').waitFor();
await snap(mp, 'mobile-about');
await mp.locator('.about-scroll').evaluate((el) => el.scrollTo({ top: 300 }));
await snap(mp, 'mobile-about-scrolled');
await mp.locator('.about-scroll').evaluate((el) => el.scrollTo({ top: 0 }));
await mp.getByRole('button', { name: /第三方组件与来源/ }).click();
await snap(mp, 'mobile-about-notices');
await mobile.close();

// 4) Mobile fresh user — HyperCeiler-inspired welcome + appearance OOBE.
const mobFresh = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
const mf = await mobFresh.newPage();
await mf.goto(base, { waitUntil: 'networkidle' });
await mf.locator('.hco-startup').waitFor();
await snap(mf, 'mobile-oobe-startup');
await mf.getByRole('button', { name: '继续：开始设置' }).click();
await snap(mf, 'mobile-oobe-theme');
await mobFresh.close();

await browser.close();
await new Promise((resolve) => server.close(resolve));
console.log('screenshots written to ' + out);