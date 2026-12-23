// Capture MiuixDesign documentation screenshots (requires playwright-core + Edge/Chromium).
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'docs', 'screenshots');
fs.mkdirSync(out, { recursive: true });
const candidates = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean);
const executablePath = candidates.find(p => fs.existsSync(p));
if (!executablePath) throw new Error('No browser found; set BROWSER_PATH.');
const browser = await chromium.launch({ executablePath, headless: true });
const base = pathToFileURL(path.join(root, 'site', 'index.html')).href;
const snap = async (page, name) => { await page.waitForTimeout(430); await page.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 90, animations: 'disabled' }); console.log('captured', name); };
// Normal-motion context for the OOBE opening animation frame.
const motion = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
const motionPage = await motion.newPage();
await motionPage.goto(base + '#/oobe', { waitUntil: 'load' }); await motionPage.locator('.intro-splash').waitFor();
await motionPage.waitForTimeout(940); await motionPage.screenshot({ path: path.join(out, 'oobe-splash.jpg'), type: 'jpeg', quality: 90 }); console.log('captured oobe-splash');
await motion.close();
const desktop = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
const page = await desktop.newPage();
await page.goto(base + '#/home', { waitUntil: 'load' }); await page.evaluate(() => localStorage.clear());
for (const [route, name, waitFor] of [['home','home','.demo-checks'],['settings','settings','.settings-top'],['theme','theme','.theme-cards'],['about','about','.about-cards'],['installer','installer','.installer-app']]) {
  await page.goto(base + '#/' + route, { waitUntil: 'load' }); if (waitFor) await page.locator(waitFor).first().waitFor(); await snap(page, name);
}
await page.goto(base + '#/apps', { waitUntil: 'load' });
await page.waitForFunction(() => document.querySelectorAll('#appList img[data-loaded="1"]').length >= 8, null, { timeout: 6000 }).catch(() => {});
await snap(page, 'apps');
// OOBE flow in light mode
await page.goto(base + '#/oobe', { waitUntil: 'load' }); await page.locator('.oobe-cover').waitFor(); await snap(page, 'oobe-welcome');
await page.locator('[data-action="oobe-next"]').click(); await page.locator('.oobe-step').waitFor(); await snap(page, 'oobe-theme');
await page.locator('[data-action="oobe-next"]').click(); await page.locator('.privacy-row').first().waitFor(); await snap(page, 'oobe-privacy');
await page.locator('.consent-row').click(); await page.locator('[data-action="oobe-next"]:not([disabled])').waitFor(); await page.waitForTimeout(150); await snap(page, 'oobe-privacy-checked');
await page.locator('[data-action="oobe-next"]').click(); await page.locator('.oobe-step').waitFor(); await snap(page, 'oobe-preferences');
await page.locator('[data-action="oobe-next"]').click(); await page.locator('.oobe-finish').waitFor(); await snap(page, 'oobe-finish');
// Go to Theme Settings and switch to dark for dark screenshots
await page.goto(base + '#/theme', { waitUntil: 'load' }); await page.waitForTimeout(250);
await page.locator('.theme-preview-card', { hasText: '深色模式' }).click(); await page.waitForTimeout(300); await snap(page, 'theme-dark');
await page.goto(base + '#/home', { waitUntil: 'load' }); await snap(page, 'home-dark');
await page.goto(base + '#/about', { waitUntil: 'load' }); await snap(page, 'about-dark');
await desktop.close();
// Mobile screenshots
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
const mp = await mobile.newPage();
await mp.goto(base + '#/home', { waitUntil: 'load' }); await mp.evaluate(() => localStorage.clear()); await mp.reload({ waitUntil: 'load' }); await snap(mp, 'mobile-home');
for (const [route, name, waitFor] of [['settings','mobile-settings','.settings-top'],['theme','mobile-theme','.theme-cards'],['about','mobile-about','.about-cards']]) {
  await mp.goto(base + '#/' + route, { waitUntil: 'load' }); await mp.locator(waitFor).first().waitFor(); await snap(mp, name);
}
await mp.goto(base + '#/oobe', { waitUntil: 'load' }); await mp.locator('.oobe-cover').waitFor(); await snap(mp, 'mobile-oobe');
await mp.locator('[data-action="oobe-next"]').click(); await mp.locator('.oobe-step').waitFor(); await snap(mp, 'mobile-oobe-theme');
await mobile.close(); await browser.close();
console.log('screenshots written to ' + out);
