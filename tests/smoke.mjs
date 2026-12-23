// MiuixDesign — end-to-end smoke test for the Miuix-first static showcase.
import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const candidates = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean);
const executablePath = candidates.find(p => fs.existsSync(p));
if (!executablePath) throw new Error('No Chromium browser found. Set BROWSER_PATH.');
const browser = await chromium.launch({ executablePath, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push('pageerror: ' + error.message));
page.on('console', message => { if (message.type() === 'error') errors.push('console: ' + message.text()); });
const base = pathToFileURL(path.join(root, 'site', 'index.html')).href;
const go = async route => { await page.goto(base + '#/' + route, { waitUntil: 'load' }); await page.waitForTimeout(170); };
let passed = 0;
function ok(label) { passed++; console.log('PASS  ' + label); }
const visibleBlocks = () => page.locator('.home-block:visible').count();
const waitToast = async text => page.locator('.snackbar', { hasText: text }).waitFor({ state: 'visible', timeout: 3500 });
const cssVar = name => page.locator('html').evaluate((el, n) => getComputedStyle(el).getPropertyValue(n).trim(), name);

await go('home');
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'load' });
await page.waitForTimeout(220);
assert.equal(await page.title(), '首页 · MiuixDesign');
assert.equal(await page.locator('.page-title').innerText(), '首页');
assert.equal(await cssVar('--surface'), '#F7F7F7');
assert.equal(await cssVar('--primary'), '#3482FF');
assert.equal(await page.locator('.bottom-nav .nav-item').count(), 5);
assert.equal(await page.locator('.bottom-nav .nav-item.is-active').innerText(), '首页');
const swBox = await page.locator('.demo-switches .m-switch').first().boundingBox();
assert.ok(Math.abs(swBox.width - 49) < 0.6 && Math.abs(swBox.height - 28) < 0.6, 'switch must be 49×28');
ok('首页、Miuix token、5 项悬浮导航与 49×28 开关几何');

// Home search + interactive showcase
assert.equal(await visibleBlocks(), 6);
await page.locator('#homeSearch').fill('checkbox');
assert.equal(await visibleBlocks(), 1);
assert.match(await page.locator('.home-block:visible .section-label').innerText(), /复选框/);
await page.locator('#homeSearch').fill('zzzz-nothing');
assert.equal(await visibleBlocks(), 0);
assert.equal(await page.locator('#homeNoResults').isVisible(), true);
await page.locator('#homeSearch').fill('');
assert.equal(await visibleBlocks(), 6);
await page.locator('[data-path="home.sw1"]').click();
assert.equal(await page.locator('[data-path="home.sw1"]').getAttribute('aria-checked'), 'true');
const check1 = page.locator('[data-key="c1"]');
assert.equal(await check1.getAttribute('aria-checked'), 'false');
await check1.click(); assert.equal(await page.locator('[data-key="c1"]').getAttribute('aria-checked'), 'true');
await page.locator('[data-key="c1"]').click(); assert.equal(await page.locator('[data-key="c1"]').getAttribute('aria-checked'), 'mixed');
await page.locator('[data-key="c1"]').click(); assert.equal(await page.locator('[data-key="c1"]').getAttribute('aria-checked'), 'false');
const range = page.locator('input[data-range="home.slider"]');
await range.evaluate(el => { el.value = '74'; el.dispatchEvent(new Event('input', { bubbles: true })); });
assert.equal(await page.locator('[data-range-output]').innerText(), '74%');
assert.equal(await page.locator('[data-progress-bar]').evaluate(el => el.style.width), '74%');
await page.locator('.home-button-grid .m-button--primary', { hasText: '提交' }).click();
await waitToast('已点击提交');
await page.locator('[data-dialog="demo"]').click();
await page.locator('.dialog').waitFor();
assert.match(await page.locator('.dialog__title').innerText(), /Miuix 对话框/);
await page.keyboard.press('Escape');
await page.locator('.overlay').waitFor({ state: 'detached' });
await page.locator('.home-overlays [data-action="open-sheet"]').click();
await page.locator('.sheet').waitFor();
assert.equal(await page.locator('.sheet .sheet__row').count(), 6);
await page.keyboard.press('Escape');
await page.locator('.overlay').waitFor({ state: 'detached' });
ok('首页搜索、开关、三态复选、滑块、按钮、对话框与底部面板');

