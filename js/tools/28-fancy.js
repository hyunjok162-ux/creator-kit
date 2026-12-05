/* 28 — Fancy unicode text */
(function () {
  const L = CT.L;
  CT.register({
    id: 'fancy', cat: 'text', icon: 'fancy',
    title: { ko: '특수문자 · 유니코드 글씨 변환기', en: 'Fancy Unicode Text Generator' },
    desc: {
      ko: '프로필·캡션에 쓸 굵은 글씨, 필기체, 동그라미 글자를 만들어 클릭 한 번으로 복사하세요.',
      en: 'Make bold, script, circled and other Unicode styles for your bio and captions — one click to copy.'
    },
    keywords: ['fancy', '특수문자', '유니코드', '굵은글씨', 'bold', '이탤릭', '폰트', '프로필'],
    mount(root) {
      function rng(text, up, lo, dg, specials) {
        specials = specials || {};
        return Array.from(text).map(ch => {
          if (specials[ch]) return specials[ch];
          const c = ch.codePointAt(0);
          if (c >= 65 && c <= 90) return String.fromCodePoint(up + (c - 65));
          if (c >= 97 && c <= 122) return String.fromCodePoint(lo + (c - 97));
          if (dg && c >= 48 && c <= 57) return String.fromCodePoint(dg + (c - 48));
          return ch;
        }).join('');
      }
      const SMALL = { a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ' };
      const FLIP = { a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z', A: '∀', B: 'ꓭ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: '⅁', H: 'H', I: 'I', J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z', '?': '¿', '!': '¡', '.': '˙', ',': "'" };
      const STYLES = [
        { k: 'bold', n: L('굵게', 'Bold'), f: t => rng(t, 0x1D400, 0x1D41A, 0x1D7CE) },
        { k: 'italic', n: L('기울임', 'Italic'), f: t => rng(t, 0x1D434, 0x1D44E, 0, { h: 'ℎ' }) },
        { k: 'bi', n: L('굵은 기울임', 'Bold italic'), f: t => rng(t, 0x1D468, 0x1D482, 0) },
        { k: 'script', n: L('필기체', 'Script'), f: t => rng(t, 0x1D49C, 0x1D4B6, 0, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' }) },
        { k: 'fraktur', n: L('고딕', 'Fraktur'), f: t => rng(t, 0x1D504, 0x1D51E, 0, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' }) },
        { k: 'double', n: L('이중선', 'Double-struck'), f: t => rng(t, 0x1D538, 0x1D552, 0x1D7D8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }) },
        { k: 'mono', n: L('고정폭', 'Monospace'), f: t => rng(t, 0x1D670, 0x1D68A, 0x1D7F6) },
        { k: 'sans', n: L('산세리프 굵게', 'Sans bold'), f: t => rng(t, 0x1D5D4, 0x1D5EE, 0x1D7EC) },
        { k: 'circle', n: L('동그라미', 'Circled'), f: t => Array.from(t).map(ch => {
          const c = ch.codePointAt(0);
          if (c >= 65 && c <= 90) return String.fromCodePoint(0x24B6 + c - 65);
          if (c >= 97 && c <= 122) return String.fromCodePoint(0x24D0 + c - 97);
          if (c >= 49 && c <= 57) return String.fromCodePoint(0x2460 + c - 49);
          if (c === 48) return '⓪';
          return ch;
        }).join('') },
        { k: 'square', n: L('네모', 'Squared'), f: t => Array.from(t).map(ch => {
          const c = ch.codePointAt(0);
          if (c >= 65 && c <= 90) return String.fromCodePoint(0x1F130 + c - 65);
          if (c >= 97 && c <= 122) return String.fromCodePoint(0x1F130 + c - 97);
          return ch;
        }).join('') },
        { k: 'small', n: L('작은 대문자', 'Small caps'), f: t => Array.from(t).map(ch => SMALL[ch] || (ch >= 'A' && ch <= 'Z' ? SMALL[ch.toLowerCase()] || ch : ch)).join('') },
        { k: 'full', n: L('전각', 'Fullwidth'), f: t => Array.from(t).map(ch => {
          const c = ch.codePointAt(0);
          if (c >= 33 && c <= 126) return String.fromCodePoint(0xFF01 + c - 33);
          if (ch === ' ') return '　';
          return ch;
        }).join('') },
        { k: 'flip', n: L('거꾸로', 'Upside down'), f: t => Array.from(t).map(ch => FLIP[ch] || ch).reverse().join('') }
      ];

      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="ftext">' + L('원본 텍스트', 'Your text') + '</label>' +
        '<input class="input" id="ftext" value="Creator life" maxlength="60"></div>' +
        '<div class="notice info">' + CT.icon('info', 15) + '<span>' + L('영문·숫자만 다른 글꼴로 바뀌어요. 한글은 그대로 유지됩니다. 일부 앱은 유니코드 글씨를 검색에서 못 찾을 수 있어요.', 'Only Latin letters and digits transform — Korean stays as-is. Some apps cannot search Unicode-styled text.') + '</span></div>' +
        '<div class="muted small">' + L('스타일을 누르면 바로 복사돼요.', 'Tap a style to copy it instantly.') + '</div>' +
        '</div>' +
        '<div><div class="fancy-list" id="flist"></div></div></div>';

      function render() {
        const t = root.querySelector('#ftext').value || 'Creator life';
        root.querySelector('#flist').innerHTML = STYLES.map(s =>
          '<button class="fancy-item" data-copy="' + s.k + '"><span class="fi-name">' + s.n + '</span><span class="fi-text">' + CT.esc(s.f(t)) + '</span><span class="fi-copy">' + CT.icon('copy', 13) + '</span></button>').join('');
        root.querySelector('#flist').onclick = e => {
          const b = e.target.closest('[data-copy]'); if (!b) return;
          const s = STYLES.find(x => x.k === b.dataset.copy);
          CT.copy(s.f(root.querySelector('#ftext').value || 'Creator life'));
        };
      }
      root.querySelector('#ftext').addEventListener('input', render);
      render();
    }
  });
})();
