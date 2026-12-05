/* 16 — Instagram / Threads line-break cleaner */
(function () {
  const L = CT.L;
  const ZWSP = '\u200B';
  CT.register({
    id: 'linebreak', cat: 'text', icon: 'wrap',
    title: { ko: '인스타·스레드 줄바꿈 정리기', en: 'Instagram / Threads Line Break Fixer' },
    desc: {
      ko: '인스타에서 사라지는 빈 줄, 보이지 않는 문자로 살리세요. 줄 끝 공백·겹친 띄어쓰기까지 한 번에 정리.',
      en: 'Keep the blank lines Instagram eats — with invisible characters — and clean trailing spaces in one tap.'
    },
    keywords: ['line break', '줄바꿈', '인스타', 'instagram', 'threads', '스레드', '공백', '줄간격', '줄 정리'],
    mount(root) {
      let mode = 'instagram';
      const MODES = [
        { v: 'instagram', l: L('인스타그램', 'Instagram') },
        { v: 'threads', l: L('스레드', 'Threads') },
        { v: 'blog', l: L('블로그/노션', 'Blog / Notion') },
        { v: 'clean', l: L('공백만 정리', 'Whitespace only') }
      ];
      root.innerHTML =
        '<div class="split">' +
        '<div>' +
        '<div class="field"><div class="inline"><span class="field-label">' + L('정리 방식', 'Mode') + '</span></div>' +
        CT.seg('lbmode', MODES, 'instagram') + '</div>' +
        '<div class="field"><label for="lbin">' + L('원본 텍스트', 'Your text') + '</label>' +
        '<textarea class="textarea" id="lbin" rows="10" placeholder="' + L('인스타에 올릴 캡션을 붙여넣으세요.\n\n빈 줄도 그대로 살려 드려요.', 'Paste your caption here.\n\nBlank lines will survive.') + '"></textarea></div>' +
        '<div class="btn-row"><button class="btn soft sm" id="lbclean">' + CT.icon('wand', 14) + ' ' + L('정리하기', 'Clean') + '</button>' +
        '<button class="btn ghost sm" id="lbclear">' + CT.t('clear') + '</button>' +
        '<span class="muted small" id="lbinfo"></span></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('인스타·스레드는 빈 줄을 지워 버려요. 이 툴은 빈 줄 자리에 보이지 않는 문자(ZWSP)를 넣어 줄바꿈을 지켜 줍니다.', 'Instagram and Threads collapse blank lines. This tool places an invisible character (ZWSP) on empty lines so your spacing survives.') + '</span></div>' +
        '</div>' +
        '<div>' +
        '<div class="field"><label for="lbout">' + L('복사할 결과', 'Result to copy') + '</label>' +
        '<textarea class="textarea" id="lbout" rows="10" readonly spellcheck="false"></textarea></div>' +
        '<div class="btn-row"><button class="btn primary" id="lbcopy">' + CT.icon('copy', 15) + ' ' + L('결과 복사', 'Copy result') + '</button>' +
        '<button class="btn ghost sm" id="lbstrip">' + L('보이지 않는 문자 제거', 'Remove invisible chars') + '</button></div>' +
        '<div class="muted small mt" id="lbstat"></div>' +
        '<label class="switch mt"><input type="checkbox" id="lbshow"><span class="track"></span>' + L('보이지 않는 문자를 ␣로 보기', 'Show invisible chars as ␣') + '</label>' +
        '</div></div>';

      const input = root.querySelector('#lbin'), out = root.querySelector('#lbout');
      const seg = root.querySelector('[data-seg="lbmode"]');
      seg.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        CT.$$('button', seg).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        mode = b.dataset.val; run();
      });

      function transform(text) {
        let t = text.replace(/\r\n?/g, '\n');
        if (mode === 'instagram' || mode === 'threads') {
          t = t.split('\n').map(line => line.replace(/[ \t]+$/g, '')).join('\n');
          t = t.replace(/\n{3,}/g, '\n\n');
          t = t.split('\n').map(line => line.trim() === '' ? ZWSP : line).join('\n');
          // no need for trailing ZWSP line; trim outer invisible
        } else if (mode === 'blog') {
          const paras = t.split(/\n{2,}/).map(p => p.split('\n').map(s => s.trim()).filter(Boolean).join(' '));
          t = paras.join('\n\n');
          t = t.split('\n').map(line => line.replace(/[ \t]+$/g, '')).join('\n');
        } else {
          t = t.split('\n').map(line => line.replace(/[ \t]+$/g, '').replace(/[ \t]{2,}/g, ' ')).join('\n');
          t = t.replace(/\n{3,}/g, '\n\n');
        }
        return t.trim();
      }
      function run() {
        const raw = input.value;
        const res = transform(raw);
        out.value = res;
        const chars = res.length;
        const bytes = new Blob([res]).size;
        const lines = res ? res.split('\n').length : 0;
        const blank = (res.match(/\n\u200B\n/g) || []).length;
        root.querySelector('#lbstat').innerHTML =
          '<b>' + chars.toLocaleString() + '</b> ' + L('자', 'chars') + ' · ' + bytes.toLocaleString() + ' B · ' +
          '<b>' + lines + '</b> ' + L('줄', 'lines') + (blank && (mode !== 'clean') ? ' · ' + L('지킨 빈 줄 ', 'blank lines kept ') + blank + L('개', '') : '');
        const show = root.querySelector('#lbshow').checked;
        if (show) out.value = res.replace(/\u200B/g, '␣');
      }
      input.addEventListener('input', run);
      root.querySelector('#lbclean').addEventListener('click', run);
      root.querySelector('#lbclear').addEventListener('click', () => { input.value = ''; run(); input.focus(); });
      root.querySelector('#lbshow').addEventListener('change', run);
      root.querySelector('#lbcopy').addEventListener('click', () => {
        if (!out.value) { CT.toast(CT.t('needInput'), 'err'); return; }
        // always copy the real text, not the visible markers
        const real = root.querySelector('#lbshow').checked ? out.value.replace(/␣/g, ZWSP) : out.value;
        CT.copy(real);
      });
      root.querySelector('#lbstrip').addEventListener('click', () => {
        out.value = out.value.replace(/[\u200B\u2063\uFEFF]/g, '');
        CT.toast(L('보이지 않는 문자를 지웠어요', 'Invisible characters removed'));
      });
      run();
    }
  });
})();
