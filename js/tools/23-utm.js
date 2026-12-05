/* 23 — UTM link builder */
(function () {
  const L = CT.L;
  const PRESETS = {
    instagram: { source: 'instagram', medium: 'social' },
    tiktok: { source: 'tiktok', medium: 'social' },
    threads: { source: 'threads', medium: 'social' },
    youtube: { source: 'youtube', medium: 'video' },
    blog: { source: 'naver_blog', medium: 'referral' },
    kakao: { source: 'kakaotalk', medium: 'social' }
  };
  CT.register({
    id: 'utm', cat: 'marketing', icon: 'link',
    title: { ko: 'UTM 추적 링크 생성기 (GA4)', en: 'UTM Campaign Link Builder' },
    desc: {
      ko: '어디서 들어온 방문자인지 GA4에서 구분되게. 채널 프리셋과 최근 이력 저장까지 한 화면에서.',
      en: 'Tag links so GA4 knows exactly which channel sent each visitor — with presets and saved history.'
    },
    keywords: ['utm', 'ga4', '추적', '링크', 'campaign', '마케팅', '유입', 'analytics'],
    mount(root) {
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="uurl">' + L('대상 URL', 'Destination URL') + '</label>' +
        '<input class="input mono" id="uurl" placeholder="https://example.com/page" value="https://creatorkit.app/"></div>' +
        '<div class="field"><span class="field-label">' + L('채널 프리셋', 'Channel presets') + '</span>' +
        '<div class="btn-row">' + Object.keys(PRESETS).map(k => '<button class="btn soft sm" data-preset="' + k + '">' + k + '</button>').join('') + '</div></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="usource">utm_source *</label><input class="input" id="usource" placeholder="instagram"></div>' +
        '<div class="field"><label for="umedium">utm_medium *</label><input class="input" id="umedium" placeholder="social"></div>' +
        '<div class="field"><label for="ucampaign">utm_campaign *</label><input class="input" id="ucampaign" placeholder="reels_launch"></div>' +
        '<div class="field"><label for="ucontent">utm_content</label><input class="input" id="ucontent" placeholder="video_01"></div>' +
        '<div class="field"><label for="uterm">utm_term</label><input class="input" id="uterm" placeholder="keyword"></div>' +
        '<div class="field"><label>&nbsp;</label><button class="btn primary" id="usave">' + CT.icon('plus', 14) + ' ' + L('이력에 저장', 'Save to history') + '</button></div>' +
        '</div>' +
        '<div class="notice info">' + CT.icon('info', 15) + '<span>' + L('소문자와 밑줄(_)을 쓰는 게 GA4에서 안전해요. campaign은 캠페인 이름, content는 소재를 구분합니다.', 'Lowercase and underscores are safest in GA4. Use campaign for the campaign and content for the creative.') + '</span></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('완성된 링크', 'Your tagged link') + '</div>' +
        '<div class="copy-row"><span id="uout" class="mono">—</span></div>' +
        '<div class="btn-row mt"><button class="btn primary" id="ucopy">' + CT.icon('copy', 15) + ' ' + L('링크 복사', 'Copy link') + '</button>' +
        '<button class="btn soft" id="uopen" disabled>' + CT.icon('external', 14) + ' ' + L('열어 보기', 'Open') + '</button></div>' +
        '<div class="section-label">' + L('최근 이력', 'Recent links') + '<span class="muted small" style="text-transform:none;letter-spacing:0">' + L('이 브라우저에만 저장', 'saved locally') + '</span></div>' +
        '<div id="uhist" class="hist-list"></div></div></div>';

      const q = id => root.querySelector('#' + id);
      function build() {
        const base = q('uurl').value.trim();
        if (!base) { q('uout').textContent = '—'; return ''; }
        let url;
        try { url = new URL(base); } catch (e) {
          q('uout').textContent = L('올바른 URL을 입력해 주세요 (https:// 포함)', 'Enter a valid URL (including https://)');
          return '';
        }
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((key, i) => {
          const val = q(['usource', 'umedium', 'ucampaign', 'ucontent', 'uterm'][i]).value.trim();
          if (val) url.searchParams.set(key, val); else url.searchParams.delete(key);
        });
        const out = url.toString();
        q('uout').textContent = out;
        q('uopen').disabled = false;
        return out;
      }
      ['uurl', 'usource', 'umedium', 'ucampaign', 'ucontent', 'uterm'].forEach(id => q(id).addEventListener('input', build));
      root.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
        const p = PRESETS[b.dataset.preset];
        q('usource').value = p.source; q('umedium').value = p.medium;
        if (!q('ucampaign').value) q('ucampaign').value = b.dataset.preset + '_' + new Date().toISOString().slice(5, 10).replace('-', '');
        build();
      }));
      q('ucopy').addEventListener('click', () => {
        const v = build();
        if (!v) { CT.toast(CT.t('needInput'), 'err'); return; }
        CT.copy(v);
      });
      q('uopen').addEventListener('click', () => { window.open(q('uout').textContent, '_blank', 'noopener'); });

      function renderHist() {
        const hist = CT.LS.get('utmHistory', []);
        const el = root.querySelector('#uhist');
        if (!hist.length) {
          el.innerHTML = '<div class="muted small" style="padding:10px 0">' + L('저장한 링크가 없어요.', 'No saved links yet.') + '</div>';
          return;
        }
        el.innerHTML = hist.map((h, i) =>
          '<div class="hist-item"><div class="hi-main"><span class="hi-label">' + CT.esc(h.label) + '</span><span class="hi-url">' + CT.esc(h.url) + '</span></div>' +
          '<button class="btn xs soft" data-copy="' + i + '">' + CT.icon('copy', 11) + '</button>' +
          '<button class="btn xs ghost" data-del="' + i + '">' + CT.icon('trash', 11) + '</button></div>').join('');
        el.onclick = e => {
          const c = e.target.closest('[data-copy]'), d = e.target.closest('[data-del]');
          if (c) CT.copy(hist[+c.dataset.copy].url);
          if (d) { hist.splice(+d.dataset.del, 1); CT.LS.set('utmHistory', hist); renderHist(); }
        };
      }
      q('usave').addEventListener('click', () => {
        const v = build();
        if (!v) { CT.toast(L('URL과 필수 값을 확인해 주세요', 'Check the URL and required fields'), 'err'); return; }
        if (!q('usource').value.trim() || !q('umedium').value.trim() || !q('ucampaign').value.trim()) {
          CT.toast(L('source · medium · campaign은 필수예요', 'source, medium and campaign are required'), 'err'); return;
        }
        const hist = CT.LS.get('utmHistory', []);
        hist.unshift({ label: q('ucampaign').value.trim(), url: v, ts: Date.now() });
        CT.LS.set('utmHistory', hist.slice(0, 12));
        renderHist();
        CT.toast(L('이력에 저장했어요', 'Saved to history'));
      });
      build(); renderHist();
    }
  });
})();
