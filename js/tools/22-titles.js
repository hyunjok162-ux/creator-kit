/* 22 — Title case & hook pattern formatter */
(function () {
  const L = CT.L;
  CT.register({
    id: 'titles', cat: 'text', icon: 'type',
    title: { ko: '제목 대소문자 · 후킹 패턴 포매터', en: 'Title Case & Hook Formatter' },
    desc: {
      ko: '제목 하나로 Title Case·대문자·후킹 문장 6가지를 만들어 드려요. 유튜브 100자 제한도 바로 확인.',
      en: 'One title becomes Title Case, UPPER, and six hook patterns — with YouTube’s 100-character limit checked.'
    },
    keywords: ['title', '제목', 'title case', '대문자', '후킹', 'hook', '유튜브', '썸네일', '제목짓기'],
    mount(root) {
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="tin">' + L('원래 제목', 'Your title') + '</label>' +
        '<input class="input" id="tin" value="' + CT.esc(L('릴스 편집 잘하는 법', 'how to edit reels like a pro')) + '"></div>' +
        '<div class="field"><span class="field-label">' + L('대소문자 변환', 'Case styles') + '</span>' +
        '<div class="btn-row"><button class="btn soft sm" data-case="title">Title Case</button>' +
        '<button class="btn soft sm" data-case="upper">UPPER</button>' +
        '<button class="btn soft sm" data-case="lower">lower</button>' +
        '<button class="btn soft sm" data-case="sentence">Sentence case</button></div></div>' +
        '<div class="field"><label for="tresult">' + L('변환 결과', 'Converted title') + '</label>' +
        '<input class="input" id="tresult" readonly></div>' +
        '<div class="btn-row"><button class="btn soft sm" id="tcopycase">' + CT.icon('copy', 13) + ' ' + L('복사', 'Copy') + '</button>' +
        '<button class="btn ghost sm" id="tuse">' + L('원제목으로 쓰기', 'Use as base') + '</button></div>' +
        '<label class="switch mt"><input type="checkbox" id="temoji"><span class="track"></span>' + L('후킹 이모지 붙이기', 'Add hook emoji') + '</label>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('유튜브 제목은 100자, 모바일에서는 60자 안팎에서 잘려요. 앞쪽에 핵심을 두세요.', 'YouTube titles max out at 100 chars; mobile cuts around 60. Put the point first.') + '</span></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('후킹 제목 6가지', 'Six hook titles') + '</div>' +
        '<div class="hook-list" id="thooks"></div></div></div>';

      const input = root.querySelector('#tin');
      const result = root.querySelector('#tresult');
      const small = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'on', 'at', 'to', 'of', 'in', 'by', 'with', 'from', 'vs', 'as', 'is']);

      function titleCase(s) {
        return s.toLowerCase().replace(/(^|\s|[-–—:|])([\p{L}\p{N}'’]+)/gu, (m, p, w, off) => {
          if (small.has(w) && off > 0) return p + w;
          return p + w.charAt(0).toUpperCase() + w.slice(1);
        });
      }
      function sentenceCase(s) {
        const t = s.toLowerCase();
        return t.replace(/(^\s*[\p{L}\p{N}]|[.!?]\s+[\p{L}\p{N}])/gu, m => m.toUpperCase());
      }
      function convert(kind) {
        const v = input.value;
        if (kind === 'title') return titleCase(v);
        if (kind === 'upper') return v.toUpperCase();
        if (kind === 'lower') return v.toLowerCase();
        return sentenceCase(v);
      }
      const hooksKo = [
        t => t + ' — 이거 모르면 진짜 손해',
        t => '솔직히 ' + t + ' 해봤습니다 (결과 공개)',
        t => t + ' 3분 요약 | 초보자도 가능',
        t => '아무도 알려주지 않는 ' + t + '의 비밀',
        t => t + ', 이렇게 하면 망합니다',
        t => '오늘부터 ' + t + ' 제대로 하는 법'
      ];
      const hooksEn = [
        t => t + ' — the mistake everyone makes',
        t => 'I tried ' + t + ' for 30 days (honest review)',
        t => t + ' in 3 minutes (beginner friendly)',
        t => 'Nobody talks about this side of ' + t,
        t => 'Stop doing ' + t + ' like this',
        t => 'How to actually master ' + t
      ];
      const emojis = ['🔥', '✨', '👇', '💡', '⚡', '🎬'];

      function renderHooks() {
        const base = input.value.trim();
        const ko = CT.state.lang !== 'en';
        const hooks = (ko ? hooksKo : hooksEn).map(f => f(base || (ko ? '제목' : 'your title')));
        const emojiOn = root.querySelector('#temoji').checked;
        root.querySelector('#thooks').innerHTML = hooks.map((h, i) => {
          const text = (emojiOn ? emojis[i] + ' ' : '') + h;
          const over = Array.from(text).length > 100;
          return '<div class="hook-item"><div class="hook-t">' + CT.esc(text) + '</div>' +
            '<div class="hook-meta"><span class="' + (over ? 'grew' : 'muted') + '">' + Array.from(text).length + ' / 100</span>' +
            '<button class="btn xs soft" data-copyhook="' + i + '">' + CT.icon('copy', 12) + ' ' + L('복사', 'Copy') + '</button></div></div>';
        }).join('');
        root.querySelector('#thooks').onclick = e => {
          const b = e.target.closest('[data-copyhook]'); if (!b) return;
          const i = +b.dataset.copyhook;
          const text = (emojiOn ? emojis[i] + ' ' : '') + hooks[i];
          CT.copy(text);
        };
      }
      root.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click', () => {
        result.value = convert(b.dataset.case);
      }));
      root.querySelector('#tcopycase').addEventListener('click', () => {
        if (!result.value) { CT.toast(CT.t('needInput'), 'err'); return; }
        CT.copy(result.value);
      });
      root.querySelector('#tuse').addEventListener('click', () => {
        if (!result.value) return;
        input.value = result.value; renderHooks();
      });
      input.addEventListener('input', renderHooks);
      root.querySelector('#temoji').addEventListener('change', renderHooks);
      result.value = titleCase(input.value);
      renderHooks();
    }
  });
})();
