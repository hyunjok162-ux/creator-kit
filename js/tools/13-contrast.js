/* 13 — Thumbnail text contrast (WCAG) checker */
(function () {
  const L = CT.L;
  CT.register({
    id: 'contrast', cat: 'image', icon: 'contrast',
    title: { ko: '썸네일 글자 가독성(WCAG) 체커', en: 'Thumbnail Contrast (WCAG) Checker' },
    desc: {
      ko: '썸네일 배경색과 글자색 대비를 점수로 확인하세요. AA·AAA 기준 통과 여부와 자동 보정까지.',
      en: 'Score the contrast between your thumbnail background and text. Check AA/AAA and auto-fix the color.'
    },
    keywords: ['contrast', '대비', 'wcag', '가독성', '썸네일', 'thumbnail', '접근성', '명암'],
    mount(root) {
      let bg = '#111827', fg = '#ffffff', fs = 44;
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="cbg2">' + L('배경색', 'Background') + '</label><input type="color" id="cbg2" value="' + bg + '"><input class="input mono mt" id="cbgHex" value="' + bg + '" spellcheck="false"></div>' +
        '<div class="field"><label for="cfg2">' + L('글자색', 'Text color') + '</label><input type="color" id="cfg2" value="' + fg + '"><input class="input mono mt" id="cfgHex" value="' + fg + '" spellcheck="false"></div>' +
        '</div>' +
        '<div class="btn-row"><button class="btn soft sm" id="cswap">' + CT.icon('refresh', 14) + ' ' + L('색 바꾸기', 'Swap') + '</button>' +
        '<button class="btn soft sm" id="cfix">' + CT.icon('wand', 14) + ' ' + L('AA까지 자동 보정', 'Auto-fix to AA') + '</button></div>' +
        '<div class="field mt">' + CT.range({ id: 'csize', label: L('미리보기 글자 크기', 'Preview text size'), min: 18, max: 96, step: 1, value: 44 }) + '</div>' +
        '<div class="notice info">' + CT.icon('info', 15) + '<span>' + L('썸네일 큰 글씨는 3:1(AA Large)이면 충분해요. 본문은 4.5:1 이상을 권장합니다.', 'Big thumbnail type passes AA Large at 3:1. Body copy should be 4.5:1 or more.') + '</span></div>' +
        '</div>' +
        '<div>' +
        '<div class="contrast-score" id="cscore"></div>' +
        '<div class="preview-block" id="cpreview" style="background:' + bg + ';color:' + fg + '">' +
        '<div class="pb-1">' + L('이 제목이 잘 보이나요?', 'Can you read this headline?') + '</div>' +
        '<div class="pb-2">' + L('썸네일 미리보기 · 작은 글씨도 확인하세요', 'Thumbnail preview · check small text too') + '</div></div>' +
        '<div class="table-wrap mt"><table class="table"><thead><tr><th>' + L('기준', 'Level') + '</th><th>' + L('필요 대비', 'Required') + '</th><th>' + L('결과', 'Result') + '</th></tr></thead><tbody id="crows"></tbody></table></div>' +
        '</div></div>';

      const bgEl = root.querySelector('#cbg2'), fgEl = root.querySelector('#cfg2');
      const bgHex = root.querySelector('#cbgHex'), fgHex = root.querySelector('#cfgHex');
      CT.wireRanges(root);

      function normalize(v) {
        v = String(v).trim();
        if (!v.startsWith('#')) v = '#' + v;
        if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) return null;
        return v.toLowerCase();
      }
      function update(from) {
        if (from === 'bgHex') { const v = normalize(bgHex.value); if (v) bg = v; }
        if (from === 'fgHex') { const v = normalize(fgHex.value); if (v) fg = v; }
        if (from !== 'bg' && from !== 'bgHex') { const v = normalize(bgHex.value); if (v) bg = v; }
        if (from !== 'fg' && from !== 'fgHex') { const v = normalize(fgHex.value); if (v) fg = v; }
        bgEl.value = bg; bgHex.value = bg;
        fgEl.value = fg; fgHex.value = fg;
        const ratio = CT.contrast(bg, fg);
        const r = Math.round(ratio * 100) / 100;
        const pass = { aa: ratio >= 4.5, aaLarge: ratio >= 3, aaa: ratio >= 7, aaaLarge: ratio >= 4.5 };
        const grade = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA Large' : 'Fail';
        const color = r >= 4.5 ? 'var(--success)' : r >= 3 ? 'var(--warn)' : 'var(--danger)';
        root.querySelector('#cscore').innerHTML =
          '<div class="cs-num" style="color:' + color + '">' + r.toFixed(2) + '<small>:1</small></div>' +
          '<div class="cs-grade" style="background:' + color + '">' + grade + '</div>' +
          '<div class="cs-mini">' + L('명암비', 'Contrast ratio') + ' · ' + bg.toUpperCase() + ' / ' + fg.toUpperCase() + '</div>';
        const rows = [
          [L('본문 AA (4.5:1)', 'Body AA (4.5:1)'), '4.5', pass.aa],
          [L('큰 글씨 AA (3:1)', 'Large text AA (3:1)'), '3.0', pass.aaLarge],
          [L('본문 AAA (7:1)', 'Body AAA (7:1)'), '7.0', pass.aaa],
          [L('큰 글씨 AAA (4.5:1)', 'Large text AAA (4.5:1)'), '4.5', pass.aaaLarge]
        ];
        root.querySelector('#crows').innerHTML = rows.map(row =>
          '<tr><td>' + row[0] + '</td><td class="num">' + row[1] + ':1</td><td>' +
          '<span class="pill ' + (row[2] ? 'ok' : 'fail') + '">' + (row[2] ? 'PASS' : 'FAIL') + '</span></td></tr>').join('');
        const prev = root.querySelector('#cpreview');
        prev.style.background = bg; prev.style.color = fg;
        prev.querySelector('.pb-1').style.fontSize = fs + 'px';
        prev.querySelector('.pb-2').style.fontSize = Math.max(12, Math.round(fs * 0.36)) + 'px';
      }
      [['#cbg2', 'bg'], ['#cfg2', 'fg']].forEach(([sel, kind]) => {
        root.querySelector(sel).addEventListener('input', e => {
          if (kind === 'bg') { bg = e.target.value; bgHex.value = bg; } else { fg = e.target.value; fgHex.value = fg; }
          update(kind);
        });
      });
      bgHex.addEventListener('input', () => update('bgHex'));
      fgHex.addEventListener('input', () => update('fgHex'));
      root.querySelector('#csize').addEventListener('input', e => { fs = +e.target.value; update('size'); });
      root.querySelector('#cswap').addEventListener('click', () => {
        const t = bg; bg = fg; fg = t; bgHex.value = bg; fgHex.value = fg; update('bg');
      });
      root.querySelector('#cfix').addEventListener('click', () => {
        // walk lightness until 4.5:1
        const { r, g, b } = CT.hexToRgb(fg);
        let best = fg;
        const lumBg = CT.relLum(bg);
        const towardsWhite = lumBg < 0.5;
        for (let i = 0; i <= 100; i++) {
          const t = i / 100;
          const nr = towardsWhite ? r + (255 - r) * t : r * (1 - t);
          const ng = towardsWhite ? g + (255 - g) * t : g * (1 - t);
          const nb = towardsWhite ? b + (255 - b) * t : b * (1 - t);
          const hex = CT.rgbToHex(nr, ng, nb);
          if (CT.contrast(bg, hex) >= 4.5) { best = hex; break; }
        }
        fg = best; fgHex.value = best; update('fg');
        CT.toast(L('대비 4.5:1을 넘도록 맞췄어요', 'Adjusted to pass 4.5:1'));
      });
      update();
    }
  });
})();
