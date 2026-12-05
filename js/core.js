/* =========================================================
   CreatorKit core — i18n, routing, UI primitives, helpers
   ========================================================= */
(function () {
  const CT = (window.CT = window.CT || {});
  CT.version = '1.0.0';
  CT.tools = [];
  CT.cats = {
    image:     { ko: '이미지',      en: 'Image',     icon: 'image' },
    video:     { ko: '영상',        en: 'Video',     icon: 'film' },
    text:      { ko: '텍스트',      en: 'Text',      icon: 'type' },
    marketing: { ko: '마케팅·수익', en: 'Marketing', icon: 'trend' },
    etc:       { ko: '기타',        en: 'Utilities', icon: 'grid4' }
  };

  /* ---------- state ---------- */
  const LS = {
    get(k, d) { try { const v = localStorage.getItem('ct.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ct.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  CT.LS = LS;
  CT.state = {
    lang: LS.get('lang', (navigator.language || 'ko').toLowerCase().startsWith('en') ? 'en' : 'ko'),
    theme: LS.get('theme', 'dark')
  };
  CT.lang = () => CT.state.lang;
  CT.L = (ko, en) => (CT.state.lang === 'en' ? (en === undefined ? ko : en) : ko);

  /* ---------- micro dictionary ---------- */
  const D = {
    download:   ['다운로드', 'Download'],
    downloadAll:['전체 다운로드 (ZIP)', 'Download all (ZIP)'],
    copy:       ['복사', 'Copy'],
    copied:     ['복사했어요', 'Copied'],
    copyFail:   ['복사에 실패했어요', 'Copy failed'],
    reset:      ['초기화', 'Reset'],
    clear:      ['전체 지우기', 'Clear'],
    add:        ['추가', 'Add'],
    remove:     ['삭제', 'Remove'],
    apply:      ['적용', 'Apply'],
    generate:   ['만들기', 'Generate'],
    chooseFiles:['파일 선택', 'Choose files'],
    dropHere:   ['여기에 파일을 끌어다 놓으세요', 'Drop files here'],
    orClick:    ['또는 클릭해서 선택', 'or click to browse'],
    dragDrop:   ['드래그 & 드롭 또는 클릭', 'Drag & drop or click'],
    noFiles:    ['아직 파일이 없어요', 'No files yet'],
    processing: ['처리 중…', 'Processing…'],
    done:       ['완료', 'Done'],
    preview:    ['미리보기', 'Preview'],
    result:     ['결과', 'Result'],
    width:      ['가로', 'Width'],
    height:     ['세로', 'Height'],
    quality:    ['품질', 'Quality'],
    size:       ['크기', 'Size'],
    name:       ['이름', 'Name'],
    download1:  ['다운로드', 'Download'],
    error:      ['문제가 발생했어요', 'Something went wrong'],
    needInput:  ['값을 입력해 주세요', 'Please enter a value'],
    savedLocal: ['이 브라우저에만 저장돼요', 'Saved only in this browser'],
    localBadge: ['업로드 없음', 'No upload'],
    freeBadge:  ['무료', 'Free'],
    count:      ['개수', 'Count'],
    total:      ['합계', 'Total'],
    original:   ['원본', 'Original'],
    after:      ['변환 후', 'After'],
    saved:      ['절약', 'Saved'],
    seconds:    ['초', 's'],
    minutes:    ['분', 'min'],
    px:         ['px', 'px'],
    optional:   ['선택', 'optional']
  };
  CT.t = (key) => { const v = D[key]; return v ? (CT.state.lang === 'en' ? v[1] : v[0]) : key; };

  /* ---------- icons ---------- */
  const P = {
    crop: '<path d="M6.5 3v13.5a1.5 1.5 0 0 0 1.5 1.5H21.5M2.5 6.5H17a1.5 1.5 0 0 1 1.5 1.5V21.5"/>',
    compress: '<path d="M4 4l5.5 5.5M20 4l-5.5 5.5M4 20l5.5-5.5M20 20l-5.5-5.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/>',
    blur: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.2" opacity=".55"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
    safe: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10 6.5h4M10 17.5h4"/>',
    grid: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17"/>',
    carousel: '<rect x="2.5" y="5" width="6" height="14" rx="1.5"/><rect x="9.5" y="5" width="5" height="14" rx="1.5"/><rect x="15.5" y="5" width="6" height="14" rx="1.5"/>',
    frame: '<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M10 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none"/>',
    gif: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M7 4.5v15M17 4.5v15M2.5 9.5H7M2.5 14.5H7M17 9.5h4.5M17 14.5h4.5"/>',
    mosaic: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M6.6 7.6h4.6v4.6H6.6zM12.8 12.4h4.6v4.6h-4.6z" fill="currentColor" stroke="none"/>',
    watermark: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8.6 17l3.2-8.6L15 17M9.9 14h3.9"/>',
    convert: '<path d="M4 8h13.5l-3.2-3.2M20 16H6.5l3.2 3.2"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.8 2-1.8 0-1.4-1.3-1.9-1.3-3.1 0-1.1.9-1.9 2.1-1.9H17A4 4 0 0 0 21 10c0-3.9-4-7-9-7Z"/><circle cx="7.6" cy="10.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="10" cy="6.9" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.2" cy="6.9" r="1.1" fill="currentColor" stroke="none"/><circle cx="16.9" cy="9.8" r="1.1" fill="currentColor" stroke="none"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" stroke="none"/>',
    pdf: '<path d="M6.5 2.5h7L19 8v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1.5-1.5Z"/><path d="M13.5 2.5V8H19"/>',
    qr: '<rect x="3.5" y="3.5" width="6.2" height="6.2" rx="1.2"/><rect x="14.3" y="3.5" width="6.2" height="6.2" rx="1.2"/><rect x="3.5" y="14.3" width="6.2" height="6.2" rx="1.2"/><path d="M14.3 14.3h2.6v2.6h-2.6zM18 17.7h2.5v2.6H18zM18.2 14.3h2.3M14.3 18.1v2.2" stroke-width="1.5"/>',
    wrap: '<path d="M4 6h16M4 12h10.5a3 3 0 0 1 0 6H9m2.4-2.2L9 17.9l2.4 2.1"/>',
    hash: '<path d="M9.5 3 8 21M16.5 3 15 21M4 9h16M3.2 15h16"/>',
    vault: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="12" cy="12" r="3.4"/><path d="M12 8.6V6.5M12 17.5v-2.1M8.6 12H6.5M17.5 12h-2.1"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4.2l2.6 1.8M9 2.5h6"/>',
    subtitle: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M6.2 12h5M6.2 15.4h8.6M14 12h3.8"/>',
    list: '<path d="M4 5.2h2.6v2.6H4zM10 6.5h10M4 10.7h2.6v2.6H4zM10 12h10M4 16.2h2.6v2.6H4zM10 17.5h7"/>',
    type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    link: '<path d="M10 13.4a4.4 4.4 0 0 0 6.2 0l2.5-2.5a4.4 4.4 0 0 0-6.2-6.2L11 6.2"/><path d="M14 10.6a4.4 4.4 0 0 0-6.2 0L5.3 13a4.4 4.4 0 0 0 6.2 6.2l1.4-1.4"/>',
    user: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.4" cy="10.8" r="2"/><path d="M5.4 16.3c.6-1.5 1.7-2.2 3-2.2s2.4.7 3 2.2M14 9.8h4M14 13h4"/>',
    heart: '<path d="M12 20s-7.2-4.4-7.2-9.4A4.2 4.2 0 0 1 12 7.8a4.2 4.2 0 0 1 7.2 2.8C19.2 15.6 12 20 12 20Z"/>',
    money: '<rect x="2.5" y="6" width="19" height="12" rx="3"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.2v5.6M18 9.2v5.6"/>',
    fx: '<path d="M4 8h16M4 16h16"/><circle cx="9" cy="8" r="2.3" fill="currentColor" stroke="none"/><circle cx="15" cy="16" r="2.3" fill="currentColor" stroke="none"/>',
    fancy: '<path d="M5 19 11 5l6 14M7.6 13.2h6.8"/><path d="M18.2 4.6l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5.5-1.4Z" fill="currentColor" stroke="none"/>',
    star: '<path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.3 9.4l6.1-.8L12 3Z"/>',
    share: '<circle cx="18" cy="5.2" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.8" r="2.5"/><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.6" cy="9.4" r="1.7"/><path d="m4.5 17 5-4.6 3.4 3 2.6-2.2 4 3.8"/>',
    film: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M7 4.5v15M17 4.5v15M2.5 9.5H7M2.5 14.5H7M17 9.5h4.5M17 14.5h4.5"/>',
    trend: '<path d="M3 17.5 9.5 11l3.6 3.6L21 6.5"/><path d="M15.5 6.5H21v5.5"/>',
    grid4: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>',
    upload: '<path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 16v2.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V16"/>',
    download: '<path d="M12 3.5v12m0 0 4.5-4.5M12 15.5 7.5 11M4 17v1.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V17"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    back: '<path d="M19 12H5m0 0 6-6m-6 6 6 6"/>',
    arrow: '<path d="M5 12h14m0 0-6-6m6 6-6 6"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M4.5 6.5h15M9.5 6.5V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M7 6.5 8 20a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-13.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.4"/>',
    shield: '<path d="M12 2.8 5 5.8v5.4c0 4.5 3 8 7 10 4-2 7-5.5 7-10V5.8l-7-3Z"/><path d="m8.8 11.8 2.2 2.2 4.2-4.4"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.8v6.4l5-3.2-5-3.2Z" fill="currentColor" stroke="none"/>',
    external: '<path d="M14 4h6v6M20 4l-8.5 8.5M18 14v5a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7.5A1.5 1.5 0 0 1 5 6h5"/>',
    hash2: '<path d="M9.5 3 8 21M16.5 3 15 21M4 9h16M3.2 15h16"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    wand: '<path d="M5 19 16 8M14 4v3M20 10h-3M18.5 5.5l-2 2M9 5l.8 2M4 10l2 .8"/>'
  };
  CT.icon = function (name, size) {
    const p = P[name] || P.grid4;
    const s = size || 20;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  };

  /* ---------- basic utils ---------- */
  CT.$ = (s, r) => (r || document).querySelector(s);
  CT.$$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  CT.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  CT.uid = () => Math.random().toString(36).slice(2, 9);
  CT.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  CT.debounce = function (fn, ms) { let t; return function () { clearTimeout(t); const a = arguments, c = this; t = setTimeout(() => fn.apply(c, a), ms || 200); }; };
  CT.bytes = function (n) {
    if (!isFinite(n)) return '—';
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB';
    return (n / 1048576).toFixed(n < 10485760 ? 2 : 1) + ' MB';
  };
  CT.pct = (a, b) => (!b ? 0 : Math.round((a / b) * 1000) / 10);

  CT.toast = function (msg, type) {
    const wrap = CT.$('#toastWrap');
    if (!wrap) return;
    const t = document.createElement('div');
    t.className = 'toast' + (type === 'err' ? ' err' : '');
    t.innerHTML = '<span class="ic">' + (type === 'err' ? '!' : '✓') + '</span><span>' + CT.esc(msg) + '</span>';
    wrap.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 220); }, 2300);
  };

  CT.copy = async function (text) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove();
      }
      CT.toast(CT.t('copied'));
      return true;
    } catch (e) { CT.toast(CT.t('copyFail'), 'err'); return false; }
  };
  CT.copyEl = function (btn, text) {
    CT.copy(text);
    if (btn) {
      const old = btn.innerHTML;
      btn.innerHTML = CT.icon('check', 14) + ' ' + (CT.state.lang === 'en' ? 'Copied' : '복사됨');
      setTimeout(() => { btn.innerHTML = old; }, 1400);
    }
  };
  CT.download = function (blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };
  CT.downloadUrl = function (url, filename) {
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
  };
  CT.fmtTime = function (sec, withMs) {
    sec = Math.max(0, sec);
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.floor(sec % 60);
    const ms = Math.round((sec - Math.floor(sec)) * 1000);
    const p = (n, l) => String(n).padStart(l || 2, '0');
    return (h ? h + ':' + p(m) : m + ':' + p(s)) + (withMs ? '.' + p(ms, 3) : '');
  };

  /* ---------- files & images ---------- */
  CT.readText = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsText(file); });
  CT.readBuffer = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsArrayBuffer(file); });
  CT.readDataURL = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsDataURL(file); });
  CT.baseName = (name) => String(name || 'file').replace(/\.[^.]+$/, '').replace(/[^\w\-가-힣]+/g, '_').slice(0, 60) || 'file';
  CT.loadImage = function (src) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => res(img);
      img.onerror = () => rej(new Error('이미지를 불러올 수 없어요 / Could not load image'));
      img.crossOrigin = 'anonymous';
      if (src instanceof Blob) { const u = URL.createObjectURL(src); img._revoke = u; img.src = u; }
      else img.src = src;
    });
  };
  CT.canvasBlob = (canvas, type, q) => new Promise((res, rej) => {
    canvas.toBlob(b => b ? res(b) : rej(new Error('Canvas export failed')), type || 'image/png', q);
  });
  CT.newCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  CT.drawCover = function (ctx, img, dx, dy, dw, dh) {
    const s = Math.max(dw / img.width, dh / img.height);
    const w = img.width * s, h = img.height * s;
    ctx.drawImage(img, dx + (dw - w) / 2, dy + (dh - h) / 2, w, h);
  };
  CT.drawContain = function (ctx, img, dx, dy, dw, dh) {
    const s = Math.min(dw / img.width, dh / img.height);
    const w = img.width * s, h = img.height * s;
    ctx.drawImage(img, dx + (dw - w) / 2, dy + (dh - h) / 2, w, h);
  };
  CT.formatBytesPair = (a, b) => {
    const d = b - a;
    const p = a ? Math.round((d / a) * 1000) / 10 : 0;
    return { txt: (d <= 0 ? '−' : '+') + CT.bytes(Math.abs(d)) + (a ? ' (' + (d <= 0 ? '−' : '+') + Math.abs(p) + '%)' : ''), better: d <= 0 };
  };

  /* ---------- color ---------- */
  CT.hexToRgb = function (hex) {
    let h = String(hex || '').trim().replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16);
    if (isNaN(n) || h.length !== 6) return { r: 0, g: 0, b: 0 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  };
  CT.rgbToHex = (r, g, b) => '#' + [r, g, b].map(v => CT.clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  CT.relLum = function (hex) {
    const { r, g, b } = CT.hexToRgb(hex);
    const a = [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  };
  CT.contrast = function (a, b) {
    const l1 = CT.relLum(a), l2 = CT.relLum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  CT.rgbToHsl = function (r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    let h = 0, s = 0, l = (mx + mn) / 2;
    if (mx !== mn) {
      const d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  /* ---------- quantize (median cut, small palettes) ---------- */
  CT.quantize = function (rgba, maxColors) {
    const px = [];
    const total = rgba.length / 4;
    const step = Math.max(1, Math.floor(total / 30000));
    for (let i = 0; i < total; i += step) {
      const o = i * 4;
      if (rgba[o + 3] < 120) continue;
      px.push([rgba[o], rgba[o + 1], rgba[o + 2]]);
    }
    if (!px.length) return [[20, 20, 24]];
    const range = (box) => {
      let mn = [255, 255, 255], mx = [0, 0, 0];
      for (const p of box) for (let c = 0; c < 3; c++) { if (p[c] < mn[c]) mn[c] = p[c]; if (p[c] > mx[c]) mx[c] = p[c]; }
      return { d: Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]), mn, mx };
    };
    let boxes = [px];
    while (boxes.length < maxColors) {
      let bi = -1, best = -1;
      for (let i = 0; i < boxes.length; i++) {
        const sc = range(boxes[i]).d * Math.cbrt(boxes[i].length);
        if (sc > best) { best = sc; bi = i; }
      }
      if (bi < 0) break;
      const box = boxes[bi];
      if (box.length < 2) break;
      const rr = range(box);
      let ch = 0;
      if (rr.mx[1] - rr.mn[1] > rr.mx[ch] - rr.mn[ch]) ch = 1;
      if (rr.mx[2] - rr.mn[2] > rr.mx[ch] - rr.mn[ch]) ch = 2;
      box.sort((a, b) => a[ch] - b[ch]);
      const mid = Math.floor(box.length / 2);
      boxes.splice(bi, 1, box.slice(0, mid), box.slice(mid));
    }
    return boxes.filter(b => b.length).map(box => {
      let r = 0, g = 0, b = 0;
      for (const p of box) { r += p[0]; g += p[1]; b += p[2]; }
      return [Math.round(r / box.length), Math.round(g / box.length), Math.round(b / box.length)];
    });
  };

  /* ---------- zip ---------- */
  CT.zip = function (files, name) {
    if (!window.JSZip) return Promise.reject(new Error('ZIP library unavailable'));
    const zip = new JSZip();
    const used = {};
    files.forEach(f => {
      let n = f.name;
      if (used[n]) { const dot = n.lastIndexOf('.'); n = dot > 0 ? n.slice(0, dot) + '-' + used[f.name] + n.slice(dot) : n + '-' + used[f.name]; }
      used[f.name] = (used[f.name] || 0) + 1;
      zip.file(n, f.blob);
    });
    return zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
  };

  /* ---------- UI builders ---------- */
  CT.fileZone = function (opts) {
    opts = opts || {};
    const lab = document.createElement('label');
    lab.className = 'dropzone' + (opts.compact ? ' compact' : '');
    lab.innerHTML =
      '<input type="file" accept="' + (opts.accept || 'image/*') + '"' + (opts.multiple ? ' multiple' : '') + ' hidden>' +
      '<span class="dz-ico">' + CT.icon(opts.icon || 'upload', 22) + '</span>' +
      '<span><span class="dz-main">' + (opts.title || CT.t('dragDrop')) + '</span>' +
      '<span class="dz-sub">' + (opts.sub || CT.t('orClick')) + '</span></span>';
    const input = lab.querySelector('input');
    input.addEventListener('change', () => { if (input.files && input.files.length) opts.onFiles(Array.from(input.files)); input.value = ''; });
    lab.addEventListener('dragover', e => { e.preventDefault(); lab.classList.add('drag'); });
    lab.addEventListener('dragleave', () => lab.classList.remove('drag'));
    lab.addEventListener('drop', e => {
      e.preventDefault(); lab.classList.remove('drag');
      const files = Array.from(e.dataTransfer.files || []);
      if (files.length) opts.onFiles(files);
    });
    return lab;
  };

  CT.range = function (o) {
    const id = o.id || ('r-' + CT.uid());
    const val = o.value;
    return '<div class="range-field">' +
      '<div class="range-top"><span>' + o.label + '</span><output for="' + id + '">' + (o.fmt ? o.fmt(val) : val) + '</output></div>' +
      '<input type="range" id="' + id + '" min="' + (o.min == null ? 0 : o.min) + '" max="' + (o.max == null ? 100 : o.max) + '" step="' + (o.step || 1) + '" value="' + val + '"' + (o.attr || '') + '>' +
      '</div>';
  };
  CT.syncRange = function (input) {
    const min = +input.min || 0, max = +input.max || 100, v = +input.value;
    input.style.setProperty('--fill', ((v - min) / (max - min) * 100) + '%');
    const out = input.parentNode.querySelector('output');
    if (out) out.textContent = (input.dataset.fmt ? input.dataset.fmt.replace('{v}', v) : v) + (input.dataset.suffix || '');
  };
  CT.wireRanges = function (root) {
    CT.$$('input[type=range]', root).forEach(r => {
      CT.syncRange(r);
      r.addEventListener('input', () => CT.syncRange(r));
    });
  };

  CT.seg = function (name, options, value) {
    return '<div class="seg" data-seg="' + name + '" role="group">' + options.map(o =>
      '<button type="button" data-val="' + CT.esc(o.v) + '" aria-pressed="' + (String(o.v) === String(value)) + '">' + o.l + '</button>'
    ).join('') + '</div>';
  };
  CT.segValue = function (root, name) {
    const b = CT.$('[data-seg="' + name + '"] button[aria-pressed="true"]', root);
    return b ? b.dataset.val : null;
  };
  CT.wireSeg = function (root, name, cb) {
    const g = CT.$('[data-seg="' + name + '"]', root);
    if (!g) return;
    g.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      CT.$$('button', g).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      if (cb) cb(b.dataset.val);
    });
  };

  CT.dropzoneStyles = null;
  CT.notice = function (text, kind) {
    return '<div class="notice ' + (kind || '') + '">' + CT.icon(kind === 'good' ? 'check' : 'info', 15) + '<span>' + text + '</span></div>';
  };
  CT.footnote = function (text) {
    return '<div class="tool-footnote">' + CT.icon('shield', 14) + '<span>' + text + '</span></div>';
  };

  /* ---------- result file list ---------- */
  CT.fileList = function (el, items, onRemove) {
    if (!items.length) {
      el.innerHTML = '<div class="muted small" style="grid-column:1/-1;padding:18px 0;text-align:center">' + CT.L('아직 결과가 없어요', 'Nothing here yet') + '</div>';
      return;
    }
    el.innerHTML = items.map((f, i) =>
      '<div class="result-item" data-i="' + i + '" title="' + CT.esc(CT.L('클릭해서 다운로드', 'Click to download')) + '">' +
      '<button class="rm" data-rm="' + i + '" aria-label="remove">×</button>' +
      '<div class="thumb">' + (f.thumb || f.url ? '<img src="' + (f.thumb || f.url) + '" alt="">' : CT.icon('image', 26)) + '</div>' +
      '<div class="meta"><span class="nm">' + CT.esc(f.name) + '</span>' +
      (f.note ? '<span>' + f.note + '</span>' : '') +
      '<span class="sz"><span>' + CT.bytes(f.blob ? f.blob.size : 0) + '</span>' +
      (f.delta ? '<span class="' + (f.delta.better ? 'saved' : 'grew') + '">' + f.delta.txt + '</span>' : '') +
      '</span></div></div>').join('');
    el.onclick = function (e) {
      const rm = e.target.closest('[data-rm]');
      if (rm) { if (onRemove) onRemove(+rm.dataset.rm); return; }
      const card = e.target.closest('.result-item');
      if (card) { const f = items[+card.dataset.i]; if (f && f.blob) CT.download(f.blob, f.name); }
    };
  };

  /* ---------- registry ---------- */
  CT.register = function (tool) {
    tool.n = CT.tools.length + 1;
    CT.tools.push(tool);
  };
  CT.byId = (id) => CT.tools.find(t => t.id === id);
  CT.recent = () => LS.get('recent', []).filter(id => CT.byId(id)).slice(0, 5);
  CT.pushRecent = function (id) {
    const r = LS.get('recent', []).filter(x => x !== id);
    r.unshift(id); LS.set('recent', r.slice(0, 5));
  };
})();
