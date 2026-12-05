/* CreatorKit service worker — offline app shell (network-first) */
const CACHE = 'creatorkit-v1.0.2';
const ASSETS = [
  './', 'index.html', 'css/app.css', 'manifest.json',
  'js/core.js', 'js/app.js', 'js/gif.js',
  'js/content/pages.js', 'js/content/guides-part1.js', 'js/content/guides-part2.js', 'js/content/guides-part3.js',
  'js/tools/01-crop.js',
  'js/tools/02-compress.js',
  'js/tools/03-blurbg.js',
  'js/tools/04-safezone.js',
  'js/tools/05-grid.js',
  'js/tools/06-carousel.js',
  'js/tools/07-frame.js',
  'js/tools/08-gif.js',
  'js/tools/09-mosaic.js',
  'js/tools/10-watermark.js',
  'js/tools/11-convert.js',
  'js/tools/12-palette.js',
  'js/tools/13-contrast.js',
  'js/tools/14-pdf.js',
  'js/tools/15-qr.js',
  'js/tools/16-linebreak.js',
  'js/tools/17-counter.js',
  'js/tools/18-vault.js',
  'js/tools/19-timing.js',
  'js/tools/20-subtitle.js',
  'js/tools/21-chapters.js',
  'js/tools/22-titles.js',
  'js/tools/23-utm.js',
  'js/tools/24-linkbio.js',
  'js/tools/25-er.js',
  'js/tools/26-rpm.js',
  'js/tools/27-fx.js',
  'js/tools/28-fancy.js',
  'js/tools/29-raffle.js',
  'js/tools/30-og.js',
  'lib/jszip.min.js', 'lib/pdf-lib.min.js', 'lib/qrcode.min.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.status === 200) {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(req, clone)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html')))
  );
});
