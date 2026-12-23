/* MiuixDesign — Miuix-first HTML showcase. Vanilla JS, no build step, no external requests. */
(function () {
  'use strict';
  var STORAGE_KEY = 'miuixdesign:miuix:v1';
  var REPO_URL = 'https://github.com/xinya28/MiuixDesign';
  var DEFAULTS = {
    theme: 'light', followSystem: false, dynamicColor: false, squircle: true, blur: true,
    scrollHaptic: true, haptics: true, reduceMotion: false,
    settings: { showFps: false, showTitles: true, titleStyle: 'large', showNav: true, navBadge: true, floatingNav: true, navStyle: 'glass' },
    home: { search: '', sw1: false, sw2: true, checks: { c1: false, c2: true, c3: 'mixed' }, slider: 60 },
    oobe: { step: 0, accepted: false, haptics: true, reminders: true, completed: false },
    installer: { status: 'idle', progress: 0, option: 'recommended' },
    ui: { dialog: null, sheet: null, appsBatch: false }
  };
  var NAV_ITEMS = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'oobe', label: 'OOBE', icon: 'sparkles', dot: true },
    { id: 'installer', label: 'Installer', icon: 'box' },
    { id: 'apps', label: 'Apps', icon: 'apps' },
    { id: 'settings', label: 'Settings', icon: 'settings' }
  ];
  var NAV_ROUTES = ['home', 'installer', 'apps', 'settings'];
  var TITLES = { home: 'Home', oobe: 'OOBE', installer: 'Installer', apps: 'App Icons', settings: 'Settings', theme: 'Theme Settings', about: 'About' };
  var REFERENCES = [
    { name: 'Miuix', owner: 'compose-miuix-ui', role: 'Color tokens, switch geometry, grouped cards and floating tab bar', url: 'https://github.com/compose-miuix-ui/miuix' },
    { name: 'AndroidX · Jetpack Compose', owner: 'androidx / Google', role: 'Declarative UI, state-driven views and semantic controls', url: 'https://github.com/androidx/androidx' },
    { name: 'AndroidLiquidGlass', owner: 'Kyant0', role: 'Glass lens vocabulary and damped motion inspiration', url: 'https://github.com/Kyant0/AndroidLiquidGlass' },
    { name: 'HyperCeiler', owner: 'ReChronoRain', role: 'OOBE step flow, local privacy notice and vector icon language', url: 'https://github.com/ReChronoRain/HyperCeiler' },
    { name: 'InstallerX-Revived', owner: 'wxxsfxyzm', role: 'About hero hierarchy, version card and install flow structure', url: 'https://github.com/wxxsfxyzm/InstallerX-Revived' },
    { name: 'KernelSU', owner: 'tiann', role: 'Async app-icon LRU cache with bounded capacity', url: 'https://github.com/tiann/KernelSU' }
  ];

  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
  function merge(base, extra) {
    var out = clone(base);
    if (!isObj(extra)) return out;
    Object.keys(extra).forEach(function (k) {
      if (isObj(out[k]) && isObj(extra[k])) out[k] = merge(out[k], extra[k]);
      else if (extra[k] !== undefined) out[k] = clone(extra[k]);
    });
    return out;
  }
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) { saved = {}; }
  var state = merge(DEFAULTS, saved);
  state.followSystem = !!state.followSystem;
  if (state.followSystem) state.theme = 'auto';
  else if (state.theme === 'auto' || (state.theme !== 'light' && state.theme !== 'dark')) state.theme = 'light';
  if (!state.installer || state.installer.status === 'running') state.installer = { status: 'idle', progress: 0, option: (state.installer && state.installer.option) || 'recommended' };
  if (!state.settings) state.settings = clone(DEFAULTS.settings);
  if (!state.home || !state.home.checks) state.home = clone(DEFAULTS.home);
  var homeChecks = state.home.checks || {};
  ['c1', 'c2', 'c3'].forEach(function (k) { if (homeChecks[k] === undefined) homeChecks[k] = DEFAULTS.home.checks[k]; });
  state.home.checks = homeChecks;
  state.ui = state.ui || {};
  state.ui.dialog = null; state.ui.sheet = null;
  if (state.ui.appsBatch !== true) state.ui.appsBatch = false;
  function persist() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {} }
  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function getPath(path) { var parts = path.split('.'), obj = state; for (var i = 0; i < parts.length; i++) { if (obj == null) return undefined; obj = obj[parts[i]]; } return obj; }
  function setPath(path, value) { var parts = path.split('.'), obj = state; for (var i = 0; i < parts.length - 1; i++) { if (!isObj(obj[parts[i]])) obj[parts[i]] = {}; obj = obj[parts[i]]; } obj[parts[parts.length - 1]] = value; }
  function darkMedia() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; }
  function resolveTheme() { if (state.followSystem || state.theme === 'auto') return darkMedia() ? 'dark' : 'light'; return state.theme === 'dark' ? 'dark' : 'light'; }
  function applyTheme() {
    var html = document.documentElement, dark = resolveTheme() === 'dark';
    html.dataset.theme = dark ? 'dark' : 'light';
    html.dataset.squircle = state.squircle ? 'on' : 'off';
    html.dataset.dynamicColor = state.dynamicColor ? 'on' : 'off';
    html.dataset.blur = state.blur ? 'on' : 'off';
    html.dataset.floatingNav = state.settings.floatingNav ? 'on' : 'off';
    html.dataset.navStyle = state.settings.navStyle === 'solid' ? 'solid' : 'glass';
    html.dataset.navBadge = state.settings.navBadge ? 'on' : 'off';
    html.dataset.hideTitles = state.settings.showTitles ? 'off' : 'on';
    html.dataset.titleStyle = state.settings.titleStyle === 'compact' ? 'compact' : 'large';
    var still = state.reduceMotion || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    html.dataset.motion = still ? 'off' : 'on';
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', dark ? '#000000' : '#F7F7F7');
  }
  function haptic() { try { if (state.haptics && navigator.vibrate) navigator.vibrate(8); } catch (e) {} }
  function toast(message, iconName) {
    var region = document.getElementById('snackbar-region'); if (!region) return;
    while (region.children.length >= 2) region.firstElementChild.remove();
    var el = document.createElement('div'); el.className = 'snackbar'; el.setAttribute('role', 'status');
    el.innerHTML = window.icon(iconName || 'check') + '<span>' + esc(message) + '</span>';
    region.appendChild(el); requestAnimationFrame(function () { el.classList.add('is-visible'); });
    setTimeout(function () { el.classList.remove('is-visible'); setTimeout(function () { el.remove(); }, 260); }, 2400);
  }

  /* ---------- Async LRU icon cache (KernelSU-inspired) ---------- */
  function AsyncIconCache(capacity) { this.capacity = capacity; this.entries = new Map(); this.inflight = new Map(); this.stats = { hits: 0, misses: 0, loads: 0, evictions: 0, dedupes: 0 }; }
  AsyncIconCache.prototype.load = function (key, loader) {
    var self = this;
    if (this.entries.has(key)) { var cached = this.entries.get(key); this.entries.delete(key); this.entries.set(key, cached); this.stats.hits++; return Promise.resolve(cached); }
    this.stats.misses++;
    if (this.inflight.has(key)) { this.stats.dedupes++; return this.inflight.get(key); }
    var p = Promise.resolve().then(loader).then(function (value) {
      self.inflight.delete(key); self.entries.set(key, value); self.stats.loads++;
      while (self.entries.size > self.capacity) { var oldest = self.entries.keys().next().value; self.entries.delete(oldest); self.stats.evictions++; }
      return value;
    }, function (err) { self.inflight.delete(key); throw err; });
    this.inflight.set(key, p); return p;
  };
  AsyncIconCache.prototype.clear = function () { this.entries.clear(); this.inflight.clear(); this.stats = { hits: 0, misses: 0, loads: 0, evictions: 0, dedupes: 0 }; };
  AsyncIconCache.prototype.keys = function () { return Array.from(this.entries.keys()); };
  var APPS = [
    { id: 'aurora-notes', name: 'Aurora Notes', meta: 'Notes · 18.4 MB', glyph: 'edit', color: '#5D91FF', color2: '#7674FF', version: '1.2.0' },
    { id: 'glass-weather', name: 'Miuix Weather', meta: 'Weather · 32.1 MB', glyph: 'cloud', color: '#3C98FF', color2: '#55C8F5', version: '3.4.2' },
    { id: 'lumen-music', name: 'Lumen Music', meta: 'Music · 46.8 MB', glyph: 'play', color: '#F36B8B', color2: '#FF9A78', version: '2.8.0' },
    { id: 'miuix-files', name: 'Miuix Files', meta: 'Files · 22.6 MB', glyph: 'folder', color: '#FFB348', color2: '#FF8C56', version: '1.7.4' },
    { id: 'pulse-health', name: 'Pulse Health', meta: 'Health · 28.3 MB', glyph: 'zap', color: '#F1677F', color2: '#FFA2B4', version: '4.0.1' },
    { id: 'focus-space', name: 'Focus Space', meta: 'Productivity · 17.9 MB', glyph: 'clock', color: '#4E83FF', color2: '#7B78FF', version: '1.9.2' },
    { id: 'prism-camera', name: 'Prism Camera', meta: 'Camera · 52.0 MB', glyph: 'images', color: '#303B69', color2: '#796CFF', version: '5.1.0' },
    { id: 'orbit-browser', name: 'Orbit Browser', meta: 'Browser · 66.2 MB', glyph: 'globe', color: '#288FD8', color2: '#5874FF', version: '8.3.5' },
    { id: 'calm-clock', name: 'Calm Clock', meta: 'Clock · 12.7 MB', glyph: 'clock', color: '#3B4356', color2: '#808DA8', version: '2.2.3' },
    { id: 'pocket-ledger', name: 'Pocket Ledger', meta: 'Finance · 14.5 MB', glyph: 'database', color: '#2B9D8E', color2: '#78C888', version: '1.5.6' },
    { id: 'halo-chat', name: 'Halo Chat', meta: 'Social · 38.9 MB', glyph: 'user', color: '#686BFF', color2: '#B780F3', version: '6.0.0' },
    { id: 'terminal-lite', name: 'Terminal Lite', meta: 'Tools · 8.2 MB', glyph: 'box', color: '#374257', color2: '#64718D', version: '0.9.8' }
  ];
  var EXTRA_NAMES = ['Spectrum Notes', 'Wave Mail', 'Atlas Maps', 'Studio Draw', 'Pixel Gallery', 'Quiet Reader', 'Nimbus Drive', 'Pulse Music', 'Nebula Tasks', 'Orbit Reader'];
  var EXTRA_GLYPHS = ['edit', 'bookmark', 'globe', 'images', 'folder', 'bookmark', 'cloud', 'play', 'check', 'bookmark'];
  var EXTRA_COLORS = [['#8A6CFF', '#E786FF'], ['#3C83FF', '#49CCFF'], ['#28A58E', '#8ACF7D'], ['#FF814A', '#FFC06A'], ['#B45EFF', '#5E8AFF'], ['#A17C55', '#E5BE87'], ['#3C98FF', '#6DC6FF'], ['#E85D80', '#FF9D78']];
  for (var ai = 0; ai < 18; ai++) {
    var pair = EXTRA_COLORS[ai % EXTRA_COLORS.length];
    APPS.push({ id: 'extra-' + ai, name: EXTRA_NAMES[ai % EXTRA_NAMES.length] + ' ' + (Math.floor(ai / EXTRA_NAMES.length) + 2), meta: 'Demo app · ' + (9 + ai) + ' MB', glyph: EXTRA_GLYPHS[ai % EXTRA_GLYPHS.length], color: pair[0], color2: pair[1], version: '1.' + ai + '.0' });
  }
  var iconCache = new AsyncIconCache(12);
  function appIconUrl(app) {
    var glyph = document.getElementById('i-' + app.glyph);
    var body = glyph ? glyph.innerHTML : '<circle cx="12" cy="12" r="5"/>';
    var gid = 'ag' + Math.abs(app.id.split('').reduce(function (a, c) { return a * 33 + c.charCodeAt(0); }, 21) % 90000);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="' + gid + '" x1="8" y1="4" x2="88" y2="94" gradientUnits="userSpaceOnUse"><stop stop-color="' + app.color + '"/><stop offset="1" stop-color="' + app.color2 + '"/></linearGradient></defs><rect width="96" height="96" rx="28" fill="url(#' + gid + ')"/><circle cx="76" cy="18" r="22" fill="#fff" opacity=".08"/><g color="#ffffff" transform="translate(25 25) scale(1.92)">' + body + '</g></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function loadAppIcon(app) { return new Promise(function (resolve) { setTimeout(function () { resolve(appIconUrl(app)); }, 60 + (app.id.length % 5) * 22); }); }
  function findApp(id) { for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return APPS[i]; return null; }
  function updateAppsStats() {
    var c = iconCache, s = c.stats;
    Array.prototype.forEach.call(document.querySelectorAll('[data-cache-stat]'), function (el) { var k = el.dataset.cacheStat; if (k in s) el.textContent = String(s[k]); });
    var sub = document.getElementById('appsSub'); if (sub) sub.textContent = 'Async LRU cache · ' + c.entries.size + ' / ' + c.capacity + ' stored';
  }
  function hydrateAppIcons() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll('img[data-app-icon]')); if (!imgs.length) return;
    imgs.forEach(function (img) {
      var app = findApp(img.dataset.appIcon); if (!app) return;
      iconCache.load(app.id + ':icon', function () { return loadAppIcon(app); }).then(function (url) { if (img.isConnected) { img.src = url; img.dataset.loaded = '1'; } updateAppsStats(); }).catch(function () {});
    });
    updateAppsStats();
  }

  /* ---------- template helpers ---------- */
  function switchBtn(path, label, disabled, force) {
    var on = force === undefined ? !!getPath(path) : !!force;
    return '<button type="button" class="m-switch" role="switch" aria-checked="' + on + '" aria-label="' + esc(label) + '"' + (disabled ? ' disabled' : '') + ' data-action="toggle-path" data-path="' + path + '"></button>';
  }
  function followSwitch() { return '<button type="button" class="m-switch" role="switch" aria-checked="' + !!state.followSystem + '" aria-label="Follow System" data-action="toggle-follow"></button>'; }
  function chevron(name, cls) { return icon(name, cls); }
  function rowChevron() { return icon('chevronRight', 'list-row__chevron'); }
  function valueArrows(text) { return '<span class="row-value-arrows">' + esc(text) + '<span class="row-chevrons">' + icon('chevronUp') + icon('chevronDown') + '</span></span>'; }
  function brandAppIcon() { return '<div class="about-app-icon" aria-hidden="true"><svg viewBox="0 0 96 96"><rect x="22" y="22" width="52" height="52" rx="17" fill="#3482FF"/><path d="M33 59V37l10 13 5-6 5 6 10-13v22" fill="none" stroke="#FFFFFF" stroke-width="5.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="68" cy="28" r="4.5" fill="#9DC3FF"/></svg></div>'; }
  function themeCardsMarkup() {
    var resolved = resolveTheme();
    function card(mode, label, darkBox) {
      var active = resolved === mode;
      var box = '<span class="theme-preview-card__box' + (darkBox ? ' theme-preview-card__box--dark' : '') + '"><i class="bar bar--long"></i><i class="bar bar--short"></i></span>';
      return '<button type="button" class="theme-preview-card' + (active ? ' is-active' : '') + '" data-action="set-theme" data-value="' + mode + '" aria-pressed="' + active + '"><span class="theme-preview-card__art">' + box + box + '</span><span class="theme-preview-card__caption">' + label + '</span></button>';
    }
    return '<div class="theme-cards" role="group" aria-label="Theme mode">' + card('light', 'Light Mode', false) + card('dark', 'Dark Mode', true) + '</div>';
  }
  function demoCheck(key, label, disabled, force) {
    var v = force === undefined ? state.home.checks[key] : force;
    var attr = v === true ? 'true' : v === 'mixed' ? 'mixed' : 'false';
    var ico = v === 'mixed' ? 'minus' : 'check';
    return '<button type="button" class="m-check" role="checkbox" aria-checked="' + attr + '" aria-label="' + esc(label) + '"' + (disabled ? ' disabled' : '') + ' data-action="cycle-check" data-key="' + key + '">' + icon(ico) + '</button>';
  }

  /* ---------- Home ---------- */
  function viewHome() {
    var fps = state.settings.showFps ? '<span class="fps-pill" id="fpsPill">60 FPS</span>' : '';
    var head = '<header class="page-head"><div class="page-head__copy"><h1 class="page-title">Home</h1></div><div class="page-actions">' + fps + '<a class="icon-btn" href="#/theme" aria-label="Theme Settings">' + icon('tune') + '</a><button type="button" class="icon-btn" data-action="open-sheet" data-sheet="home" aria-label="Explore more">' + icon('more') + '</button></div></header>';
    var html = '<section class="page page--home">' + head;
    html += '<div class="home-search"><p class="section-label" style="margin-left:21px">SearchBar</p><label class="searchbar">' + icon('search') + '<input id="homeSearch" type="search" placeholder="Search" aria-label="Search components" autocomplete="off" value="' + esc(state.home.search || '') + '"></label></div>';
    html += '<div class="card empty-card" id="homeNoResults" hidden>No matching components. Try “switch”, “button” or “slider”.</div>';
    html += '<div id="homeBlocks">';
    html += '<section class="home-block" data-search="basic component list title summary start end 基础 组件 列表">' +
      '<p class="section-label">Basic Component</p><div class="card basic-list">' +
      '<button type="button" class="list-row" data-action="toast" data-message="Basic Component pressed"><span class="list-row__start">Start</span><span class="list-row__main"><span class="list-row__title">Title</span><span class="list-row__summary">Summary</span></span><span class="list-row__end">End1</span><span class="list-row__end">End2</span></button>' +
      '<div class="list-row is-disabled" aria-disabled="true"><span class="list-row__start">Start</span><span class="list-row__main"><span class="list-row__title">Title</span><span class="list-row__summary">Summary</span></span><span class="list-row__end">End1</span><span class="list-row__end">End2</span></div>' +
      '</div></section>';
    html += '<section class="home-block" data-search="switch toggle 开关">' +
      '<p class="section-label">Switch</p><div class="card demo-switches">' +
      '<button type="button" class="m-switch" role="switch" aria-checked="' + !!state.home.sw1 + '" aria-label="Switch demo one" data-action="toggle-path" data-path="home.sw1"></button>' +
      '<button type="button" class="m-switch" role="switch" aria-checked="' + !!state.home.sw2 + '" aria-label="Switch demo two" data-action="toggle-path" data-path="home.sw2"></button>' +
      '<button type="button" class="m-switch" role="switch" aria-checked="false" aria-label="Disabled off switch" disabled></button>' +
      '<button type="button" class="m-switch" role="switch" aria-checked="true" aria-label="Disabled on switch" disabled></button>' +
      '</div></section>';
    html += '<section class="home-block" data-search="checkbox check 复选 勾选">' +
      '<p class="section-label">Checkbox</p><div class="card demo-checks">' +
      demoCheck('c1', 'Checkbox demo one') + demoCheck('c2', 'Checkbox demo two') + demoCheck('c3', 'Checkbox demo three') +
      demoCheck('x1', 'Disabled unchecked checkbox', true, false) + demoCheck('x2', 'Disabled checked checkbox', true, true) + demoCheck('x3', 'Disabled mixed checkbox', true, 'mixed') +
      '</div></section>';
    html += '<section class="home-block" data-search="button cancel submit disabled 按钮">' +
      '<p class="section-label">Button</p><div class="button-grid home-button-grid">' +
      '<button type="button" class="m-button m-button--secondary" data-action="toast" data-message="Cancel pressed">Cancel</button>' +
      '<button type="button" class="m-button m-button--primary" data-action="toast" data-message="Submit pressed">Submit</button>' +
      '<button type="button" class="m-button m-button--secondary" disabled>Disabled</button>' +
      '<button type="button" class="m-button m-button--primary" disabled>Disabled</button>' +
      '</div></section>';
    html += '<section class="home-block" data-search="slider progress range 滑块 进度">' +
      '<p class="section-label">Slider</p><div class="card card--pad slider-card"><div class="slider-card__top"><span class="slider-card__title">Volume</span></div>' +
      '<div class="slider-row"><input class="m-range" type="range" min="0" max="100" step="1" value="' + Number(state.home.slider) + '" style="--fill:' + Number(state.home.slider) + '%" data-range="home.slider" aria-label="Volume"><output class="slider-row__value" data-range-output>' + Number(state.home.slider) + '%</output></div>' +
      '<div class="progress-row"><div class="m-progress" style="flex:1"><div class="m-progress__bar" style="width:' + Number(state.home.slider) + '%" data-progress-bar></div></div><span>Progress</span></div>' +
      '</div></section>';
    html += '<section class="home-block" data-search="dialog sheet overlay 弹窗 面板">' +
      '<p class="section-label">Dialog &amp; Sheet</p><div class="button-grid home-overlays">' +
      '<button type="button" class="m-button m-button--tonal" data-action="open-dialog" data-dialog="demo">Show Dialog</button>' +
      '<button type="button" class="m-button m-button--tonal" data-action="open-sheet" data-sheet="home">Show Sheet</button>' +
      '</div></section>';
    html += '</div></section>';
    return html;
  }

  /* ---------- Settings ---------- */
  function viewSettings() {
    var s = state.settings;
    var html = '<section class="page page--settings"><header class="page-head"><div class="page-head__copy"><h1 class="page-title">Settings</h1><p class="page-sub">v0.1.0 (1)</p></div></header>';
    html += '<div class="card settings-top"><div class="list-row"><span class="list-row__title">Show FPS Monitor</span>' + switchBtn('settings.showFps', 'Show FPS Monitor') + '</div><a class="list-row" href="#/theme"><span class="list-row__title">Theme Settings</span>' + rowChevron() + '</a></div>';
    html += '<p class="section-label">Layout</p><div class="card">' +
      '<div class="list-row"><span class="list-row__title">Show Page Titles</span>' + switchBtn('settings.showTitles', 'Show Page Titles') + '</div>' +
      '<button type="button" class="list-row" data-action="cycle" data-path="settings.titleStyle" data-values="large|compact" data-labels="Large|Compact"><span class="list-row__title">Title Style</span>' + valueArrows(s.titleStyle === 'compact' ? 'Compact' : 'Large') + '</button>' +
      '<div class="list-row"><span class="list-row__title">Show Navigation Bar</span>' + switchBtn('settings.showNav', 'Show Navigation Bar') + '</div>' +
      '<div class="list-row"><span class="list-row__title">Show Navigation Badge</span>' + switchBtn('settings.navBadge', 'Show Navigation Badge') + '</div>' +
      '<div class="list-row"><span class="list-row__title">Use Floating Navigation Bar</span>' + switchBtn('settings.floatingNav', 'Use Floating Navigation Bar') + '</div>' +
      '<button type="button" class="list-row" data-action="cycle" data-path="settings.navStyle" data-values="glass|solid" data-labels="Glass|Solid"><span class="list-row__title">Navigation Bar Style</span>' + valueArrows(s.navStyle === 'solid' ? 'Solid' : 'Glass') + '</button>' +
      '</div>';
    html += '<p class="section-label">More</p><div class="card">' +
      '<a class="list-row" href="#/about"><span class="list-row__title">About MiuixDesign</span><span class="list-row__value">v0.1.0</span>' + rowChevron() + '</a>' +
      '<button type="button" class="list-row" data-action="restart-oobe"><span class="list-row__title">Run OOBE Again</span><span class="list-row__value">Guide</span>' + rowChevron() + '</button>' +
      '<button type="button" class="list-row" data-action="open-dialog" data-dialog="reset"><span class="list-row__title">Reset Demo Data</span>' + rowChevron() + '</button>' +
      '</div></section>';
    return html;
  }

  /* ---------- Theme Settings ---------- */
  function viewTheme() {
    var html = '<section class="page page--sub page--theme"><header class="subpage-head"><a class="back-link" href="#/settings" aria-label="Back to Settings">' + icon('arrowLeft') + '</a><h1 class="page-title">Theme Settings</h1></header>';
    html += themeCardsMarkup();
    html += '<div class="card theme-follow"><div class="list-row"><span class="list-row__title">Follow System</span>' + followSwitch() + '</div></div>';
    html += '<p class="section-label">Dynamic Color</p><div class="card"><div class="list-row"><span class="list-row__title">Monet Dynamic Color</span>' + switchBtn('dynamicColor', 'Monet Dynamic Color') + '</div></div>';
    html += '<p class="section-label">Appearance &amp; Interaction</p><div class="card">' +
      '<div class="list-row"><span class="list-row__title">Enable Squircle Shapes</span>' + switchBtn('squircle', 'Enable Squircle Shapes') + '</div>' +
      '<div class="list-row"><span class="list-row__title">Enable Blur Effect</span>' + switchBtn('blur', 'Enable Blur Effect') + '</div>' +
      '<div class="list-row"><span class="list-row__title">Enable Scroll End Haptic</span>' + switchBtn('scrollHaptic', 'Enable Scroll End Haptic') + '</div>' +
      '<div class="list-row"><span class="list-row__title">Enable Reduced Motion</span>' + switchBtn('reduceMotion', 'Enable Reduced Motion') + '</div>' +
      '</div></section>';
    return html;
  }

  /* ---------- About ---------- */
  function viewAbout() {
    function end(value) { return '<span class="about-row__end">' + esc(value) + icon('chevronRight') + '</span>'; }
    return '<section class="about-page"><div class="about-shell">' +
      '<a class="back-link" href="#/settings" aria-label="Back to Settings">' + icon('arrowLeft') + '</a>' +
      '<div class="about-hero">' + brandAppIcon() + '<h1 class="about-title">MiuixDesign</h1><p class="about-version">v0.1.0 (1)</p></div>' +
      '<div class="about-cards">' +
      '<div class="about-card"><a class="about-row" href="' + REPO_URL + '" target="_blank" rel="noopener"><span>View Source</span>' + end('GitHub') + '</a><button type="button" class="about-row" data-action="open-dialog" data-dialog="references"><span>Design References</span>' + end('6 repos') + '</button></div>' +
      '<div class="about-card"><button type="button" class="about-row" data-action="open-dialog" data-dialog="license"><span>License</span>' + end('MIT') + '</button><button type="button" class="about-row" data-action="open-dialog" data-dialog="thirdparty"><span>Third Party Licenses</span><span class="about-row__end">' + icon('chevronRight') + '</span></button></div>' +
      '</div>' +
      '<p class="about-foot">HTML UI Showcase · Vanilla HTML, CSS &amp; JavaScript</p>' +
      '</div></section>';
  }

  /* ---------- OOBE ---------- */
  function oobeHeader(step, pastel) {
    var left = step === 0 ? '<span></span>' : '<button type="button" class="back-link" data-action="oobe-prev" aria-label="Previous step">' + icon('arrowLeft') + '</button>';
    return '<header class="oobe-top">' + left + '<div class="oobe-top__right"><span class="oobe-progress-label">' + (step + 1) + ' / 5</span><button type="button" class="icon-btn" data-action="oobe-exit" aria-label="Exit OOBE and return Home">' + icon('x') + '</button></div></header>';
  }
  function viewOOBE() {
    var o = state.oobe, step = Math.max(0, Math.min(4, Number(o.step) || 0));
    var pastel = step === 0 || step === 4;
    var content = '';
    if (step === 0) {
      content = '<div class="oobe-cover">' + brandAppIcon() + '<h1 class="about-title">MiuixDesign</h1><p class="about-version">v0.1.0 (1)</p><p class="oobe-cover__lead">A Miuix-first HTML showcase. Pick a mode, meet the components, and explore every interface in a few calm steps.</p>' +
        '<div class="about-card"><div class="about-row"><span>Built on Miuix design language</span><span class="about-row__end">Miuix</span></div><div class="about-row"><span>Components, OOBE and all screens</span><span class="about-row__end">7 screens</span></div><div class="about-row"><span>Local demo data only</span><span class="about-row__end">On-device</span></div></div>' +
        '<div class="oobe-actions"><button type="button" class="m-button m-button--secondary" data-action="oobe-skip">Skip</button><button type="button" class="m-button m-button--primary" data-action="oobe-next">Get Started</button></div></div>';
    } else if (step === 1) {
      content = '<div class="oobe-step"><div class="oobe-step__head"><p class="section-label">Appearance</p><h1 class="oobe-title">Choose your mode.</h1><p class="oobe-lead">Light and Dark use the Miuix colour scheme. You can change this later in Theme Settings.</p></div>' +
        themeCardsMarkup() + '<div class="card"><div class="list-row"><span class="list-row__title">Follow System</span>' + followSwitch() + '</div></div>' +
        '<div class="oobe-actions oobe-actions--single"><button type="button" class="m-button m-button--primary" data-action="oobe-next">Next</button></div></div>';
    } else if (step === 2) {
      content = '<div class="oobe-step"><div class="oobe-step__head"><p class="section-label">Privacy &amp; Local Data</p><h1 class="oobe-title">Bright, with boundaries.</h1><p class="oobe-lead">This demo runs offline and keeps its state on this device. No account, analytics or remote fonts are used.</p></div>' +
        '<div class="card"><div class="privacy-row"><span class="privacy-row__icon">' + icon('lock') + '</span><div><strong>Saved on this device only</strong><p>Theme, switches and OOBE progress are stored in localStorage.</p></div></div><div class="privacy-row"><span class="privacy-row__icon">' + icon('refresh') + '</span><div><strong>Works offline</strong><p>Every style, icon and script is shipped inside this static site.</p></div></div><div class="privacy-row"><span class="privacy-row__icon">' + icon('trash') + '</span><div><strong>Clear any time</strong><p>Settings → Reset Demo Data restores all defaults and clears the icon cache.</p></div></div></div>' +
        '<button type="button" class="consent-row" role="checkbox" aria-checked="' + !!o.accepted + '" data-action="toggle-path" data-path="oobe.accepted"><span class="m-check" aria-checked="' + !!o.accepted + '" aria-hidden="true">' + icon('check') + '</span><span>I understand that this demo stores its state only on this device.</span></button>' +
        '<div class="oobe-actions oobe-actions--single"><button type="button" class="m-button m-button--primary" data-action="oobe-next"' + (o.accepted ? '' : ' disabled') + '>Agree and Continue</button></div></div>';
    } else if (step === 3) {
      content = '<div class="oobe-step"><div class="oobe-step__head"><p class="section-label">Preferences</p><h1 class="oobe-title">Make it yours.</h1><p class="oobe-lead">Choose a few finishing touches. Every option is a real Miuix switch and can be changed later.</p></div>' +
        '<div class="card"><div class="list-row"><span class="list-row__main"><span class="list-row__title">Haptic Feedback</span><span class="list-row__summary">Gentle feedback on supported devices</span></span>' + switchBtn('oobe.haptics', 'Haptic Feedback') + '</div><div class="list-row"><span class="list-row__main"><span class="list-row__title">Update Reminders</span><span class="list-row__summary">In-demo reminders only; nothing is sent</span></span>' + switchBtn('oobe.reminders', 'Update Reminders') + '</div><div class="list-row"><span class="list-row__main"><span class="list-row__title">Reduce Motion</span><span class="list-row__summary">Keep transitions quiet and immediate</span></span>' + switchBtn('reduceMotion', 'Reduce Motion') + '</div></div>' +
        '<div class="oobe-actions oobe-actions--single"><button type="button" class="m-button m-button--primary" data-action="oobe-next">Finish Setup</button></div></div>';
    } else {
      var mode = resolveTheme() === 'dark' ? 'Dark Mode' : 'Light Mode';
      content = '<div class="oobe-finish"><div class="finish-seal">' + icon('check') + '</div><h1 class="oobe-title">All set.</h1><p class="oobe-lead">Your choices are saved on this device. Home, Settings, Theme Settings and every other screen are ready to explore.</p>' +
        '<div class="about-card"><div class="about-row"><span>Theme</span><span class="about-row__end">' + mode + '</span></div><div class="about-row"><span>Privacy notice</span><span class="about-row__end">Confirmed</span></div><div class="about-row"><span>MiuixDesign</span><span class="about-row__end">v0.1.0</span></div></div>' +
        '<div class="oobe-actions"><button type="button" class="m-button m-button--secondary" data-action="oobe-prev">Back</button><button type="button" class="m-button m-button--primary" data-action="oobe-finish">Go to Home</button></div></div>';
    }
    return '<section class="oobe-page' + (pastel ? ' oobe-page--pastel' : '') + '" aria-label="MiuixDesign first-run guide">' + oobeHeader(step, pastel) + '<main class="oobe-content">' + content + '</main></section>';
  }

  /* ---------- Installer ---------- */
  function viewInstaller() {
    var ins = state.installer, status = ins.status || 'idle', p = status === 'done' ? 100 : Math.round(ins.progress || 0);
    var running = status === 'running', done = status === 'done';
    var stage = status === 'idle' ? -1 : done ? 4 : p < 25 ? 0 : p < 50 ? 1 : p < 85 ? 2 : 3;
    var defs = [
      { glyph: 'box', title: 'Prepare package', sub: 'Read manifest, icon and signature' },
      { glyph: 'shield', title: 'Verify & inspect', sub: 'Check compatibility and permissions' },
      { glyph: 'download', title: 'Install app files', sub: 'Write files to the demo install space' },
      { glyph: 'check', title: 'Finish', sub: 'Clean up temporary files and add entry' }
    ];
    var steps = defs.map(function (d, i) {
      var isDone = done || i < stage, isActive = running && i === stage;
      var cls = isDone ? ' is-done' : isActive ? ' is-active' : ' is-pending';
      return '<div class="install-step' + cls + '"><span class="install-step__mark">' + icon(isDone ? 'check' : d.glyph) + '</span><div class="install-step__copy"><span class="install-step__title">' + d.title + '</span><span class="install-step__sub">' + d.sub + '</span></div></div>';
    }).join('');
    var statusLabel = done ? 'Installed' : running ? 'Installing' : 'Ready';
    var actions = '';
    if (running) actions = '<button type="button" class="m-button m-button--primary m-button--block" disabled><span class="spinner"></span>Installing…</button>';
    else if (done) actions = '<div class="button-grid"><button type="button" class="m-button m-button--secondary" data-action="install-reset">Reset</button><a class="m-button m-button--primary" href="#/home">Done</a></div>';
    else actions = '<button type="button" class="m-button m-button--primary m-button--block" data-action="install-start">Install Demo App</button>';
    var opts = [
      ['recommended', 'Recommended', 'Install for the current user (demo)'],
      ['preserve', 'Keep data', 'Reinstall and keep demo data'],
      ['work', 'Work profile', 'Install to a separate demo profile']
    ].map(function (o) {
      var checked = (ins.option || 'recommended') === o[0];
      return '<button type="button" class="list-row option-row" role="radio" aria-checked="' + checked + '" data-action="set-path" data-path="installer.option" data-value="' + o[0] + '"' + (running ? ' disabled' : '') + '><span class="m-radio" aria-checked="' + checked + '" aria-hidden="true"></span><span class="list-row__main"><span class="list-row__title">' + o[1] + '</span><span class="list-row__summary">' + o[2] + '</span></span></button>';
    }).join('');
    return '<section class="page page--installer"><header class="page-head"><div class="page-head__copy"><h1 class="page-title">Installer</h1><p class="page-sub">InstallerX-inspired flow · simulated only</p></div></header>' +
      '<div class="card installer-app"><span class="installer-app__icon">' + icon('edit') + '</span><div class="installer-app__copy"><div class="installer-app__name">Aurora Notes</div><div class="installer-app__meta">com.miuixdesign.notes · v1.2.0</div></div><span class="installer-status">' + statusLabel + '</span></div>' +
      '<p class="section-label">Progress</p><div class="card card--pad"><div class="install-progress__head"><span class="install-progress__label">Installation</span><span class="install-progress__value">' + p + '%</span></div><div class="m-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '" aria-label="Installation progress"><div class="m-progress__bar" style="width:' + p + '%"></div></div><div class="install-steps">' + steps + '</div><div class="installer-actions">' + actions + '</div></div>' +
      '<p class="section-label">Options</p><div class="card" role="radiogroup" aria-label="Install options">' + opts + '</div>' +
      '<p class="section-label">Permissions</p><div class="card"><div class="privacy-row"><span class="privacy-row__icon">' + icon('folder') + '</span><div><strong>Storage</strong><p>Save notes attachments (simulated)</p></div></div><div class="privacy-row"><span class="privacy-row__icon">' + icon('bell') + '</span><div><strong>Notifications</strong><p>Optional reminders (simulated)</p></div></div></div></section>';
  }

  /* ---------- App icons ---------- */
  function viewApps() {
    var c = iconCache, s = c.stats, list = state.ui.appsBatch ? APPS : APPS.slice(0, 8);
    var rows = list.map(function (app) { return '<div class="app-row"><img class="app-icon" data-app-icon="' + esc(app.id) + '" alt="" width="45" height="45"><div class="app-row__copy"><span class="app-row__name">' + esc(app.name) + '</span><span class="app-row__meta">' + esc(app.meta) + '</span></div><span class="app-row__version">v' + esc(app.version) + '</span></div>'; }).join('');
    function statRow(key, label) { return '<div class="list-row"><span class="list-row__title">' + label + '</span><span class="list-row__value" data-cache-stat="' + key + '">' + s[key] + '</span></div>'; }
    return '<section class="page page--apps"><header class="page-head"><div class="page-head__copy"><h1 class="page-title">App Icons</h1><p class="page-sub" id="appsSub">Async LRU cache · ' + c.entries.size + ' / ' + c.capacity + ' stored</p></div></header>' +
      '<p class="section-label">Cache</p><div class="card">' + statRow('hits', 'Cache hits') + statRow('misses', 'Cache misses') + statRow('loads', 'Icons loaded') + statRow('evictions', 'Evicted entries') + '</div>' +
      '<p class="section-label">Actions</p><div class="apps-actions"><button type="button" class="m-button m-button--secondary" data-action="cache-reload">Reload current</button><button type="button" class="m-button m-button--primary" data-action="cache-stress">Load all 30</button><button type="button" class="m-button m-button--secondary apps-actions__wide" data-action="cache-clear">Clear cache</button></div>' +
      '<p class="section-label">App Icons</p><div class="card app-list" id="appList">' + rows + '</div>' +
      '<p class="apps-note">Cache key: appId + “:icon”. Capacity is 12 entries; in-flight loads for the same key share one Promise. This is a count-bounded demo inspired by KernelSU AppIconCache.</p></section>';
  }

  /* ---------- navigation + dialogs + sheets ---------- */
  function renderNav(route) {
    return '<nav class="bottom-nav" aria-label="Main navigation">' + NAV_ITEMS.map(function (it) {
      var active = route === it.id;
      return '<a class="nav-item' + (active ? ' is-active' : '') + '" href="#/' + it.id + '" data-nav="' + it.id + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(it.icon) + '<span>' + esc(it.label) + '</span>' + (it.dot ? '<span class="nav-item__dot" aria-hidden="true"></span>' : '') + '</a>';
    }).join('') + '</nav>';
  }
  function renderDialog(name) {
    if (name === 'reset') return '<div class="overlay" data-action="backdrop-close"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgTitle"><h2 class="dialog__title" id="dlgTitle">Reset demo data?</h2><p class="dialog__text">Theme, switches, OOBE progress and the icon cache will return to their defaults. This cannot be undone.</p><div class="dialog__actions"><button type="button" class="m-button m-button--secondary" data-action="close-overlay">Cancel</button><button type="button" class="m-button m-button--primary" data-action="confirm-reset">Reset</button></div></div></div>';
    if (name === 'demo') return '<div class="overlay" data-action="backdrop-close"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgTitle"><h2 class="dialog__title" id="dlgTitle">Miuix Dialog</h2><p class="dialog__text">A rounded surface, a clear title and two calm actions. Try Escape, the backdrop, Cancel or Confirm.</p><div class="dialog__actions"><button type="button" class="m-button m-button--secondary" data-action="close-overlay">Cancel</button><button type="button" class="m-button m-button--primary" data-action="close-toast">Confirm</button></div></div></div>';
    if (name === 'license') return '<div class="overlay" data-action="backdrop-close"><div class="dialog dialog--wide" role="dialog" aria-modal="true" aria-labelledby="dlgTitle"><h2 class="dialog__title" id="dlgTitle">MIT License</h2><div class="dialog__body license-body"><p>Copyright © 2026 xinya28</p><p>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files, to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies.</p><p>THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND. See the repository LICENSE file for the full text.</p></div><div class="dialog__actions dialog__actions--single"><button type="button" class="m-button m-button--primary" data-action="close-overlay">Close</button></div></div></div>';
    if (name === 'thirdparty') return '<div class="overlay" data-action="backdrop-close"><div class="dialog dialog--wide" role="dialog" aria-modal="true" aria-labelledby="dlgTitle"><h2 class="dialog__title" id="dlgTitle">Third Party Licenses</h2><div class="dialog__body license-body"><p>The MiuixDesign HTML implementation is original and released under the <strong>MIT License</strong>.</p><p>Design language, colour token values and component dimensions were studied from the open-source <strong>Miuix</strong> project by compose-miuix-ui (Apache-2.0). The interface was rebuilt for the Web; no Miuix Kotlin source, application binary or brand artwork is redistributed here.</p><p>Other design references — AndroidX / Jetpack Compose, AndroidLiquidGlass, HyperCeiler, InstallerX-Revived and KernelSU — are linked for attribution and remain under their own licenses.</p></div><div class="dialog__actions dialog__actions--single"><button type="button" class="m-button m-button--primary" data-action="close-overlay">Close</button></div></div></div>';
    if (name === 'references') {
      var items = REFERENCES.map(function (r, i) { return '<a class="reference-item" href="' + r.url + '" target="_blank" rel="noopener"><span class="reference-item__index">' + (i + 1) + '</span><span class="reference-item__copy"><strong>' + esc(r.name) + '</strong><small>' + esc(r.role) + '</small></span>' + icon('external') + '</a>'; }).join('');
      return '<div class="overlay" data-action="backdrop-close"><div class="dialog dialog--wide" role="dialog" aria-modal="true" aria-labelledby="dlgTitle"><h2 class="dialog__title" id="dlgTitle">Design References</h2><p class="dialog__text">MiuixDesign studies design ideas from these projects. All interface code in this showcase is original.</p><div class="reference-list">' + items + '</div><div class="dialog__actions dialog__actions--single"><button type="button" class="m-button m-button--primary" data-action="close-overlay">Close</button></div></div></div>';
    }
    return '';
  }
  function renderSheet(name) {
    var links = [
      ['sparkles', 'OOBE Guide', 'oobe', 'Five calm steps, saved on this device'],
      ['box', 'Installer', 'installer', 'Simulated Aurora Notes install flow'],
      ['apps', 'App Icons', 'apps', 'Async LRU cache experiment'],
      ['tune', 'Theme Settings', 'theme', 'Light, Dark and interaction options'],
      ['settings', 'Settings', 'settings', 'Layout and demo controls'],
      ['info', 'About', 'about', 'Version, references and license']
    ].map(function (r) { return '<a class="sheet__row" href="#/' + r[2] + '"' + (r[2] === 'oobe' ? ' data-nav="oobe"' : '') + '><span class="list-row__leading">' + icon(r[0]) + '</span><span class="grow"><span class="list-row__title">' + r[1] + '</span><span class="list-row__summary">' + r[3] + '</span></span>' + icon('chevronRight') + '</a>'; }).join('');
    return '<div class="overlay overlay--sheet" data-action="backdrop-close"><div class="sheet" role="dialog" aria-modal="true" aria-label="Explore MiuixDesign"><div class="sheet__handle"></div><h2 class="sheet__title">Explore MiuixDesign</h2>' + links + '</div></div>';
  }
  function renderPortal() {
    var portal = document.getElementById('portal');
    if (state.ui.dialog) portal.innerHTML = renderDialog(state.ui.dialog);
    else if (state.ui.sheet) portal.innerHTML = renderSheet(state.ui.sheet);
    else portal.innerHTML = '';
  }
  function closeOverlay() {
    state.ui.dialog = null; state.ui.sheet = null; document.getElementById('portal').innerHTML = '';
    document.body.classList.remove('overlay-open');
  }
  function focusOverlay() {
    var overlay = document.querySelector('#portal .overlay');
    if (!overlay) { document.body.classList.remove('overlay-open'); return; }
    document.body.classList.add('overlay-open');
    setTimeout(function () { var f = overlay.querySelector('button:not([disabled]), a[href], input'); if (f && f.isConnected) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } } }, 30);
  }

  /* ---------- dynamic effects ---------- */
  var installTimer = null;
  var fpsRaf = 0;
  function startInstallSimulation() {
    if (installTimer) return;
    state.installer.status = 'running'; state.installer.progress = 0; persist();
    if (routeId() === 'installer') App.render();
    installTimer = setInterval(function () {
      var p = (state.installer.progress || 0) + 3 + Math.random() * 5.5;
      if (p >= 100) {
        clearInterval(installTimer); installTimer = null; state.installer.progress = 100; state.installer.status = 'done'; persist();
        if (routeId() === 'installer') App.render();
        toast('Aurora Notes installed (demo)', 'check'); haptic();
      } else {
        state.installer.progress = p; persist();
        if (routeId() === 'installer') App.render();
      }
    }, 170);
  }
  function stopInstallTimer() { if (installTimer) { clearInterval(installTimer); installTimer = null; } }
  function filterHome() {
    var q = String(state.home.search || '').trim().toLowerCase(), visible = 0;
    Array.prototype.forEach.call(document.querySelectorAll('.home-block'), function (block) {
      var hay = ((block.dataset.search || '') + ' ' + block.textContent).toLowerCase();
      var show = !q || hay.indexOf(q) !== -1;
      block.hidden = !show; if (show) visible++;
    });
    var empty = document.getElementById('homeNoResults'); if (empty) empty.hidden = visible !== 0;
  }
  function startFpsMeter() {
    cancelAnimationFrame(fpsRaf); fpsRaf = 0;
    var el = document.getElementById('fpsPill'); if (!el || !state.settings.showFps) return;
    var last = performance.now(), frames = 0;
    function tick(now) {
      var cur = document.getElementById('fpsPill');
      if (!cur || !state.settings.showFps) { fpsRaf = 0; return; }
      frames++;
      if (now - last >= 500) { cur.textContent = Math.round(frames * 1000 / (now - last)) + ' FPS'; frames = 0; last = now; }
      fpsRaf = requestAnimationFrame(tick);
    }
    fpsRaf = requestAnimationFrame(tick);
  }
  function afterRender(route) {
    if (route === 'home') { filterHome(); startFpsMeter(); } else { cancelAnimationFrame(fpsRaf); fpsRaf = 0; }
    if (route === 'apps') hydrateAppIcons();
    focusOverlay();
  }

  /* ---------- router ---------- */
  var ROUTES = { home: viewHome, oobe: viewOOBE, installer: viewInstaller, apps: viewApps, settings: viewSettings, theme: viewTheme, about: viewAbout };
  var lastRoute = null;
  function routeId() { var raw = (window.location.hash || '').replace(/^#\/?/, '').split('?')[0].trim(); return ROUTES[raw] ? raw : 'home'; }
  function AppRender() {
    var route = routeId(), prev = lastRoute;
    if (prev !== null && prev !== route) closeOverlay();
    if (route !== 'installer' && installTimer) { stopInstallTimer(); if (state.installer.status === 'running') { state.installer.status = 'idle'; state.installer.progress = 0; persist(); } }
    applyTheme();
    var showNav = NAV_ROUTES.indexOf(route) !== -1 && state.settings.showNav;
    document.documentElement.dataset.navVisible = showNav ? 'on' : 'off';
    document.title = TITLES[route] + ' · MiuixDesign';
    var app = document.getElementById('app');
    app.innerHTML = ROUTES[route]() + (showNav ? renderNav(route) : '');
    renderPortal();
    afterRender(route);
    lastRoute = route;
    if (prev !== null && prev !== route) window.scrollTo(0, 0);
  }

  /* ---------- events ---------- */
  function closeToastAction() { closeOverlay(); toast('Confirmed'); }
  function confirmReset() {
    stopInstallTimer(); closeOverlay(); iconCache.clear();
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    var fresh = clone(DEFAULTS);
    Object.keys(state).forEach(function (k) { delete state[k]; });
    Object.keys(fresh).forEach(function (k) { state[k] = fresh[k]; });
    applyTheme(); persist();
    if (routeId() === 'home') AppRender(); else window.location.hash = '#/home';
    toast('Demo data restored to defaults', 'refresh');
  }
  document.addEventListener('click', function (ev) {
    var target = ev.target;
    if (!(target instanceof Element)) return;
    var navOobe = target.closest('a[data-nav="oobe"]');
    if (navOobe) { if (state.oobe.completed || state.oobe.step >= 4) { state.oobe.step = 0; state.oobe.accepted = false; state.oobe.completed = false; persist(); } }
    var a = target.closest('[data-action]'); if (!a) return;
    var action = a.dataset.action;
    if (action === 'backdrop-close') { if (ev.target === a) closeOverlay(); return; }
    if (action === 'toast') { toast(a.dataset.message || 'Done'); return; }
    switch (action) {
      case 'toggle-path': { var path = a.dataset.path; if (!path) break; setPath(path, !Boolean(getPath(path))); applyTheme(); persist(); AppRender(); haptic(); break; }
      case 'toggle-follow': { var current = resolveTheme(); if (state.followSystem) { state.followSystem = false; state.theme = current; } else { state.followSystem = true; state.theme = 'auto'; } persist(); AppRender(); haptic(); break; }
      case 'cycle-check': { var cp = 'home.checks.' + a.dataset.key, old = getPath(cp); setPath(cp, old === false ? true : old === true ? 'mixed' : false); persist(); AppRender(); haptic(); break; }
      case 'cycle': { var cycPath = a.dataset.path, vals = (a.dataset.values || '').split('|'); var cur = String(getPath(cycPath)); var idx = vals.indexOf(cur); setPath(cycPath, vals[(idx + 1) % vals.length]); persist(); AppRender(); haptic(); break; }
      case 'set-theme': { state.theme = a.dataset.value === 'dark' ? 'dark' : 'light'; state.followSystem = false; persist(); AppRender(); haptic(); break; }
      case 'set-path': { setPath(a.dataset.path, a.dataset.value); persist(); AppRender(); haptic(); break; }
      case 'restart-oobe': { state.oobe = { step: 0, accepted: false, haptics: true, reminders: true, completed: false }; closeOverlay(); persist(); if (routeId() === 'oobe') { AppRender(); window.scrollTo(0, 0); } else window.location.hash = '#/oobe'; break; }
      case 'oobe-next': { if (state.oobe.step === 2 && !state.oobe.accepted) { toast('Please confirm the local data notice', 'info'); break; } if (state.oobe.step < 4) state.oobe.step++; persist(); AppRender(); window.scrollTo(0, 0); haptic(); break; }
      case 'oobe-prev': { if (state.oobe.step > 0) state.oobe.step--; persist(); AppRender(); window.scrollTo(0, 0); break; }
      case 'oobe-finish': { state.oobe.completed = true; state.oobe.step = 4; persist(); window.location.hash = '#/home'; break; }
      case 'oobe-exit': case 'oobe-skip': { window.location.hash = '#/home'; break; }
      case 'install-start': { startInstallSimulation(); break; }
      case 'install-reset': { stopInstallTimer(); state.installer.status = 'idle'; state.installer.progress = 0; persist(); AppRender(); break; }
      case 'cache-reload': { AppRender(); toast('Reloaded the current icon list', 'refresh'); break; }
      case 'cache-stress': { state.ui.appsBatch = true; AppRender(); toast('Loading all 30 icons to exercise LRU eviction', 'zap'); break; }
      case 'cache-clear': { iconCache.clear(); state.ui.appsBatch = false; AppRender(); toast('Icon cache cleared', 'trash'); break; }
      case 'open-dialog': { state.ui.dialog = a.dataset.dialog || 'demo'; state.ui.sheet = null; AppRender(); break; }
      case 'open-sheet': { state.ui.sheet = a.dataset.sheet || 'home'; state.ui.dialog = null; AppRender(); break; }
      case 'close-overlay': { closeOverlay(); break; }
      case 'close-toast': { closeToastAction(); break; }
      case 'confirm-reset': { confirmReset(); break; }
      default: break;
    }
  });
  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.id === 'homeSearch') { state.home.search = el.value; persist(); filterHome(); return; }
    if (el.matches && el.matches('input[type="range"][data-range]')) {
      var v = Number(el.value), path = el.dataset.range; setPath(path, v); el.style.setProperty('--fill', v + '%'); persist();
      var card = el.closest('.slider-card'); if (card) { var out = card.querySelector('[data-range-output]'); if (out) out.textContent = v + '%'; var bar = card.querySelector('[data-progress-bar]'); if (bar) bar.style.width = v + '%'; }
    }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { var overlay = document.querySelector('#portal .overlay'); if (overlay) { ev.preventDefault(); closeOverlay(); } }
  });
  var scrollTimer = 0;
  window.addEventListener('scroll', function () {
    if (!state.scrollHaptic || !state.haptics) return;
    clearTimeout(scrollTimer); scrollTimer = setTimeout(function () { if (window.scrollY > 20) haptic(); }, 230);
  }, { passive: true });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', function () { if (state.followSystem) AppRender(); });
  }
  window.addEventListener('hashchange', AppRender);
  window.App = { render: AppRender, getRoute: routeId };
  window.Miuix = { state: state, iconCache: iconCache, toast: toast };
  if (!window.location.hash) { try { window.history.replaceState(null, '', '#/home'); } catch (e) { window.location.hash = '#/home'; } }
  applyTheme(); persist(); AppRender();
})();
