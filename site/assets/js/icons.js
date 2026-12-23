/* MiuixDesign — original icon set following the bold, simple Miuix style. */
(function () {
  'use strict';
  var shapes = {
    home: '<path fill="currentColor" d="M11.1 2.6a1.4 1.4 0 0 1 1.8 0l8.3 6.9c.5.4.2 1.1-.3 1.1h-1.6v7.2a1.7 1.7 0 0 1-1.7 1.7h-4.2v-5.4h-2.8v5.4H6.4a1.7 1.7 0 0 1-1.7-1.7v-7.2H3.1c-.5 0-.8-.7-.3-1.1z"/>',
    sparkles: '<path fill="currentColor" d="m10.5 2.3 2 5.9 5.9 2-5.9 2-2 5.9-2-5.9-5.9-2 5.9-2z"/><path fill="currentColor" d="m18.3 14.6.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z"/><circle cx="4.4" cy="17.7" r="1.4" fill="currentColor"/>',
    box: '<path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="m12 2.9 8.4 4.4v9.4L12 21.1l-8.4-4.4V7.3z"/><path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="m3.8 7.4 8.2 4.4 8.2-4.4M12 11.8v9"/>',
    apps: '<rect x="3.1" y="3.1" width="7.6" height="7.6" rx="2.2" fill="currentColor"/><rect x="13.3" y="3.1" width="7.6" height="7.6" rx="2.2" fill="currentColor"/><rect x="3.1" y="13.3" width="7.6" height="7.6" rx="2.2" fill="currentColor"/><rect x="13.3" y="13.3" width="7.6" height="7.6" rx="2.2" fill="currentColor"/>',
    settings: '<path fill="currentColor" fill-rule="evenodd" d="M12 2.1 20.7 7v10L12 21.9 3.3 17V7zm0 6.6a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.6" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="m16 16 4.7 4.7" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
    more: '<circle cx="12" cy="5" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="19" r="1.7" fill="currentColor"/>',
    tune: '<path d="M4 7h8M16 7h4M4 17h4M12 17h8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="14" cy="7" r="2.4" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="10" cy="17" r="2.4" fill="none" stroke="currentColor" stroke-width="2.1"/>',
    chevronRight: '<path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    chevronLeft: '<path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    chevronDown: '<path d="m5 9 7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    chevronUp: '<path d="m5 15 7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    arrowLeft: '<path d="M20 12H4M10 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    arrowRight: '<path d="M4 12h16M14 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="m4.7 12.5 4.8 4.8L19.5 7" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>',
    minus: '<path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/>',
    plus: '<path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>',
    x: '<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    info: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="7.8" r="1.15" fill="currentColor"/><path d="M12 11v5.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    palette: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3a9 9 0 1 0 0 18c1.5 0 2.3-1 2.3-2.1 0-.7-.3-1.1-.6-1.6-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8h1.7A4.1 4.1 0 0 0 21 10.1C20.5 5.9 16.7 3 12 3z"/><circle cx="7.7" cy="11.2" r="1" fill="currentColor"/><circle cx="10.1" cy="7.2" r="1" fill="currentColor"/><circle cx="14.3" cy="6.9" r="1" fill="currentColor"/><circle cx="17.3" cy="9.8" r="1" fill="currentColor"/>',
    lock: '<rect x="4.5" y="10" width="15" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor"/>',
    shield: '<path d="M12 3 4.5 6v5.4c0 4.5 3 8 7.5 9.6 4.5-1.6 7.5-5.1 7.5-9.6V6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8.5 12 2.3 2.3 4.7-4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    download: '<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
    refresh: '<path d="M20 7v5h-5M19 12a7 7 0 1 0-2 5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.2A2 2 0 0 0 9.3 21h5.4a2 2 0 0 0 2-1.8L17.5 7M10 11v6M14 11v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    edit: '<path d="M4 20h4L20 8l-4-4L4 16zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    clock: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    wifi: '<path d="M3.5 9.5a13 13 0 0 1 17 0M6.8 13a8 8 0 0 1 10.4 0M10 16.4a3 3 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.15" fill="currentColor"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8.5h18C21 16 18 16 18 9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 20.5h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    zap: '<path d="M13.5 2.5 5 13.2h6L10.5 21.5 19 10.8h-6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    database: '<ellipse cx="12" cy="5.5" rx="8" ry="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" fill="none" stroke="currentColor" stroke-width="2"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    sun: '<circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4M18.7 18.7l-1.4-1.4M6.7 6.7 5.3 5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    moon: '<path d="M20.5 14.1A8.7 8.7 0 0 1 9.9 3.5 8.8 8.8 0 1 0 20.5 14.1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    monitor: '<rect x="3" y="4" width="18" height="12.5" rx="2.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 20.5h8M12 16.5v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    github: '<path d="M9 19c-4 1.3-4-2-5.5-2.5M15 21v-3.4c0-1 .1-1.4-.5-2 2.8-.3 5.8-1.4 5.8-6.3a4.9 4.9 0 0 0-1.3-3.4 4.6 4.6 0 0 0-.1-3.4s-1.1-.3-3.6 1.3a12.3 12.3 0 0 0-6.6 0C6.2 2.2 5.1 2.5 5.1 2.5a4.6 4.6 0 0 0-.1 3.4A4.9 4.9 0 0 0 3.7 9.3c0 4.9 3 6 5.8 6.3-.5.5-.5 1-.5 1.8V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    cloud: '<path d="M7 18.5h10.2a4.3 4.3 0 0 0 .5-8.6A6 6 0 0 0 6.1 11 3.8 3.8 0 0 0 7 18.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2.5h7a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2"/>',
    globe: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="2"/>',
    play: '<path d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8a1 1 0 0 0-1.5.9z" fill="currentColor"/>',
    user: '<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    images: '<rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.2" cy="9.2" r="1.5" fill="currentColor"/><path d="m4 17 5-5 3.5 3.5 2.5-2.5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    bookmark: '<path d="M6 4.5A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.5V21l-6-4-6 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">';
  Object.keys(shapes).forEach(function (name) { sprite += '<symbol id="i-' + name + '" viewBox="0 0 24 24">' + shapes[name] + '</symbol>'; });
  sprite += '</svg>';
  function mount() { if (!document.querySelector('.icon-sprite')) document.body.insertAdjacentHTML('afterbegin', sprite); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  window.icon = function (name, cls) {
    var known = shapes[name] ? name : 'info';
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true" focusable="false"><use href="#i-' + known + '"></use></svg>';
  };
})();
