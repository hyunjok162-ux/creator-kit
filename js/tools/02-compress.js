/* 02 — Image compressor */
(function () {
  const L = CT.L;
  CT.register({
    id: 'compress', cat: 'image', icon: 'compress',
    title: { ko: '이미지 용량 압축기', en: 'Image Compressor' },
    desc: {
      ko: '품질을 직접 조절해 JPG · WebP · PNG로 가볍게. 전후 용량을 나란히 보고 몇 % 줄었는지 확인하세요.',
      en: 'Shrink JPG, WebP and PNG with a quality slider. See before/after size and exactly how much you saved.'
    },
    keywords: ['compress', '압축', '용량', 'optimize', 'webp', 'jpg', 'png', '줄이기'],
    mount(root) {
      let files = [], results = [];
      root.innerHTML =
        '<div class="split">' +
        '<div>' +
        '<div id="dropWrap" class="mb"></div>' +
        '<div id="picked" class="mini-list mb"></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="fmt">' + L('출력 형식', 'Output format') + '</label>' +
        '<select class="select" id="fmt"><option value="auto">' + L('원본 유지', 'Keep original') + '</option>' +
        '<option value="jpeg">JPG</option><option value="webp">WebP</option><option value="png">PNG</option></select></div>' +
        '<div class="field"><label for="maxW">' + L('최대 가로 크기', 'Max width') + '</label>' +
        '<select class="select" id="maxW"><option value="0">' + L('원본 그대로', 'Original') + '</option>' +
        '<option value="2048">2048px</option><option value="1440">1440px</option><option value="1080">1080px</option></select></div>' +
        '</div>' +
        '<div class="field" id="qField">' + CT.range({ id: 'cquality', label: L('품질', 'Quality'), min: 30, max: 95, step: 1, value: 75 }) + '</div>' +
        '<div class="notice info">' + CT.icon('info', 15) + '<span>' + L('JPG는 투명 배경이 흰색으로 바뀌어요. 투명이 필요하면 PNG나 WebP를 고르세요.', 'JPG flattens transparency to white. Choose PNG or WebP to keep it.') + '</span></div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="run" disabled>' + CT.icon('compress', 15) + ' ' + L('압축하기', 'Compress') + '</button>' +
        '<button class="btn soft" id="zip" disabled>' + CT.icon('download', 15) + ' ' + L('ZIP 다운로드', 'Download ZIP') + '</button>' +
        '<button class="btn ghost" id="clear">' + L('초기화', 'Reset') + '</button></div>' +
        '<div class="summary-bar" id="sum" hidden></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('결과', 'Results') + '</div>' +
        '<div class="results" id="results"></div></div></div>';

      const drop = CT.fileZone({
        multiple: true, accept: 'image/*', title: L('이미지 여러 장 끌어다 놓기', 'Drop images here'),
        onFiles: fs => { files = files.concat(fs.filter(f => f.type.startsWith('image/'))); renderPicked(); }
      });
      root.querySelector('#dropWrap').appendChild(drop);
      CT.wireRanges(root);
      const fmt = root.querySelector('#fmt');
      const qField = root.querySelector('#qField');
      fmt.addEventListener('change', () => { qField.hidden = fmt.value === 'png'; });

      function renderPicked() {
        root.querySelector('#picked').innerHTML = files.map((f, i) =>
          '<div class="mini-row"><span class="idx">' + (i + 1) + '</span><span class="nm">' + CT.esc(f.name) + '</span>' +
          '<span class="dim">' + CT.bytes(f.size) + '</span><button class="btn xs ghost" data-del="' + i + '">' + CT.icon('x', 12) + '</button></div>').join('');
        root.querySelector('#picked').onclick = e => {
          const b = e.target.closest('[data-del]'); if (!b) return;
          files.splice(+b.dataset.del, 1); renderPicked();
        };
        root.querySelector('#run').disabled = !files.length;
      }
      renderPicked();

      function pickType(file, want) {
        if (want !== 'auto') return want;
        const t = (file.type || '').toLowerCase();
        if (t.includes('png')) return 'png';
        if (t.includes('webp')) return 'webp';
        return 'jpeg';
      }

      root.querySelector('#run').addEventListener('click', async () => {
        const btn = root.querySelector('#run'); btn.disabled = true;
        const old = btn.innerHTML; btn.innerHTML = CT.t('processing');
        const want = fmt.value;
        const q = +root.querySelector('#cquality').value / 100;
        const maxW = +root.querySelector('#maxW').value;
        const out = [];
        try {
          for (const f of files) {
            const img = await CT.loadImage(f);
            let w = img.width, h = img.height;
            if (maxW && w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
            const c = CT.newCanvas(w, h);
            const ctx = c.getContext('2d');
            ctx.imageSmoothingQuality = 'high';
            if (pickType(f, want) === 'jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
            ctx.drawImage(img, 0, 0, w, h);
            const type = pickType(f, want);
            const blob = await CT.canvasBlob(c, 'image/' + (type === 'jpg' ? 'jpeg' : type), type === 'png' ? undefined : q);
            const ext = type === 'jpeg' ? 'jpg' : type;
            out.push({
              name: CT.baseName(f.name) + '_min.' + ext,
              blob: blob, url: URL.createObjectURL(blob),
              note: w + '×' + h + ' · ' + CT.bytes(f.size) + ' → ' + CT.bytes(blob.size),
              delta: CT.formatBytesPair(f.size, blob.size), orig: f.size
            });
            if (img._revoke) URL.revokeObjectURL(img._revoke);
          }
          results = out.concat(results);
          drawResults();
          CT.toast(L('압축 완료', 'Compression done'));
          files = []; renderPicked();
        } catch (e) {
          console.error(e); CT.toast(L('압축 실패: ', 'Compression failed: ') + e.message, 'err');
        } finally { btn.disabled = false; btn.innerHTML = old; }
      });

      function drawResults() {
        CT.fileList(root.querySelector('#results'), results, i => { URL.revokeObjectURL(results[i].url); results.splice(i, 1); drawResults(); });
        const sum = root.querySelector('#sum');
        sum.hidden = !results.length;
        if (results.length) {
          const o = results.reduce((a, b) => a + (b.orig || 0), 0);
          const n = results.reduce((a, b) => a + b.blob.size, 0);
          const d = CT.formatBytesPair(o, n);
          sum.innerHTML = '<b>' + results.length + '</b> ' + L('장', 'files') + '<span class="div"></span><span>' + CT.bytes(o) + ' → <b>' + CT.bytes(n) + '</b></span>' +
            '<span class="div"></span><span class="' + (d.better ? 'saved' : 'grew') + '">' + d.txt + '</span>';
        }
        root.querySelector('#zip').disabled = !results.length;
      }
      root.querySelector('#zip').addEventListener('click', async () => {
        if (!results.length) return;
        try {
          const blob = await CT.zip(results.map(r => ({ name: r.name, blob: r.blob })), 'compressed');
          CT.download(blob, 'creatorkit_compressed.zip');
        } catch (e) { CT.toast(CT.t('error'), 'err'); }
      });
      root.querySelector('#clear').addEventListener('click', () => {
        results.forEach(r => URL.revokeObjectURL(r.url)); results = []; files = []; renderPicked(); drawResults();
      });
      drawResults();
    }
  });
})();