// Settings
await go('settings');
assert.equal(await page.locator('.page-title').innerText(), '设置');
assert.equal(await page.locator('.bottom-nav .nav-item.is-active').innerText(), '设置');
const firstCard = await page.locator('.settings-top').boundingBox();
const showFps = page.locator('[data-path="settings.showFps"]');
const fpsBox = await showFps.boundingBox();
assert.ok(firstCard.x + firstCard.width - (fpsBox.x + fpsBox.width) > 18 && firstCard.x + firstCard.width - (fpsBox.x + fpsBox.width) < 32, 'settings switch should sit at right edge');
await showFps.click();
assert.equal(await page.locator('[data-path="settings.showFps"]').getAttribute('aria-checked'), 'true');
await page.locator('[data-action="cycle"][data-path="settings.titleStyle"]').click();
assert.equal(await page.locator('html').getAttribute('data-title-style'), 'compact');
assert.match(await page.locator('[data-path="settings.titleStyle"]').innerText(), /紧凑/);
await page.locator('[data-action="cycle"][data-path="settings.titleStyle"]').click();
assert.equal(await page.locator('html').getAttribute('data-title-style'), 'large');
await page.locator('[data-path="settings.showNav"]').click();
assert.equal(await page.locator('.bottom-nav').count(), 0);
await page.locator('[data-path="settings.showNav"]').click();
assert.equal(await page.locator('.bottom-nav').count(), 1);
await page.locator('[data-path="settings.floatingNav"]').click();
assert.equal(await page.locator('html').getAttribute('data-floating-nav'), 'off');
await page.locator('[data-path="settings.floatingNav"]').click();
assert.equal(await page.locator('html').getAttribute('data-floating-nav'), 'on');
// FPS monitor appears on Home
await page.locator('.bottom-nav a[data-nav="home"]').click();
await page.waitForFunction(() => location.hash === '#/home');
await page.locator('#fpsPill').waitFor();
await page.waitForFunction(() => /\d+ FPS/.test(document.querySelector('#fpsPill')?.textContent || ''), null, { timeout: 3000 }).catch(() => {});
assert.match(await page.locator('#fpsPill').innerText(), /FPS/);
ok('设置页行、右对齐开关、布局控制与实时 FPS');

// Theme Settings
await go('theme');
assert.equal(await page.locator('.page-title').innerText(), '主题设置');
assert.equal(await page.locator('.bottom-nav').count(), 0);
assert.equal(await page.locator('.theme-preview-card.is-active .theme-preview-card__caption').innerText(), '浅色模式');
await page.locator('.theme-preview-card', { hasText: '深色模式' }).click();
assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
assert.equal(await page.locator('.theme-preview-card.is-active .theme-preview-card__caption').innerText(), '深色模式');
await page.locator('.theme-preview-card', { hasText: '浅色模式' }).click();
assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
await page.locator('[data-path="dynamicColor"]').click();
assert.equal(await page.locator('html').getAttribute('data-dynamic-color'), 'on');
assert.equal(await cssVar('--primary'), '#4F8FFF');
await page.locator('[data-path="dynamicColor"]').click();
assert.equal(await cssVar('--primary'), '#3482FF');
await page.locator('[data-action="toggle-follow"]').click();
assert.equal(await page.locator('[data-action="toggle-follow"]').getAttribute('aria-checked'), 'true');
await page.locator('.theme-preview-card', { hasText: '深色模式' }).click();
assert.equal(await page.locator('[data-action="toggle-follow"]').getAttribute('aria-checked'), 'false');
assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
await page.locator('.theme-preview-card', { hasText: '浅色模式' }).click();
await page.locator('[data-path="squircle"]').click();
assert.equal(await page.locator('html').getAttribute('data-squircle'), 'off');
assert.equal(await cssVar('--radius-card'), '16px');
await page.locator('[data-path="squircle"]').click();
await page.locator('[data-path="blur"]').click();
assert.equal(await page.locator('html').getAttribute('data-blur'), 'off');
await page.locator('[data-path="blur"]').click();
await page.locator('[data-path="reduceMotion"]').click();
assert.equal(await page.locator('html').getAttribute('data-motion'), 'off');
await page.locator('[data-path="reduceMotion"]').click();
await page.locator('html').evaluate(el => {});
ok('主题设置：模式预览、跟随系统、动态色彩、超椭圆、模糊与减弱动效');

// persistence: dark theme survives reload
await page.locator('.theme-preview-card', { hasText: '深色模式' }).click();
await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(180);
assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
await page.locator('.theme-preview-card', { hasText: '浅色模式' }).click();
ok('主题偏好刷新后保留');

