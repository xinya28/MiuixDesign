// MiuixDesign — end-to-end checks for the built static site.
// The component layer is derived from FireGuo1145/miuix-react (a Miuix React port).
// The app shell aligns with compose-miuix-ui/miuix example/web; the welcome layer
// references HyperCeiler's OOBE composition and is implemented locally.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const siteDir = path.join(root, 'site');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};
const server = http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { rel = '/'; }
  if (rel === '/') rel = '/index.html';
  const target = path.resolve(siteDir, '.' + rel);
  if (!target.startsWith(siteDir + path.sep) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('not found');
    return;
  }
  res.writeHead(200, { 'content-type': mime[path.extname(target)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(target).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port + '/';
const candidates = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].filter(Boolean);
const executablePath = candidates.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error('No Chromium browser found. Set BROWSER_PATH to an Edge or Chrome executable.');
const browser = await chromium.launch({ executablePath, headless: true });
const errors = [];
const watch = (page, prefix) => {
  page.on('pageerror', (err) => errors.push(prefix + ' pageerror: ' + err.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(prefix + ' console: ' + msg.text()); });
};
let passed = 0;
const ok = (label) => { passed += 1; console.log('PASS  ' + label); };
const themeOf = (page) => page.locator('.miuix-theme-root').getAttribute('data-miuix-theme');
const dimensions = (page) => page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
const themeButton = (page) => page.getByRole('button', { name: /主题设置/ });
const changeTheme = async (page, label) => {
  await themeButton(page).click();
  await page.getByRole('menuitemradio', { name: label, exact: true }).click();
  await page.waitForTimeout(200);
};

// ── A. Fresh visit: HyperCeiler-inspired welcome + the complete OOBE ──────────────────────
const fresh = await browser.newContext({ viewport: { width: 1440, height: 960 }, reducedMotion: 'no-preference' });
const page = await fresh.newPage();
watch(page, 'fresh');
await page.goto(base, { waitUntil: 'networkidle' });
await page.locator('.hco-startup').waitFor();
assert.equal(await page.title(), 'MiuixDesign · Miuix 风格 HTML 界面展示');
assert.equal(await page.locator('.hco-wordmark').innerText(), 'MiuixDesign');
assert.equal(await page.locator('.hco-glow').evaluate((el) => el.tagName), 'CANVAS');
assert.equal(await page.locator('.hco-logo-wrap').evaluate((el) => getComputedStyle(el).animationName), 'hcoLogoIn');
const frameA = await page.locator('.hco-glow').evaluate((canvas) => canvas.toDataURL());
await page.waitForTimeout(420);
const frameB = await page.locator('.hco-glow').evaluate((canvas) => canvas.toDataURL());
assert.notEqual(frameA, frameB, 'the welcome glow canvas should animate');
await page.waitForTimeout(1650);
const nextOpacity = Number(await page.getByRole('button', { name: '继续：开始设置' }).evaluate((el) => getComputedStyle(el).opacity));
assert.ok(nextOpacity > 0.95, 'welcome next button should be visible after the entrance animation');
assert.equal(await page.locator('.hco-startup').count(), 1, 'welcome should wait for the user, like HyperCeiler OOBE');
ok('启动欢迎页：HyperCeiler 风格流光 Canvas 实时动画、图标原形入场、底部圆形箭头延迟显现并保留点击继续');
await page.getByRole('button', { name: '继续：开始设置' }).click();
await page.locator('.ob-step').waitFor();
assert.equal(await page.locator('.ob-progress-label').innerText(), '1 / 4');
assert.match(await page.locator('.ob-title').innerText(), /选择你的外观模式/);
assert.equal(await themeOf(page), 'light');
await page.getByRole('button', { name: '深色模式', exact: true }).click();
await page.waitForFunction(() => document.querySelector('.miuix-theme-root')?.getAttribute('data-miuix-theme') === 'dark');
ok('OOBE 第 1 步：浅色 / 深色外观真实切换 Miuix 主题');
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
ok('OOBE 第 2–3 步：隐私门槛、真实开关和状态修改');
await page.getByRole('button', { name: '完成设置', exact: true }).click();
assert.match(await page.locator('.ob-title').innerText(), /一切就绪/);
await page.getByRole('button', { name: '进入展示', exact: true }).click();
const nav = page.getByRole('navigation', { name: '主导航' });
await nav.waitFor();
assert.equal(await nav.getByRole('button').count(), 5);
assert.equal(await page.locator('.demo-sidebar').count(), 1);
assert.equal(await page.locator('.demo-quick-controls').count(), 0);
assert.equal(await page.locator('.demo-device').count(), 0);
assert.equal(await page.locator('.miuix-floating-nav').count(), 0);
assert.equal(await page.evaluate(() => localStorage.getItem('miuixdesign:onboarded')), '1');
assert.equal(await page.evaluate(() => localStorage.getItem('miuixdesign:color-mode')), 'dark');
ok('OOBE 完成：写入 localStorage，进入宽屏应用外壳（侧边导航/无手机模拟器）');

// ── B. Reload persists the choices and desktop shell follows the official web layout ───────
await page.reload({ waitUntil: 'networkidle' });
assert.equal(await page.locator('.hco-startup').count(), 0);
assert.equal(await page.locator('.ob-root').count(), 0);
assert.equal(await themeOf(page), 'dark');
assert.equal(await page.locator('.demo-sidebar').count(), 1);
await nav.waitFor();
assert.equal(await nav.getByRole('button').count(), 5);
const desktopLayout = await page.evaluate(() => {
  const aside = document.querySelector('.demo-sidebar');
  const main = document.querySelector('.demo-main');
  const row = document.querySelector('.miuix-topbar-compact-row');
  return {
    asideWidth: aside?.getBoundingClientRect().width ?? 0,
    mainWidth: main?.getBoundingClientRect().width ?? 0,
    mainLeft: main?.getBoundingClientRect().left ?? 0,
    topbarHeight: row?.getBoundingClientRect().height ?? 0,
  };
});
assert.ok(Math.abs(desktopLayout.asideWidth - 248) < 1.5, 'sidebar should match official 248px expanded rail');
assert.ok(desktopLayout.mainWidth > 1000, 'main pane should use the remaining desktop width');
assert.ok(desktopLayout.mainLeft >= 263 && desktopLayout.mainLeft <= 277, 'main pane should sit next to the rail');
assert.ok(desktopLayout.topbarHeight <= 56, 'wide screen should use the compact official top app bar');
ok('刷新后恢复深色主题并跳过欢迎；1440×960 为官方同款左侧导航 + 紧凑标题布局');
const homeTitle = await page.locator('.miuix-topbar-compact-title').innerText();
assert.equal(homeTitle, '首页');
await nav.getByRole('button', { name: '设置', exact: true }).click();
await page.getByText('显示顶部应用栏', { exact: true }).waitFor();
assert.match(await page.locator('.miuix-topbar-compact-subtitle').first().innerText(), /v0.1.0 \(1\)/);
await changeTheme(page, '浅色');
assert.equal(await themeOf(page), 'light');
await nav.getByRole('button', { name: '首页', exact: true }).click();
await page.getByPlaceholder('搜索组件').waitFor();
ok('设置页：深色 → 浅色真实生效，宽屏副标题和五项导航可用');

// ── C. Miuix component interactions remain intact ─────────────────────────────────────────
const search = page.getByPlaceholder('搜索组件');
await search.focus();
await search.fill('开关');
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
ok('首页组件：搜索建议、开关、三态复选、按钮、对话框与底部面板均可交互');

await nav.getByRole('button', { name: '图标', exact: true }).click();
await page.getByText('图标预览大小', { exact: true }).waitFor();
assert.equal(await page.locator('.demo-icon-tile').count(), 36);
assert.equal(await page.getByRole('slider', { name: '图标预览大小' }).count(), 1);
await page.getByPlaceholder('搜索 Miuix 图标').fill('home');
assert.equal(await page.locator('.demo-icon-tile').count(), 1);
await page.getByRole('button', { name: '复制 Home 图标' }).click();
await nav.getByRole('button', { name: '颜色', exact: true }).click();
await page.getByText('当前主题颜色', { exact: true }).waitFor();
assert.equal(await page.getByText('Primary', { exact: true }).count(), 1);
await nav.getByRole('button', { name: '文字样式', exact: true }).click();
await page.getByText('标题样式', { exact: true }).waitFor();
assert.equal(await page.getByText('32sp', { exact: true }).count(), 1);
await nav.getByRole('button', { name: '设置', exact: true }).click();
await page.getByText('显示顶部应用栏', { exact: true }).waitFor();
assert.match(await page.locator('.demo-screen-body').innerText(), /重新体验启动引导/);
ok('侧边导航：图标（筛选/预览/复制）、当前主题色、文字样式与设置页正常渲染');

// Integrated About information page: official Miuix hero/collapse + source cards.
const aboutEntry = page.getByRole('button', { name: /关于 MiuixDesign/ });
await aboutEntry.scrollIntoViewIfNeeded();
await aboutEntry.click();
await page.locator('.about-page').waitFor();
assert.equal(await page.locator('.about-hero-name').innerText(), 'MiuixDesign');
assert.equal(await page.locator('.about-hero-version').innerText(), 'v0.1.0 (1)');
assert.equal(await page.locator('.demo-sidebar-item[aria-current="page"]').innerText(), '设置');
assert.equal(await page.locator('.miuix-topbar').count(), 0, 'About supplies its own collapsing top bar');
const titleAlphaAtTop = Number(await page.locator('.about-topbar-title').evaluate((el) => getComputedStyle(el).opacity));
assert.ok(titleAlphaAtTop < 0.05, 'About title should be hidden over the gradient hero');
const glowAtTop = Number(await page.locator('.about-bg').evaluate((el) => getComputedStyle(el).opacity));
await page.locator('.about-scroll').evaluate((el) => el.scrollTo({ top: 320 }));
await page.waitForTimeout(500);
const titleAlphaScrolled = Number(await page.locator('.about-topbar-title').evaluate((el) => getComputedStyle(el).opacity));
const glowScrolled = Number(await page.locator('.about-bg').evaluate((el) => getComputedStyle(el).opacity));
assert.ok(titleAlphaScrolled > 0.95, 'About title should appear as the hero collapses');
assert.ok(glowScrolled < glowAtTop, 'About background should fade while scrolling');
const aboutText = await page.locator('.about-page').innerText();
assert.match(aboutText, /查看源代码/);
assert.match(aboutText, /上游 Miuix 仓库/);
assert.match(aboutText, /miuix-react 底座/);
assert.match(aboutText, /第三方组件与来源/);
assert.match(aboutText, /HyperCeiler/);
await page.getByRole('button', { name: /第三方组件与来源/ }).click();
const notices = page.getByRole('dialog');
await notices.waitFor();
assert.match(await notices.innerText(), /Apache-2\.0/);
assert.match(await notices.innerText(), /HyperCeiler/);
assert.match(await notices.innerText(), /InstallerX-Revived/);
await notices.getByRole('button', { name: '完成', exact: true }).click();
await notices.waitFor({ state: 'detached' });
await page.getByRole('button', { name: '返回设置' }).click();
await page.locator('.about-page').waitFor({ state: 'detached' });
await page.getByText('显示顶部应用栏', { exact: true }).waitFor();
ok('关于信息页：渐变沉浸头部、滚动折叠标题、来源卡片与第三方声明抽屉打通');

// Switching component-backed demo options should change the rendered app shell.
await page.getByRole('button', { name: /显示导航栏/ }).click();
assert.equal(await page.locator('nav[aria-label="主导航"]').count(), 0);
await page.getByRole('button', { name: /显示导航栏/ }).click();
await nav.waitFor();
await page.getByRole('button', { name: /悬浮导航栏/ }).click();
assert.equal(await page.locator('.demo-sidebar').count(), 1, 'sidebar should remain available on desktop');
await page.getByRole('button', { name: /悬浮导航栏/ }).click();
const replay = page.getByRole('button', { name: /重新体验启动引导/ });
await replay.scrollIntoViewIfNeeded();
await replay.click();
await page.locator('.hco-startup').waitFor();
assert.equal(await page.locator('.hco-wordmark').innerText(), 'MiuixDesign');
await page.getByRole('button', { name: '继续：开始设置' }).click();
await page.locator('.ob-step').waitFor();
await page.getByRole('button', { name: '跳过引导，进入展示' }).click();
await nav.waitFor();
ok('设置项真实作用于应用外壳；重新体验可回到启动欢迎页并跳过');
await fresh.close();

// ── D. Mobile: full-screen large title + floating bottom navigation ────────────────────────
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
const mp = await mobile.newPage();
watch(mp, 'mobile');
await mp.goto(base, { waitUntil: 'networkidle' });
await mp.locator('.hco-startup').waitFor();
assert.equal(await mp.locator('.hco-startup').evaluate((el) => getComputedStyle(el).animationDuration !== '0s'), true);
let dims = await dimensions(mp);
assert.ok(dims.scrollWidth <= dims.innerWidth + 1, 'mobile welcome overflow: ' + JSON.stringify(dims));
const nextRect = await mp.locator('.hco-next').evaluate((el) => el.getBoundingClientRect().toJSON());
assert.ok(nextRect.right <= 390 && nextRect.bottom <= 844 && nextRect.left >= 0, 'next button should remain inside the mobile viewport');
await mp.getByRole('button', { name: '继续：开始设置' }).click();
await mp.locator('.ob-step').waitFor();
dims = await dimensions(mp);
assert.ok(dims.scrollWidth <= dims.innerWidth + 1, 'mobile appearance overflow: ' + JSON.stringify(dims));
await mp.getByRole('button', { name: '跳过引导，进入展示' }).click();
await mp.locator('.miuix-floating-nav').waitFor();
assert.equal(await mp.locator('.demo-sidebar').count(), 0);
assert.equal(await mp.locator('.miuix-floating-nav').count(), 1);
assert.equal(await mp.locator('.miuix-topbar-large-title').innerText(), '首页');
dims = await dimensions(mp);
assert.ok(dims.scrollWidth <= dims.innerWidth + 1, 'mobile home overflow: ' + JSON.stringify(dims));
const mnav = mp.locator('nav[aria-label="主导航"]');
assert.equal(await mnav.getByRole('button').count(), 5);
for (const [label, probe] of [['图标', '图标预览大小'], ['颜色', '当前主题颜色'], ['文字样式', '标题样式']]) {
  await mnav.getByRole('button', { name: label, exact: true }).click();
  await mp.getByText(probe, { exact: true }).waitFor();
  dims = await dimensions(mp);
  assert.ok(dims.scrollWidth <= dims.innerWidth + 1, 'mobile ' + label + ' overflow: ' + JSON.stringify(dims));
}
await mnav.getByRole('button', { name: '设置', exact: true }).click();
await mp.getByText('主题设置', { exact: true }).waitFor();
dims = await dimensions(mp);
assert.ok(dims.scrollWidth <= dims.innerWidth + 1, 'mobile settings overflow: ' + JSON.stringify(dims));
await mp.getByRole('button', { name: /关于 MiuixDesign/ }).click();
await mp.locator('.about-page').waitFor();
assert.equal(await mp.locator('.miuix-floating-nav').count(), 0, 'nested About page hides the main tab bar');
assert.equal(await mp.locator('.about-hero-name').innerText(), 'MiuixDesign');
dims = await dimensions(mp);
assert.ok(dims.scrollWidth <= dims.innerWidth + 1, 'mobile about overflow: ' + JSON.stringify(dims));
await mp.getByRole('button', { name: '返回设置' }).click();
await mp.getByText('主题设置', { exact: true }).waitFor();
await mp.getByRole('button', { name: /显示悬浮操作按钮/ }).click();
await mnav.getByRole('button', { name: '首页', exact: true }).click();
await mp.getByRole('button', { name: '创建', exact: true }).waitFor();
ok('390×844 移动端：全屏 HyperCeiler 风格欢迎页、4 步 OOBE、全部五页与关于页无横向溢出、大标题与 5 项悬浮底部导航正常');
await mobile.close();

await browser.close();
await new Promise((resolve) => server.close(resolve));
assert.deepEqual(errors, [], 'browser errors: ' + errors.join(' | '));
console.log('\nALL ' + passed + ' CHECKS PASSED');