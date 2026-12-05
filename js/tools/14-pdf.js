/* 14 — PDF merge & page extract (in-browser, pdf-lib) */
(function () {
  const L = CT.L;
  CT.register({
    id: 'pdf', cat: 'etc', icon: 'pdf',
    title: { ko: 'PDF 합치기 · 페이지 추출기', en: 'PDF Merge & Page Extractor' },
    desc: {
      ko: '여러 PDF를 순서대로 합치고, 필요한 페이지만 뽑아 새 파일로. 업로드 없는 브라우저 내 처리.',
      en: 'Combine PDFs in your order, or pull just the pages you need into a new file. No upload.'
    },
    keywords: ['pdf', '합치기', 'merge', '추출', 'extract', '페이지', '문서'],
    footnote: { ko: 'PDF는 기기 안에서만 처리되며 어디에도 저장되지 않습니다.', en: 'PDFs are processed on your device and never stored anywhere.' },
    mount(root) {
      let docs = [], mode = 'merge';
      root.innerHTML =
        '<div class="tabs" id="ptabs"><button data-mode="merge" aria-pressed="true">' + L('PDF 합치기', 'Merge PDFs') + '</button>' +
        '<button data-mode="extract" aria-pressed="false">' + L('페이지 추출', 'Extract pages') + '</button></div>' +
        '<div id="mergePane">' +
        '<div id="mdrop" class="mb"></div>' +
        '<div class="mini-list" id="mdocs"></div>' +
        '<div class="btn-row mt"><button class="btn primary" id="mrun" disabled>' + CT.icon('layers', 15) + ' ' + L('합치기', 'Merge') + '</button>' +
        '<button class="btn ghost" id="mclear">' + L('초기화', 'Reset') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('목록의 위에서 아래 순서로 합쳐져요. ↑ ↓ 버튼으로 순서를 바꾸세요.', 'Pages are merged top to bottom. Use ↑ ↓ to reorder.') + '</span></div>' +
        '</div>' +
        '<div id="extractPane" hidden>' +
        '<div id="edrop" class="mb"></div>' +
        '<div id="einfo" class="muted small mb"></div>' +
        '<div class="field"><label for="erange">' + L('뽑을 페이지', 'Pages to extract') + '</label>' +
        '<input class="input mono" id="erange" placeholder="' + L('예: 1-3, 5, 8-10', 'e.g. 1-3, 5, 8-10') + '">' +
        '<span class="hint">' + L('1부터 시작하는 페이지 번호. 쉼표와 하이픈을 쓸 수 있어요.', 'Page numbers start at 1. Commas and hyphens work.') + '</span></div>' +
        '<div class="btn-row"><button class="btn primary" id="erun" disabled>' + CT.icon('download', 15) + ' ' + L('새 PDF로 저장', 'Save as new PDF') + '</button>' +
        '<button class="btn ghost" id="eclear">' + L('초기화', 'Reset') + '</button></div>' +
        '</div>';
      if (!window.PDFLib) {
        root.insertAdjacentHTML('afterbegin', '<div class="notice">PDF 엔진을 불러오지 못했어요. 페이지를 새로 고쳐 주세요. / PDF engine failed to load — reload the page.</div>');
      }

      root.querySelector('#ptabs').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        mode = b.dataset.mode;
        CT.$$('#ptabs button', root).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        root.querySelector('#mergePane').hidden = mode !== 'merge';
        root.querySelector('#extractPane').hidden = mode !== 'extract';
      });

      root.querySelector('#mdrop').appendChild(CT.fileZone({
        multiple: true, accept: 'application/pdf,.pdf', icon: 'pdf',
        title: L('PDF 여러 개 끌어다 놓기', 'Drop PDF files'), sub: '.pdf',
        onFiles: async fs => {
          for (const f of fs.filter(x => /pdf$/i.test(x.name) || x.type === 'application/pdf')) {
            try {
              const buf = await CT.readBuffer(f);
              const doc = await PDFLib.PDFDocument.load(buf, { updateMetadata: false });
              docs.push({ name: f.name, bytes: buf, count: doc.getPageCount() });
            } catch (e) {
              CT.toast(L('열 수 없는 PDF: ', 'Cannot open PDF: ') + f.name, 'err');
            }
          }
          renderDocs();
        }
      }));
      function renderDocs() {
        root.querySelector('#mdocs').innerHTML = docs.map((d, i) =>
          '<div class="mini-row"><span class="idx">' + (i + 1) + '</span><span class="nm">' + CT.esc(d.name) + '</span>' +
          '<span class="dim">' + d.count + 'p</span>' +
          '<button class="btn xs ghost" data-up="' + i + '" aria-label="up">↑</button>' +
          '<button class="btn xs ghost" data-dn="' + i + '" aria-label="down">↓</button>' +
          '<button class="btn xs ghost" data-rm="' + i + '" aria-label="remove">' + CT.icon('x', 11) + '</button></div>').join('')
          || '<div class="muted small" style="padding:12px 0">' + L('아직 PDF가 없어요', 'No PDFs yet') + '</div>';
        root.querySelector('#mdocs').onclick = e => {
          const up = e.target.closest('[data-up]'), dn = e.target.closest('[data-dn]'), rm = e.target.closest('[data-rm]');
          if (up) { const i = +up.dataset.up; if (i > 0) [docs[i - 1], docs[i]] = [docs[i], docs[i - 1]]; }
          else if (dn) { const i = +dn.dataset.dn; if (i < docs.length - 1) [docs[i + 1], docs[i]] = [docs[i], docs[i + 1]]; }
          else if (rm) docs.splice(+rm.dataset.rm, 1);
          else return;
          renderDocs();
        };
        root.querySelector('#mrun').disabled = docs.length < 1;
      }
      renderDocs();

      root.querySelector('#mrun').addEventListener('click', async () => {
        const btn = root.querySelector('#mrun'); btn.disabled = true; const old = btn.innerHTML; btn.innerHTML = CT.t('processing');
        try {
          const out = await PDFLib.PDFDocument.create();
          for (const d of docs) {
            const src = await PDFLib.PDFDocument.load(d.bytes, { updateMetadata: false });
            const pages = await out.copyPages(src, src.getPageIndices());
            pages.forEach(p => out.addPage(p));
          }
          const bytes = await out.save();
          CT.download(new Blob([bytes], { type: 'application/pdf' }), 'creatorkit_merged.pdf');
          CT.toast(L('PDF를 합쳤어요', 'PDFs merged'));
        } catch (e) {
          console.error(e);
          CT.toast(L('합치기 실패: ', 'Merge failed: ') + (e.message || ''), 'err');
        } finally { btn.disabled = false; btn.innerHTML = old; }
      });
      root.querySelector('#mclear').addEventListener('click', () => { docs = []; renderDocs(); });

      let edoc = null, ename = 'pages';
      root.querySelector('#edrop').appendChild(CT.fileZone({
        accept: 'application/pdf,.pdf', icon: 'pdf', title: L('PDF 한 개 끌어다 놓기', 'Drop one PDF'),
        onFiles: async fs => {
          const f = fs[0]; if (!f) return;
          try {
            const buf = await CT.readBuffer(f);
            const doc = await PDFLib.PDFDocument.load(buf, { updateMetadata: false });
            edoc = { bytes: buf, count: doc.getPageCount() };
            ename = CT.baseName(f.name);
            root.querySelector('#einfo').textContent = f.name + ' · ' + edoc.count + L('페이지', ' pages');
            root.querySelector('#erange').value = '1-' + Math.min(edoc.count, 3);
            root.querySelector('#erun').disabled = false;
          } catch (e) {
            CT.toast(L('PDF를 열 수 없어요. 암호가 걸렸는지 확인해 주세요.', 'Could not open the PDF — check whether it is password-protected.'), 'err');
          }
        }
      }));
      function parseRanges(str, max) {
        const set = new Set();
        str.split(',').forEach(part => {
          part = part.trim(); if (!part) return;
          const m = part.match(/^(\d+)\s*-\s*(\d+)$/);
          if (m) {
            const a = +m[1], b = +m[2];
            for (let i = Math.min(a, b); i <= Math.max(a, b); i++) if (i >= 1 && i <= max) set.add(i - 1);
          } else if (/^\d+$/.test(part)) {
            const i = +part; if (i >= 1 && i <= max) set.add(i - 1);
          }
        });
        return Array.from(set).sort((a, b) => a - b);
      }
      root.querySelector('#erun').addEventListener('click', async () => {
        if (!edoc) return;
        const idx = parseRanges(root.querySelector('#erange').value, edoc.count);
        if (!idx.length) { CT.toast(L('페이지 범위를 확인해 주세요', 'Check the page range'), 'err'); return; }
        const btn = root.querySelector('#erun'); btn.disabled = true; const old = btn.innerHTML; btn.innerHTML = CT.t('processing');
        try {
          const src = await PDFLib.PDFDocument.load(edoc.bytes, { updateMetadata: false });
          const out = await PDFLib.PDFDocument.create();
          const pages = await out.copyPages(src, idx);
          pages.forEach(p => out.addPage(p));
          const bytes = await out.save();
          CT.download(new Blob([bytes], { type: 'application/pdf' }), ename + '_pages.pdf');
          CT.toast(L(idx.length + '페이지를 뽑았어요', 'Extracted ' + idx.length + ' page(s)'));
        } catch (e) { console.error(e); CT.toast(L('추출 실패: ', 'Extract failed: ') + (e.message || ''), 'err'); }
        finally { btn.disabled = false; btn.innerHTML = old; }
      });
      root.querySelector('#eclear').addEventListener('click', () => {
        edoc = null; root.querySelector('#einfo').textContent = ''; root.querySelector('#erange').value = '';
        root.querySelector('#erun').disabled = true;
      });
    }
  });
})();