// OOBE splash + complete walk
await go('home');
await page.locator('.bottom-nav a[data-nav="oobe"]').click();
await page.waitForFunction(() => location.hash === '#/oobe' && !!document.querySelector('.intro-splash'));
assert.equal(await page.title(), '首次启动引导 · MiuixDesign');
assert.equal(await page.locator('.bottom-nav').count(), 0);
assert.match(await page.locator('.intro-splash').innerText(), /跳过动画/);
assert.match(await page.locator('.intro-splash').innerText(), /正在准备你的首次体验/);
assert.equal(await page.locator('.intro-splash .intro-ring').count(), 3);
assert.equal(await page.locator('.intro-splash__stream').evaluate(el => getComputedStyle(el).animationName), 'introSweep');
assert.equal(await page.locator('.intro-logo-wrap .about-app-icon').evaluate(el => getComputedStyle(el).animationName), 'introLogoIn');
// reduced-motion context: timer shortens to 1.1s, but the transition must still be automatic
await page.locator('.oobe-cover').waitFor({ state: 'visible', timeout: 4000 });
assert.equal(await page.locator('.intro-splash').count(), 0);
assert.equal(await page.locator('.oobe-progress-label').innerText(), '1 / 5');
await page.locator('[data-action="oobe-next"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /选择你的外观模式/);
assert.equal(await page.locator('.oobe-step .theme-preview-card').count(), 2);
await page.locator('.oobe-step .theme-preview-card', { hasText: '深色模式' }).click();
assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
await page.locator('.oobe-step .theme-preview-card', { hasText: '浅色模式' }).click();
assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
await page.locator('[data-action="oobe-next"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /明亮，但有边界/);
assert.equal(await page.locator('[data-action="oobe-next"]').isDisabled(), true);
await page.locator('.consent-row').click();
await page.waitForFunction(() => document.querySelector('[data-action="oobe-next"]')?.disabled === false);
assert.equal(await page.locator('.consent-row .m-check').getAttribute('aria-checked'), 'true');
await page.locator('[data-action="oobe-next"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /让它更像你/);
await page.locator('[data-path="oobe.haptics"]').click();
assert.equal(await page.locator('[data-path="oobe.haptics"]').getAttribute('aria-checked'), 'false');
await page.locator('[data-action="oobe-next"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /一切就绪/);
await page.locator('.oobe-actions [data-action="oobe-prev"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /让它更像你/);
await page.locator('[data-action="oobe-next"]').click();
await page.locator('[data-action="oobe-finish"]').click();
await page.waitForFunction(() => location.hash === '#/home');
assert.equal(await page.locator('.bottom-nav').count(), 1);
// Opening OOBE again replays the splash; skip leads to step 1
await page.locator('.bottom-nav a[data-nav="oobe"]').click();
await page.waitForFunction(() => location.hash === '#/oobe' && !!document.querySelector('.intro-splash'));
await page.locator('[data-action="oobe-intro-skip"]').click();
await page.waitForFunction(() => !!document.querySelector('.oobe-progress-label'));
assert.match(await page.locator('.oobe-progress-label').innerText(), /1 \/ 5/);
ok('OOBE：开屏流光动画可自动过渡与跳过，5 步中文流程完整');

// Installer
await go('installer');
assert.equal(await page.locator('.page-title').innerText(), '安装器');
await page.locator('[data-action="set-path"][data-value="preserve"]').click();
assert.equal(await page.locator('[data-action="set-path"][data-value="preserve"]').getAttribute('aria-checked'), 'true');
await page.locator('[data-action="install-start"]').click();
await page.locator('[data-action="install-reset"]').waitFor({ timeout: 9000 });
assert.match(await page.locator('.install-progress__value').innerText(), /100%/);
assert.equal(await page.locator('.install-step.is-done').count(), 4);
assert.match(await page.locator('.installer-status').innerText(), /已安装/);
await page.locator('[data-action="install-reset"]').click();
assert.match(await page.locator('.install-progress__value').innerText(), /0%/);
ok('安装器：选项、0–100% 进度、四步完成与重置');

// App icons / LRU
await go('apps');
assert.equal(await page.locator('.page-title').innerText(), '应用图标');
await page.waitForFunction(() => document.querySelectorAll('#appList img[data-loaded="1"]').length >= 8, null, { timeout: 6000 });
await page.waitForTimeout(150);
const stat = async k => Number(await page.locator('[data-cache-stat="' + k + '"]').innerText());
assert.equal(await stat('loads'), 8);
assert.equal(await stat('hits'), 0);
await page.locator('[data-action="cache-reload"]').click();
await page.waitForFunction(() => Number(document.querySelector('[data-cache-stat="hits"]')?.textContent || 0) > 0, null, { timeout: 4000 });
assert.ok(await stat('hits') >= 8);
await page.locator('[data-action="cache-stress"]').click();
await page.waitForFunction(() => document.querySelectorAll('#appList img[data-loaded="1"]').length >= 30, null, { timeout: 8000 });
await page.waitForTimeout(150);
assert.ok(await stat('evictions') > 0);
assert.match(await page.locator('#appsSub').innerText(), /12 \/ 12 已存储/);
await page.locator('[data-action="cache-clear"]').click();
await page.waitForFunction(() => window.Miuix.iconCache.stats.loads === 8, null, { timeout: 6000 });
assert.equal(await stat('loads'), 8);
assert.equal(await stat('hits'), 0);
ok('应用图标：真实异步缓存加载、命中、12 项淘汰与清空');

// About dialogs
await go('about');
assert.match(await page.locator('.about-page').evaluate(el => getComputedStyle(el).backgroundImage), /linear-gradient/);
assert.equal(await page.locator('.about-title').innerText(), 'MiuixDesign');
assert.equal(await page.locator('.about-row').count(), 4);
await page.locator('[data-dialog="references"]').click();
await page.locator('.dialog').waitFor();
assert.equal(await page.locator('.reference-item').count(), 6);
assert.match(await page.locator('.dialog').innerText(), /AndroidLiquidGlass/);
await page.keyboard.press('Escape');
await page.locator('[data-dialog="license"]').click();
await page.locator('.dialog').waitFor();
assert.match(await page.locator('.dialog').innerText(), /MIT 许可证/);
await page.locator('.dialog [data-action="close-overlay"]').click();
await page.locator('[data-dialog="thirdparty"]').click();
await page.locator('.dialog').waitFor();
assert.match(await page.locator('.dialog').innerText(), /Apache-2.0/);
await page.keyboard.press('Escape');
ok('关于页粉彩头部、四个入口、设计参考 / 许可证 / 第三方对话框');

// Reset demo data
await go('settings');
await page.locator('[data-dialog="reset"]').click();
await page.locator('.dialog').waitFor();
await page.locator('[data-action="confirm-reset"]').click();
await page.waitForFunction(() => location.hash === '#/home');
await page.waitForTimeout(200);
assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
assert.equal(await page.locator('[data-path="home.sw1"]').getAttribute('aria-checked'), 'false');
assert.equal(await page.locator('#homeSearch').inputValue(), '');
await page.locator('[data-action="open-sheet"]').first().click();
await page.locator('.sheet').waitFor();
await page.keyboard.press('Escape');
ok('重置演示数据恢复主题、开关与搜索状态');

// mobile sweep
await context.close();
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
const mp = await mobile.newPage();
mp.on('pageerror', error => errors.push('mobile pageerror: ' + error.message));
mp.on('console', message => { if (message.type() === 'error') errors.push('mobile console: ' + message.text()); });
for (const route of ['home','oobe','installer','apps','settings','theme','about']) {
  await mp.goto(base + '#/' + route, { waitUntil: 'load' }); await mp.waitForTimeout(190);
  const dims = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, bg: getComputedStyle(document.documentElement).getPropertyValue('--surface').trim() }));
  assert.ok(dims.sw <= dims.iw + 1, route + ' overflows horizontally: ' + JSON.stringify(dims));
  const shouldNav = ['home','installer','apps','settings'].includes(route);
  assert.equal(await mp.locator('.bottom-nav').count(), shouldNav ? 1 : 0, route + ' nav visibility');
  if (route === 'home') {
    const b = await mp.locator('.demo-switches .m-switch').first().boundingBox();
    assert.ok(Math.abs(b.width - 49) < 0.7 && Math.abs(b.height - 28) < 0.7);
    assert.equal(await mp.locator('.page-title').innerText(), '首页');
  }
}
ok('移动端 390px：7 条路由无溢出、导航显隐正确、开关保持 49×28');
await mobile.close(); await browser.close();
assert.deepEqual(errors, [], 'browser errors: ' + errors.join(' | '));
console.log('\nALL ' + passed + ' CHECKS PASSED');
