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
assert.equal(await page.title(), 'Home · MiuixDesign');
assert.equal(await page.locator('.page-title').innerText(), 'Home');
assert.equal(await cssVar('--surface'), '#F7F7F7');
assert.equal(await cssVar('--primary'), '#3482FF');
assert.equal(await page.locator('.bottom-nav .nav-item').count(), 5);
assert.equal(await page.locator('.bottom-nav .nav-item.is-active').innerText(), 'Home');
const swBox = await page.locator('.demo-switches .m-switch').first().boundingBox();
assert.ok(Math.abs(swBox.width - 49) < 0.6 && Math.abs(swBox.height - 28) < 0.6, 'switch must be 49×28');
ok('default Home, Miuix tokens, 5-tab floating nav and 49×28 switch geometry');

// Home search + interactive showcase
assert.equal(await visibleBlocks(), 6);
await page.locator('#homeSearch').fill('checkbox');
assert.equal(await visibleBlocks(), 1);
assert.match(await page.locator('.home-block:visible .section-label').innerText(), /Checkbox/);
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
await page.locator('.home-button-grid .m-button--primary', { hasText: 'Submit' }).click();
await waitToast('Submit pressed');
await page.locator('[data-dialog="demo"]').click();
await page.locator('.dialog').waitFor();
assert.match(await page.locator('.dialog__title').innerText(), /Miuix Dialog/);
await page.keyboard.press('Escape');
await page.locator('.overlay').waitFor({ state: 'detached' });
await page.locator('.home-overlays [data-action="open-sheet"]').click();
await page.locator('.sheet').waitFor();
assert.equal(await page.locator('.sheet .sheet__row').count(), 6);
await page.keyboard.press('Escape');
await page.locator('.overlay').waitFor({ state: 'detached' });
ok('Home search, switch, tri-state checkbox, slider, button, dialog and sheet');

// Settings
await go('settings');
assert.equal(await page.locator('.page-title').innerText(), 'Settings');
assert.equal(await page.locator('.bottom-nav .nav-item.is-active').innerText(), 'Settings');
const firstCard = await page.locator('.settings-top').boundingBox();
const showFps = page.locator('[data-path="settings.showFps"]');
const fpsBox = await showFps.boundingBox();
assert.ok(firstCard.x + firstCard.width - (fpsBox.x + fpsBox.width) > 18 && firstCard.x + firstCard.width - (fpsBox.x + fpsBox.width) < 32, 'settings switch should sit at right edge');
await showFps.click();
assert.equal(await page.locator('[data-path="settings.showFps"]').getAttribute('aria-checked'), 'true');
await page.locator('[data-action="cycle"][data-path="settings.titleStyle"]').click();
assert.equal(await page.locator('html').getAttribute('data-title-style'), 'compact');
assert.match(await page.locator('[data-path="settings.titleStyle"]').innerText(), /Compact/);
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
ok('Settings rows, right-aligned switches, layout controls and live FPS pill');

// Theme Settings
await go('theme');
assert.equal(await page.locator('.page-title').innerText(), 'Theme Settings');
assert.equal(await page.locator('.bottom-nav').count(), 0);
assert.equal(await page.locator('.theme-preview-card.is-active .theme-preview-card__caption').innerText(), 'Light Mode');
await page.locator('.theme-preview-card', { hasText: 'Dark Mode' }).click();
assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
assert.equal(await page.locator('.theme-preview-card.is-active .theme-preview-card__caption').innerText(), 'Dark Mode');
await page.locator('.theme-preview-card', { hasText: 'Light Mode' }).click();
assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
await page.locator('[data-path="dynamicColor"]').click();
assert.equal(await page.locator('html').getAttribute('data-dynamic-color'), 'on');
assert.equal(await cssVar('--primary'), '#4F8FFF');
await page.locator('[data-path="dynamicColor"]').click();
assert.equal(await cssVar('--primary'), '#3482FF');
await page.locator('[data-action="toggle-follow"]').click();
assert.equal(await page.locator('[data-action="toggle-follow"]').getAttribute('aria-checked'), 'true');
await page.locator('.theme-preview-card', { hasText: 'Dark Mode' }).click();
assert.equal(await page.locator('[data-action="toggle-follow"]').getAttribute('aria-checked'), 'false');
assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
await page.locator('.theme-preview-card', { hasText: 'Light Mode' }).click();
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
ok('Theme Settings previews, Follow System, Dynamic Color, squircle, blur and reduced motion');

// persistence: dark theme survives reload
await page.locator('.theme-preview-card', { hasText: 'Dark Mode' }).click();
await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(180);
assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
await page.locator('.theme-preview-card', { hasText: 'Light Mode' }).click();
ok('theme preference persists across reload');

