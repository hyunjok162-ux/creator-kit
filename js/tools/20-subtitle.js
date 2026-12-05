/* 20 — Subtitle sync shift & text extraction */
(function () {
  const L = CT.L;
  CT.register({
    id: 'subtitle', cat: 'text', icon: 'subtitle',
    title: { ko: 'SRT·VTT 자막 싱크 조절기', en: 'SRT / VTT Subtitle Sync' },
    desc: {
      ko: '자막 전체를 ±초 단위로 밀고 당겨 싱크를 맞추세요. 순수 대본만 뽑아 복사할 수도 있어요.',
      en: 'Shift a whole subtitle file by fractions of a second, then export the shifted file or just the plain script.'
    },
    keywords: ['srt', 'vtt', '자막', 'subtitle', '싱크', 'sync', 'offset', '대본', '추출'],
    mount(root) {
      let cues = [], filename = 'subtitles';
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div id="sdrop" class="mb"></div>' +
        '<div class="field"><label for="sraw">' + L('또는 자막 내용 붙여넣기', 'Or paste subtitle text') + '</label>' +
        '<textarea class="textarea mono" id="sraw" rows="7" placeholder="1&#10;00:00:01,000 --> 00:00:03,500&#10;안녕하세요"></textarea></div>' +
        '<div class="btn-row"><button class="btn soft sm" id="sload">' + L('불러오기', 'Load') + '</button><button class="btn ghost sm" id="sclear">' + CT.t('clear') + '</button></div>' +
        '<hr class="sep">' +
        '<div class="field"><label>' + L('싱크 이동', 'Shift timing') + '</label>' +
        '<div class="offset-row">' +
        '<button class="btn soft" data-adj="-1">−1s</button><button class="btn soft" data-adj="-0.5">−0.5s</button>' +
        '<input class="input mono" id="soffset" type="number" step="0.1" value="0" style="max-width:110px;text-align:center">' +
        '<button class="btn soft" data-adj="0.5">+0.5s</button><button class="btn soft" data-adj="1">+1s</button></div>' +
        '<span class="hint">' + L('음성이 자막보다 늦으면 +, 빠르면 −로 옮기세요.', 'Subtitles late? Use +. Early? Use −.') + '</span></div>' +
        '<div class="field"><label for="sfmt">' + L('저장 형식', 'Save format') + '</label><select class="select" id="sfmt"><option value="srt">SRT</option><option value="vtt">VTT</option></select></div>' +
        '<div class="btn-row"><button class="btn primary" id="sdl" disabled>' + CT.icon('download', 15) + ' ' + L('자막 파일 저장', 'Save subtitles') + '</button>' +
        '<button class="btn soft" id="stxt" disabled>' + CT.icon('copy', 15) + ' ' + L('대본 복사', 'Copy script') + '</button></div>' +
        '<div class="muted small mt" id="sinfo"></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('자막 미리보기', 'Preview') + '</div>' +
        '<div id="stable" class="sub-table"><div class="muted small" style="padding:18px">' + L('자막을 불러오면 여기에 표시돼요.', 'Load subtitles to see them here.') + '</div></div></div></div>';

      root.querySelector('#sdrop').appendChild(CT.fileZone({
        compact: true, accept: '.srt,.vtt,text/plain', icon: 'subtitle',
        title: L('SRT · VTT 파일 올리기', 'Drop an SRT / VTT file'),
        onFiles: async fs => {
          const f = fs[0]; if (!f) return;
          const txt = await CT.readText(f);
          filename = CT.baseName(f.name);
          root.querySelector('#sraw').value = txt;
          load();
        }
      }));

      function toSec(h, m, s, ms) { return (+(h || 0)) * 3600 + (+m) * 60 + (+s) + (+ms) / 1000; }
      function parse(text) {
        text = text.replace(/\r/g, '').replace(/^\uFEFF/, '');
        if (/WEBVTT/i.test(text)) text = text.replace(/WEBVTT[^\n]*\n?/, '');
        const re = /(?:(\d{1,2}):)?(\d{1,2}):(\d{2})[.,](\d{3})\s*-->\s*(?:(\d{1,2}):)?(\d{1,2}):(\d{2})[.,](\d{3})/g;
        const out = []; let m, prev = null;
        while ((m = re.exec(text))) {
          if (prev) {
            let body = text.slice(prev.end, m.index);
            body = body.replace(/\n\s*\d+\s*$/, '').replace(/<[^>]+>/g, '').trim();
            out.push({ start: prev.start, end: prev.endT, text: body });
          }
          prev = { start: toSec(m[1], m[2], m[3], m[4]), endT: toSec(m[5], m[6], m[7], m[8]), end: re.lastIndex };
        }
        if (prev) {
          let body = text.slice(prev.end).replace(/<[^>]+>/g, '').trim();
          out.push({ start: prev.start, end: prev.endT, text: body });
        }
        return out;
      }
      function pad(n, l) { return String(n).padStart(l || 2, '0'); }
      function fmt(sec, comma) {
        sec = Math.max(0, sec);
        const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.floor(sec % 60);
        const ms = Math.round((sec - Math.floor(sec)) * 1000) % 1000;
        return pad(h) + ':' + pad(m) + ':' + pad(s) + (comma ? ',' : '.') + pad(ms, 3);
      }
      function offset() { return parseFloat(root.querySelector('#soffset').value) || 0; }

      function load() {
        cues = parse(root.querySelector('#sraw').value);
        filename = filename || 'subtitles';
        renderTable();
      }
      function renderTable() {
        const off = offset();
        const el = root.querySelector('#stable');
        if (!cues.length) {
          el.innerHTML = '<div class="muted small" style="padding:18px">' + L('자막을 불러오면 여기에 표시돼요.', 'Load subtitles to see them here.') + '</div>';
          root.querySelector('#sdl').disabled = true;
          root.querySelector('#stxt').disabled = true;
          root.querySelector('#sinfo').textContent = '';
          return;
        }
        el.innerHTML = '<div class="sub-row sub-head"><span>' + L('시작', 'Start') + '</span><span>' + L('끝', 'End') + '</span><span>' + L('텍스트', 'Text') + '</span></div>' +
          cues.map(c => {
            const s = c.start + off, e = c.end + off;
            const bad = s < 0;
            return '<div class="sub-row' + (bad ? ' neg' : '') + '"><span class="t">' + fmt(s, true) + '</span><span class="t">' + fmt(e, true) + '</span><span class="x">' + CT.esc(c.text || '—') + '</span></div>';
          }).join('');
        const dur = cues[cues.length - 1].end + off;
        root.querySelector('#sdl').disabled = false;
        root.querySelector('#stxt').disabled = false;
        root.querySelector('#sinfo').innerHTML = '<b>' + cues.length + '</b> ' + L('개 자막', 'cues') + ' · ' + L('마지막 ', 'ends at ') + fmt(dur, true) + (off ? ' · ' + L('이동 ', 'offset ') + (off > 0 ? '+' : '') + off + 's' : '');
      }
      root.querySelector('#sload').addEventListener('click', load);
      root.querySelector('#sraw').addEventListener('input', CT.debounce(load, 350));
      root.querySelector('#sclear').addEventListener('click', () => {
        cues = []; root.querySelector('#sraw').value = ''; root.querySelector('#soffset').value = 0; renderTable();
      });
      root.querySelectorAll('[data-adj]').forEach(b => b.addEventListener('click', () => {
        const v = parseFloat(root.querySelector('#soffset').value) || 0;
        root.querySelector('#soffset').value = Math.round((v + parseFloat(b.dataset.adj)) * 10) / 10;
        renderTable();
      }));
      root.querySelector('#soffset').addEventListener('input', renderTable);

      function build(format) {
        const off = offset();
        if (format === 'vtt') {
          return 'WEBVTT\n\n' + cues.map(c => fmt(c.start + off) + ' --> ' + fmt(c.end + off) + '\n' + (c.text || '')).join('\n\n');
        }
        return cues.map((c, i) => (i + 1) + '\n' + fmt(c.start + off, true) + ' --> ' + fmt(c.end + off, true) + '\n' + (c.text || '')).join('\n\n') + '\n';
      }
      root.querySelector('#sdl').addEventListener('click', () => {
        if (!cues.length) return;
        const fmtv = root.querySelector('#sfmt').value;
        const text = build(fmtv);
        CT.download(new Blob([text], { type: 'text/plain;charset=utf-8' }), filename + '_synced.' + fmtv);
        CT.toast(L('자막 파일을 저장했어요', 'Subtitle file saved'));
      });
      root.querySelector('#stxt').addEventListener('click', () => {
        const lines = cues.map(c => c.text.replace(/\n+/g, ' ').trim()).filter(Boolean)
          .filter((l, i, a) => i === 0 || a[i - 1] !== l);
        CT.copy(lines.join('\n'));
      });
    }
  });
})();
