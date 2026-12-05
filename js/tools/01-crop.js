/* 01 — Batch crop & resize */
(function () {
  const L = CT.L;
  CT.register({
    id: 'crop', cat: 'image', icon: 'crop', source: 'image',
    title: { ko: '이미지 비율 일괄 크롭·리사이즈', en: 'Batch Crop & Resize' },
    desc: {
      ko: '여러 장을 9:16 · 4:5 · 1:1 · 16:9로 한 번에. 릴스 커버·피드·썸네일 규격을 3초 만에 맞춥니다.',
      en: 'Turn a folder of photos into 9:16, 4:5, 1:1 or 16:9 in one pass — Reels covers, feed posts and thumbnails ready.'
    },
    keywords: ['crop', 'resize', '자르기', '비율', '크롭', '9:16', '4:5', 'reels', 'thumbnail', '썸네일', '사이즈'],
    mount(root) {
      let files = [], results = [];
      const ratios = [['9:16', '9:16'], ['4:5', '4:5'], ['1:1', '1:1'], ['16:9', '16:9']];
      root.innerHTML =
        '<div class="split">' +
        '<div>' +
        '<div id="dropWrap" class="mb"></div>' +
        '<div id="picked" class="mini-list mb"></div>' +
        '<div class="field"><span class="field-label">' + L('비율', 'Aspect ratio') + '</span>' +
        CT.seg('ratio', ratios.map(r => ({ v: r[0], l: r[1] })), '9:16') + '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="mode">' + L('맞춤 방식', 'Fit mode') + '</label>' +
        '<select class="select" id="mode"><option value="cover">' + L('꽉 채우기 (가운데 크롭)', 'Cover (center crop)') + '</option>' +
        '<option value="contain">' + L('잘리지 않게 (여백 채움)', 'Contain (pad)') + '</option></select></div>' +
        '<div class="field"><label for="longSide">' + L('출력 화질', 'Output size') + '</label>' +
        '<select class="select" id="longSide"><option value="1080">' + L('긴 변 1080px', 'Long side 1080px') + '</option>' +
        '<option value="1440">' + L('긴 변 1440px', 'Long side 1440px') + '</option>' +
        '<option value="2160">' + L('긴 변 2160px', 'Long side 2160px') + '</option></select></div>' +
        '</div>' +
        '<div class="field" id="bgField" hidden><label for="bgColor">' + L('배경색 (여백)', 'Background (padding)') + '</label>' +
        '<input type="color" id="bgColor" value="#ffffff"></div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="run" disabled>' + CT.icon('wand', 15) + ' ' + L('변환하기', 'Convert') + '</button>' +
        '<button class="btn soft" id="zip" disabled>' + CT.icon('download', 15) + ' ' + L('ZIP 다운로드', 'Download ZIP') + '</button>' +
        '<button class="btn ghost" id="clear">' + L('초기화', 'Reset') + '</button>' +
        '</div>' +
        '<div class="summary-bar" id="sum" hidden></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('결과', 'Results') + '</div>' +
        '<div class="results" id="results"></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('카드를 누르면 바로 저장돼요. 여러 장은 ZIP으로 한 번에 받으세요.', 'Tap a card to save it. Grab everything at once with ZIP.') + '</span></div>' +
        '</div></div>';

      const drop = CT.fileZone({
        multiple: true, accept: 'image/*', title: L('이미지 여러 장 끌어다 놓기', 'Drop your images here'),
        onFiles: (fs) => { files = files.concat(fs.filter(f => f.type.startsWith('image/'))); renderPicked(); }
      });
      root.querySelector('#dropWrap').appendChild(drop);

      const seg = root.querySelector('[data-seg="ratio"]');
      seg.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        CT.$$('button', seg).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      });
      const mode = root.querySelector('#mode');
      mode.addEventListener('change', () => { root.querySelector('#bgField').hidden = mode.value !== 'contain'; });
      CT.wireRanges(root);

      function renderPicked() {
        const el = root.querySelector('#picked');
        el.innerHTML = files.map((f, i) =>
          '<div class="mini-row"><span class="idx">' + (i + 1) + '</span><span class="nm">' + CT.esc(f.name) + '</span>' +
          '<span class="dim">' + CT.bytes(f.size) + '</span><button class="btn xs ghost" data-del="' + i + '">' + CT.icon('x', 12) + '</button></div>').join('');
        el.onclick = e => {
          const b = e.target.closest('[data-del]'); if (!b) return;
          files.splice(+b.dataset.del, 1); renderPicked();
        };
        root.querySelector('#run').disabled = !files.length;
      }
      renderPicked();

      function ratioNum(r) { const p = r.split(':'); return { w: +p[0], h: +p[1] }; }

      root.querySelector('#run').addEventListener('click', async () => {
        const btn = root.querySelector('#run');
        btn.disabled = true; const old = btn.innerHTML;
        btn.innerHTML = CT.t('processing');
        const ratio = CT.segValue(root, 'ratio') || '9:16';
        const r = ratioNum(ratio);
        const long = +root.querySelector('#longSide').value;
        const m = mode.value;
        const bg = root.querySelector('#bgColor').value;
        const tw = r.w >= r.h ? long : Math.round(long * r.w / r.h);
        const th = r.h >= r.w ? long : Math.round(long * r.h / r.w);
        const out = [];
        try {
          for (const f of files) {
            const img = await CT.loadImage(f);
            const c = CT.newCanvas(tw, th);
            const ctx = c.getContext('2d');
            ctx.fillStyle = bg; ctx.fillRect(0, 0, tw, th);
            ctx.imageSmoothingQuality = 'high';
            if (m === 'cover') CT.drawCover(ctx, img, 0, 0, tw, th);
            else CT.drawContain(ctx, img, 0, 0, tw, th);
            const blob = await CT.canvasBlob(c, 'image/jpeg', 0.92);
            out.push({
              name: CT.baseName(f.name) + '_' + ratio.replace(':', 'x') + '.jpg',
              blob: blob, url: URL.createObjectURL(blob),
              note: tw + '×' + th
            });
            if (img._revoke) URL.revokeObjectURL(img._revoke);
          }
          results = results.concat(out);
          drawResults();
          CT.toast(L(files.length + '장 변환 완료', files.length + ' image(s) converted'));
          files = []; renderPicked();
        } catch (err) {
          console.error(err); CT.toast(L('변환에 실패했어요: ', 'Conversion failed: ') + err.message, 'err');
        } finally {
          btn.disabled = false; btn.innerHTML = old;
        }
      });

      function drawResults() {
        CT.fileList(root.querySelector('#results'), results, i => { URL.revokeObjectURL(results[i].url); results.splice(i, 1); drawResults(); });
        const sum = root.querySelector('#sum');
        sum.hidden = !results.length;
        if (results.length) {
          const total = results.reduce((a, b) => a + b.blob.size, 0);
          sum.innerHTML = '<b>' + results.length + '</b> ' + L('장', 'files') + '<span class="div"></span><span>' + L('총 ', 'total ') + CT.bytes(total) + '</span><span class="div"></span><span>' + twText() + '</span>';
        }
        root.querySelector('#zip').disabled = !results.length;
      }
      function twText() {
        const ratio = CT.segValue(root, 'ratio') || '9:16';
        return L(ratio + ' 비율', ratio + ' ratio');
      }

      root.querySelector('#zip').addEventListener('click', async () => {
        if (!results.length) return;
        try {
          const blob = await CT.zip(results.map(r => ({ name: r.name, blob: r.blob })), 'crop');
          CT.download(blob, 'creatorkit_crop_' + results[0].name.replace(/.*_(\d+x\d+)\.jpg/, '$1') + '.zip');
        } catch (e) { CT.toast(CT.t('error'), 'err'); }
      });
      root.querySelector('#clear').addEventListener('click', () => {
        results.forEach(r => URL.revokeObjectURL(r.url));
        results = []; files = []; renderPicked(); drawResults();
      });
      drawResults();
    }
  });
})();