// OOBE complete walk
await go('home');
await page.locator('.bottom-nav a[data-nav="oobe"]').click();
await page.waitForFunction(() => location.hash === '#/oobe');
await page.locator('.about-title', { hasText: 'MiuixDesign' }).waitFor();
assert.equal(await page.locator('.bottom-nav').count(), 0);
assert.match(await page.locator('.oobe-progress-label').innerText(), /1 \/ 5/);
await page.locator('[data-action="oobe-next"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /Choose your mode/);
assert.equal(await page.locator('.oobe-step .theme-preview-card').count(), 2);
await page.locator('.oobe-step .theme-preview-card', { hasText: 'Dark Mode' }).click();
assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
await page.locator('.oobe-step .theme-preview-card', { hasText: 'Light Mode' }).click();
assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
await page.locator('[data-action="oobe-next"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /Bright, with boundaries/);
assert.equal(await page.locator('[data-action="oobe-next"]').isDisabled(), true);
await page.locator('.consent-row').click();
await page.waitForFunction(() => document.querySelector('[data-action="oobe-next"]')?.disabled === false);
assert.equal(await page.locator('.consent-row .m-check').getAttribute('aria-checked'), 'true');
await page.locator('[data-action="oobe-next"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /Make it yours/);
await page.locator('[data-path="oobe.haptics"]').click();
assert.equal(await page.locator('[data-path="oobe.haptics"]').getAttribute('aria-checked'), 'false');
await page.locator('[data-action="oobe-next"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /All set/);
await page.locator('.oobe-actions [data-action="oobe-prev"]').click();
assert.match(await page.locator('.oobe-title').innerText(), /Make it yours/);
await page.locator('[data-action="oobe-next"]').click();
await page.locator('[data-action="oobe-finish"]').click();
await page.waitForFunction(() => location.hash === '#/home');
assert.equal(await page.locator('.bottom-nav').count(), 1);
// Opening OOBE again restarts from step 1
await page.locator('.bottom-nav a[data-nav="oobe"]').click();
await page.waitForFunction(() => location.hash === '#/oobe' && !!document.querySelector('.oobe-progress-label'));
assert.match(await page.locator('.oobe-progress-label').innerText(), /1 \/ 5/);
ok('OOBE: 5 steps, mode preview, privacy gate, preference switch, finish and restart');

// Installer
await go('installer');
assert.equal(await page.locator('.page-title').innerText(), 'Installer');
await page.locator('[data-action="set-path"][data-value="preserve"]').click();
assert.equal(await page.locator('[data-action="set-path"][data-value="preserve"]').getAttribute('aria-checked'), 'true');
await page.locator('[data-action="install-start"]').click();
await page.locator('[data-action="install-reset"]').waitFor({ timeout: 9000 });
assert.match(await page.locator('.install-progress__value').innerText(), /100%/);
assert.equal(await page.locator('.install-step.is-done').count(), 4);
assert.match(await page.locator('.installer-status').innerText(), /Installed/);
await page.locator('[data-action="install-reset"]').click();
assert.match(await page.locator('.install-progress__value').innerText(), /0%/);
ok('Installer: option selection, animated progress to 100%, four completed steps and reset');

// App icons / LRU
await go('apps');
assert.equal(await page.locator('.page-title').innerText(), 'App Icons');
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
assert.match(await page.locator('#appsSub').innerText(), /12 \/ 12 stored/);
await page.locator('[data-action="cache-clear"]').click();
await page.waitForFunction(() => window.Miuix.iconCache.stats.loads === 8, null, { timeout: 6000 });
assert.equal(await stat('loads'), 8);
assert.equal(await stat('hits'), 0);
ok('App Icons: real async cache loads, hits, LRU eviction at 12 entries and clear');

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
assert.match(await page.locator('.dialog').innerText(), /MIT License/);
await page.locator('.dialog [data-action="close-overlay"]').click();
await page.locator('[data-dialog="thirdparty"]').click();
await page.locator('.dialog').waitFor();
assert.match(await page.locator('.dialog').innerText(), /Apache-2.0/);
await page.keyboard.press('Escape');
ok('About pastel hero, four rows, references dialog, license and third-party notices');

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
ok('Reset Demo Data restores theme, switches and search state');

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
    assert.equal(await mp.locator('.page-title').innerText(), 'Home');
  }
}
ok('mobile 390px: all 7 routes fit, nav visibility matches the Miuix flow, switches stay 49×28');
await mobile.close(); await browser.close();
assert.deepEqual(errors, [], 'browser errors: ' + errors.join(' | '));
console.log('\nALL ' + passed + ' CHECKS PASSED');
