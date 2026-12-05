/* =========================================================
   CreatorKit app shell — dashboard, router, settings, PWA
   ========================================================= */
(function () {
  const CT = window.CT;
  const view = document.getElementById('view');
  let filter = 'all';
  let query = '';

  /* ---------- settings ---------- */
  function applyTheme() {
    document.documentElement.dataset.theme = CT.state.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = CT.state.theme === 'dark' ? '#0b0d12' : '#f6f7fb';
  }
  function applyLang() {
    const lang = CT.state.lang;
    document.documentElement.lang = lang;
    CT.$$('#langToggle button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const note = document.getElementById('footerNote');
    if (note) note.textContent = CT.L('모든 처리는 내 브라우저 안에서. 파일 업로드 없음 · 서버비 0원 · 무료.',
      'Everything runs in your browser. No uploads · zero server cost · free.');
    const il = document.getElementById('installBtnLabel');
    if (il) il.textContent = CT.L('앱 설치', 'Install app');
    const copy = document.getElementById('footerCopy');
    if (copy) copy.textContent = CT.L(
      '© 2026 CreatorKit · 인스타그램, 틱톡, 유튜브, X, 스레드와 무관한 독립 사이트입니다.',
      '© 2026 CreatorKit · An independent site, not affiliated with Instagram, TikTok, YouTube, X or Threads.');
    const nav = document.getElementById('footerNav');
    if (nav) {
      const cur = (location.hash.match(/^#\/(about|privacy|terms|contact)/) || [])[1];
      nav.innerHTML = CT.pageMeta.order.map(k =>
        '<a href="#/' + k + '"' + (cur === k ? ' aria-current="page"' : '') + '>' +
        CT.esc(CT.pageMeta.label[k][lang]) + '</a>').join('');
    }
    document.title = CT.L('CreatorKit — SNS 크리에이터 실전 툴 30', 'CreatorKit — 30 real-world tools for creators');
  }

  /* ---------- home ---------- */
  function toolCard(t) {
    const cat = CT.cats[t.cat];
    return '<a class="tool-card cat-' + t.cat + '" href="#/t/' + t.id + '" data-tool-id="' + t.id + '">' +
      '<div class="tc-top"><span class="tc-icon">' + CT.icon(t.icon, 22) + '</span><span class="tc-num">' + String(t.n).padStart(2, '0') + '</span></div>' +
      '<h3 class="tc-title">' + CT.esc(CT.L(t.title.ko, t.title.en)) + '</h3>' +
      '<p class="tc-desc">' + CT.esc(CT.L(t.desc.ko, t.desc.en)) + '</p>' +
      '<div class="tc-foot"><span class="tc-cat">' + CT.L(cat.ko, cat.en) + '</span><span class="tc-go">' + CT.icon('arrow', 14) + '</span></div>' +
      '</a>';
  }

  function matches(t) {
    if (filter !== 'all' && t.cat !== filter) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    const hay = [t.title.ko, t.title.en, t.desc.ko, t.desc.en].concat(t.keywords || []).join(' ').toLowerCase();
    return hay.includes(q);
  }

  function renderHome() {
    const counts = { all: CT.tools.length };
    CT.tools.forEach(t => counts[t.cat] = (counts[t.cat] || 0) + 1);
    const catOrder = ['all', 'image', 'video', 'text', 'marketing', 'etc'];
    const recents = CT.recent().map(id => CT.byId(id)).filter(Boolean);
    view.innerHTML =
      '<section class="hero">' +
      '<span class="eyebrow"><span class="pulse"></span>' + CT.L('SNS 크리에이터 · 블로거 올인원 툴킷', 'All-in-one toolkit for creators & bloggers') + '</span>' +
      '<h1>' + CT.L('크리에이터의 <span class="grad">실전 툴 30</span>', 'The <span class="grad">30 tools</span> every creator needs') + '</h1>' +
      '<p class="lead">' + CT.L(
        '이미지 자르기부터 썸네일·자막·해시태그·협찬 단가까지. 지피티한테 시키기 번거로운 일을 브라우저에서 3초 만에 끝내세요. 회원가입 없음, 업로드 없음, 무료.',
        'Crop, compress, thumbnails, captions, hashtags, sponsorship rates — the fiddly jobs an AI chat makes you redo, finished in three seconds in your browser. No signup, no uploads, free.') + '</p>' +
      '<div class="hero-stats">' +
      '<span class="stat"><b>30</b>' + CT.L('실전 툴', 'tools') + '</span>' +
      '<span class="stat">' + CT.icon('shield', 14) + '<b>0</b>' + CT.L('업로드', 'uploads') + '</span>' +
      '<span class="stat">' + CT.icon('download', 14) + 'KO / EN</span>' +
      '<span class="stat">' + CT.icon('star', 14) + CT.L('무료 · PWA', 'Free · PWA') + '</span>' +
      '</div></section>' +

      '<div class="controls' + (query ? ' has-query' : '') + '" id="controls">' +
      '<div class="search-box">' + CT.icon('search', 18) +
      '<input type="search" id="searchInput" placeholder="' + CT.L('무엇을 도와드릴까요? (예: 릴스, 압축, 해시태그)', 'Search tools (e.g. reels, compress, hashtag)') + '" autocomplete="off" value="' + CT.esc(query) + '" aria-label="Search tools">' +
      '<kbd>/</kbd><button class="search-clear" id="searchClear" aria-label="Clear">×</button></div>' +
      '<div class="chips" id="chips">' + catOrder.map(c => {
        const label = c === 'all' ? CT.L('전체', 'All') : CT.L(CT.cats[c].ko, CT.cats[c].en);
        return '<button class="chip" data-cat="' + c + '" aria-pressed="' + (filter === c) + '">' + label + ' <span class="n">' + (counts[c] || 0) + '</span></button>';
      }).join('') + '</div>' +
      (recents.length ? '<div class="recent"><span class="lbl">' + CT.L('최근 사용', 'Recent') + '</span>' +
        recents.map(t => '<button data-recent="' + t.id + '">' + CT.esc(CT.L(t.title.ko, t.title.en)) + '</button>').join('') + '</div>' : '') +
      '</div>' +

      '<div class="section-label">' + CT.L('툴 모음', 'Tool collection') + '<span id="resultCount" class="muted">' + CT.tools.filter(matches).length + ' / ' + CT.tools.length + '</span></div>' +
      '<div class="grid" id="toolGrid">' + (CT.tools.filter(matches).map(toolCard).join('') ||
        '<div class="empty-state"><b>' + CT.L('검색 결과가 없어요', 'No tools match that') + '</b>' + CT.L('다른 단어로 검색하거나 전체를 눌러 보세요.', 'Try another word or hit All.') + '</div>') + '</div>' +
      '<section class="mt-lg" style="margin-top:44px">' +
      '<div class="notice info">' + CT.icon('shield', 15) + '<span>' + CT.L(
        '모든 파일은 내 기기 안에서만 처리되고 어디에도 전송되지 않습니다. 즐겨찾기·설정은 이 브라우저에만 저장돼요.',
        'Every file is processed on your device and never sent anywhere. Settings and saved items live only in this browser.') + '</span></div>' +
      '</section>' +
      '<section class="info-links">' +
      '<div class="section-label">' + CT.L('사이트 안내', 'Site information') + '</div>' +
      '<div class="info-grid">' + CT.pageMeta.order.map(k =>
        '<a class="info-card" href="#/' + k + '"><b>' + CT.esc(CT.pageMeta.label[k][CT.state.lang]) + '</b>' +
        '<span>' + CT.esc(CT.pageMeta.desc[k][CT.state.lang]) + '</span>' + CT.icon('arrow', 14) + '</a>').join('') +
      '</div></section>';

    const inp = document.getElementById('searchInput');
    inp.addEventListener('input', CT.debounce(() => {
      query = inp.value.trim();
      const grid = document.getElementById('toolGrid');
      const list = CT.tools.filter(matches);
      grid.innerHTML = list.map(toolCard).join('') ||
        '<div class="empty-state"><b>' + CT.L('검색 결과가 없어요', 'No tools match that') + '</b>' + CT.L('다른 단어로 검색하거나 전체를 눌러 보세요.', 'Try another word or hit All.') + '</div>';
      document.getElementById('resultCount').textContent = list.length + ' / ' + CT.tools.length;
      document.getElementById('controls').classList.toggle('has-query', !!query);
    }, 90));
    document.getElementById('searchClear').addEventListener('click', () => {
      query = ''; inp.value = ''; renderHome(); inp.focus();
    });
    document.getElementById('chips').addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      filter = b.dataset.cat; renderHome();
    });
    view.addEventListener('click', e => {
      const r = e.target.closest('[data-recent]');
      if (r) location.hash = '#/t/' + r.dataset.recent;
    }, { once: true });
    document.title = CT.L('CreatorKit — SNS 크리에이터 실전 툴 30', 'CreatorKit — 30 real-world tools for creators');
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', CT.L(
      '이미지·영상·텍스트·마케팅까지, SNS 크리에이터를 위한 실전 툴 30종. 모든 처리는 브라우저 안에서, 업로드 없이 무료로.',
      'Thirty practical tools for creators — images, video, text and marketing. Everything runs in your browser, with no uploads and no cost.'));
  }

  /* ---------- tool guide (long-form content under each tool) ---------- */
  function guideHTML(t) {
    const g = CT.guides && CT.guides[t.id];
    if (!g) return '';
    const c = CT.state.lang === 'en' ? g.en : g.ko;
    if (!c) return '';
    const secs = (c.sections || []).map(s =>
      '<article class="tg-card"><h3>' + CT.esc(s.t) + '</h3><p>' + s.b + '</p></article>').join('');
    const faq = (c.faq || []).map((f, i) =>
      '<div class="tg-qa"><dt><span class="q">Q' + (i + 1) + '</span>' + CT.esc(f.q) + '</dt>' +
      '<dd>' + CT.esc(f.a) + '</dd></div>').join('');
    return '<section class="tool-guide" id="toolGuide" aria-labelledby="guideTitle">' +
      '<header class="tg-head">' +
      '<span class="tg-kicker">' + CT.L('사용 가이드', 'GUIDE') + '</span>' +
      '<h2 id="guideTitle">' + CT.L('이 툴, 이렇게 쓰면 더 좋아요', 'How to get more out of this tool') + '</h2>' +
      (c.lead ? '<p class="tg-lead">' + CT.esc(c.lead) + '</p>' : '') +
      '</header>' +
      '<div class="tg-sections">' + secs + '</div>' +
      '<div class="tg-faq"><h3>' + CT.L('자주 묻는 질문', 'Frequently asked questions') + '</h3>' +
      '<dl class="tg-qalist">' + faq + '</dl></div>' +
      '</section>';
  }

  /* ---------- tool ---------- */
  function renderTool(t) {
    const cat = CT.cats[t.cat];
    view.innerHTML =
      '<div class="tool-page" data-tool-view="' + t.id + '">' +
      '<a class="back-link" href="#/">' + CT.icon('back', 15) + ' ' + CT.L('전체 툴', 'All tools') + '</a>' +
      '<div class="tool-head cat-' + t.cat + '">' +
      '<span class="tc-icon">' + CT.icon(t.icon, 25) + '</span>' +
      '<div><h2>' + CT.esc(CT.L(t.title.ko, t.title.en)) + '</h2>' +
      '<p>' + CT.esc(CT.L(t.desc.ko, t.desc.en)) + '</p>' +
      '<div class="badges"><span class="badge">' + CT.L(cat.ko, cat.en) + '</span>' +
      '<span class="badge local">' + CT.t('localBadge') + '</span>' +
      '<span class="badge">' + CT.L('무료', 'Free') + '</span>' +
      '<span class="badge">' + String(t.n).padStart(2, '0') + ' / 30</span></div></div></div>' +
      '<div class="tool-body" id="toolBody"></div>' +
      guideHTML(t) +
      (t.footnote ? CT.footnote(CT.L(t.footnote.ko, t.footnote.en)) : CT.footnote(CT.L(
        '이 툴은 브라우저 안에서만 동작해요. 파일이 서버로 전송되지 않습니다.',
        'This tool runs entirely in your browser. Your files never leave your device.'))) +
      '</div>';
    const body = document.getElementById('toolBody');
    try {
      t.mount(body);
    } catch (err) {
      console.error(err);
      body.innerHTML = '<div class="notice">' + CT.icon('info', 15) + '<span>' + CT.esc(String(err.message || err)) + '</span></div>';
    }
    CT.pushRecent(t.id);
    document.title = CT.L(t.title.ko, t.title.en) + ' — CreatorKit';
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', CT.L(t.desc.ko, t.desc.en));
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    document.getElementById('view').focus({ preventScroll: true });
  }

  /* ---------- static info pages ---------- */
  function pageNav(key) {
    const others = CT.pageMeta.order.filter(k => k !== key);
    return '<nav class="doc-nav" aria-label="' + CT.esc(CT.L('사이트 안내 페이지', 'Site information pages')) + '">' +
      '<span class="doc-nav-label">' + CT.L('다른 안내', 'More about this site') + '</span>' +
      '<div class="doc-nav-links">' + others.map(k =>
        '<a href="#/' + k + '">' + CT.icon(k === 'contact' ? 'user' : k === 'privacy' ? 'shield' : k === 'terms' ? 'list' : 'info', 14) +
        CT.esc(CT.pageMeta.label[k][CT.state.lang]) + '</a>').join('') + '</div></nav>';
  }

  function renderPage(key) {
    const P = CT.pages && CT.pages[key];
    if (!P) { renderHome(); return; }
    const lang = CT.state.lang;
    const c = P[lang] || P.ko;
    view.innerHTML =
      '<article class="doc-page" data-page="' + key + '">' +
      '<a class="back-link" href="#/">' + CT.icon('back', 15) + ' ' + CT.L('전체 툴', 'All tools') + '</a>' +
      '<header class="doc-head">' +
      '<span class="tg-kicker">' + CT.esc(CT.pageMeta.kicker[key][lang]) + '</span>' +
      '<h1>' + CT.esc(c.title) + '</h1>' +
      '<p class="doc-lead">' + CT.esc(c.lead) + '</p>' +
      (c.updated ? '<p class="doc-updated">' + CT.esc(c.updated) + '</p>' : '') +
      '</header>' +
      '<div class="doc-body">' + (c.blocks || []).map(b =>
        '<section class="doc-block"><h2>' + CT.esc(b.h) + '</h2>' +
        (b.p || []).map(p => '<p>' + p + '</p>').join('') + '</section>').join('') +
      '</div>' + pageNav(key) + '</article>';
    document.title = CT.esc(c.title) + ' — CreatorKit';
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', c.lead);
    applyLang();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    view.focus({ preventScroll: true });
  }

  /* ---------- router ---------- */
  function route() {
    const pageM = location.hash.match(/^#\/(about|privacy|terms|contact)\/?$/);
    if (pageM) { renderPage(pageM[1]); return; }
    const m = location.hash.match(/^#\/t\/([\w-]+)/);
    const t = m && CT.byId(m[1]);
    if (t) renderTool(t);
    else renderHome();
  }
  window.addEventListener('hashchange', route);

  function rerender() { applyTheme(); applyLang(); route(); }

  document.getElementById('themeToggle').addEventListener('click', () => {
    CT.state.theme = CT.state.theme === 'dark' ? 'light' : 'dark';
    CT.LS.set('theme', CT.state.theme);
    applyTheme();
  });
  document.getElementById('langToggle').addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]'); if (!b) return;
    if (b.dataset.lang === CT.state.lang) return;
    CT.state.lang = b.dataset.lang;
    CT.LS.set('lang', CT.state.lang);
    rerender();
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      const s = document.getElementById('searchInput');
      if (s) { e.preventDefault(); s.focus(); }
    }
    if (e.key === 'Escape' && document.activeElement && document.activeElement.id === 'searchInput') {
      document.activeElement.blur();
    }
  });

  applyTheme(); applyLang();
  if (!location.hash) location.hash = '#/';
  route();

  /* ---------- PWA ---------- */
  let deferred = null;
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (!standalone) document.getElementById('installBtn').hidden = false;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferred = e;
    document.getElementById('installBtn').hidden = false;
  });
  document.getElementById('installBtn').addEventListener('click', async () => {
    if (deferred) {
      deferred.prompt();
      try { await deferred.userChoice; } catch (e) {}
      deferred = null;
      document.getElementById('installBtn').hidden = true;
      return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    CT.toast(isIOS
      ? CT.L('Safari 공유 버튼 → “홈 화면에 추가”를 눌러 설치하세요', 'Tap Share in Safari → “Add to Home Screen” to install')
      : CT.L('브라우저 메뉴(⋮) → “앱 설치”를 눌러 설치하세요', 'Open the browser menu (⋮) → “Install app”'));
  });
  window.addEventListener('appinstalled', () => { document.getElementById('installBtn').hidden = true; });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
