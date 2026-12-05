/* 10 — Batch watermark */
(function () {
  const L = CT.L;
  const POS = [
    ['tl', '↖'], ['tc', '↑'], ['tr', '↗'],
    ['ml', '←'], ['mc', '•'], ['mr', '→'],
    ['bl', '↙'], ['bc', '↓'], ['br', '↘']
  ];
  CT.register({
    id: 'watermark', cat: 'image', icon: 'watermark',
    title: { ko: '이미지 일괄 워터마크', en: 'Batch Watermark' },
    desc: {
      ko: '내 핸들이나 로고를 사진 여러 장에 한 번에. 위치·투명도·크기를 맞춘 뒤 ZIP으로 받으세요.',
      en: 'Stamp your handle or logo on a whole folder at once. Set position, opacity and size, then grab the ZIP.'
    },
    keywords: ['watermark', '워터마크', '로고', 'logo', '핸들', 'handle', '일괄', 'batch'],
    mount(root) {
      let files = [], logo = null, results = [], pos = 'br';
      root.innerHTML =
        '<div class="split aside">' +
        '<div><div id="dropWrap" class="mb"></div>' +
        '<div id="picked" class="mini-list mb"></div>' +
        '<div class="field"><label for="wtext">' + L('워터마크 문구', 'Watermark text') + '</label>' +
        '<input class="input" id="wtext" value="@your_handle" placeholder="@your_handle"></div>' +
        '<div class="field"><label>' + L('로고 이미지 (선택)', 'Logo image (optional)') + '</label><div id="logoWrap"></div><div id="logoName" class="muted small mt"></div></div>' +
        '<div class="field"><span class="field-label">' + L('위치', 'Position') + '</span>' +
        '<div class="pos-grid" id="posGrid">' + POS.map(p => '<button type="button" data-pos="' + p[0] + '" aria-pressed="' + (p[0] === pos) + '">' + p[1] + '</button>').join('') + '</div></div>' +
        '<div class="field">' + CT.range({ id: 'wsize', label: L('크기', 'Size'), min: 3, max: 20, step: 1, value: 6, attr: 'data-suffix="%"' }) + '</div>' +
        '<div class="field">' + CT.range({ id: 'wop', label: L('투명도', 'Opacity'), min: 10, max: 100, step: 1, value: 75, attr: 'data-suffix="%"' }) + '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="wcolor">' + L('글자색', 'Text color') + '</label><input type="color" id="wcolor" value="#ffffff"></div>' +
        '<div class="field"><label for="wfmt">' + L('형식', 'Format') + '</label><select class="select" id="wfmt"><option value="jpeg">JPG</option><option value="png">PNG</option></select></div>' +
        '</div>' +
        '<div class="btn-row mt"><button class="btn primary" id="wrun" disabled>' + CT.icon('watermark', 15) + ' ' + L('일괄 적용', 'Apply to all') + '</button>' +
        '<button class="btn soft" id="wzip" disabled>' + CT.icon('download', 15) + ' ZIP</button>' +
        '<button class="btn ghost" id="wclear">' + L('초기화', 'Reset') + '</button></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('미리보기 · 결과', 'Preview · results') + '</div>' +
        '<div class="canvas-wrap dark" id="wprev"><span class="muted small">' + L('사진을 넣으면 미리보기가 나와요', 'Add photos to preview') + '</span></div>' +
        '<div class="results mt" id="wres"></div></div></div>';

      root.querySelector('#dropWrap').appendChild(CT.fileZone({
        multiple: true, accept: 'image/*', title: L('사진 여러 장 끌어다 놓기', 'Drop photos'),
        onFiles: fs => { files = files.concat(fs.filter(f => f.type.startsWith('image/'))); picked(); }
      }));
      root.querySelector('#logoWrap').appendChild(CT.fileZone({
        compact: true, accept: 'image/*', icon: 'image', title: L('로고 PNG 올리기', 'Upload logo PNG'),
        onFiles: fs => {
          const f = fs.find(x => x.type.startsWith('image/')); if (!f) return;
          logo = CT.loadImage(f);
          logo.then(im => { logo = im; root.querySelector('#logoName').textContent = f.name; });
        }
      }));
      CT.wireRanges(root);
      root.querySelector('#posGrid').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        pos = b.dataset.pos;
        CT.$$('button', root.querySelector('#posGrid')).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        preview();
      });
      root.querySelectorAll('#wtext,#wsize,#wop,#wcolor,#wfmt').forEach(el => el.addEventListener('input', preview));
      root.querySelector('#logoWrap').addEventListener('change', preview);

      function picked() {
        root.querySelector('#picked').innerHTML = files.map((f, i) =>
          '<div class="mini-row"><span class="idx">' + (i + 1) + '</span><span class="nm">' + CT.esc(f.name) + '</span>' +
          '<span class="dim">' + CT.bytes(f.size) + '</span><button class="btn xs ghost" data-del="' + i + '">' + CT.icon('x', 12) + '</button></div>').join('');
        root.querySelector('#picked').onclick = e => {
          const b = e.target.closest('[data-del]'); if (!b) return;
          files.splice(+b.dataset.del, 1); picked();
        };
        root.querySelector('#wrun').disabled = !files.length;
        preview();
      }
      picked();

      function drawMark(ctx, W, H, img) {
        const size = +root.querySelector('#wsize').value;
        const op = +root.querySelector('#wop').value / 100;
        const color = root.querySelector('#wcolor').value;
        const margin = W * 0.035;
        const text = root.querySelector('#wtext').value;
        ctx.save(); ctx.globalAlpha = op;
        let bw = 0, bh = 0;
        if (logo && logo.width) {
          bw = W * size / 100; bh = bw * logo.height / logo.width;
        } else {
          const fs = W * size / 100;
          ctx.font = '800 ' + fs + 'px system-ui, sans-serif';
          ctx.fillStyle = color;
          bw = ctx.measureText(text).width; bh = fs;
        }
        let x, y;
        const L0 = margin, R0 = W - margin, T0 = margin, B0 = H - margin;
        if (pos[0] === 't') y = T0; else if (pos[0] === 'm') y = (H - bh) / 2; else y = B0 - bh;
        if (pos[1] === 'l') x = L0; else if (pos[1] === 'c') x = (W - bw) / 2; else x = R0 - bw;
        ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = Math.max(2, W * 0.004);
        if (logo && logo.width) ctx.drawImage(logo, x, y, bw, bh);
        else {
          ctx.textBaseline = 'top';
          ctx.fillText(text, x, y);
        }
        ctx.restore();
      }

      async function preview() {
        if (!files.length) {
          root.querySelector('#wprev').innerHTML = '<span class="muted small">' + L('사진을 넣으면 미리보기가 나와요', 'Add photos to preview') + '</span>';
          return;
        }
        const img = await CT.loadImage(files[0]);
        const W = Math.min(900, img.width), H = Math.round(img.height * W / img.width);
        const c = CT.newCanvas(W, H), ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, W, H);
        drawMark(ctx, W, H, img);
        const prev = root.querySelector('#wprev');
        prev.innerHTML = ''; c.style.maxHeight = '420px'; prev.appendChild(c);
        if (img._revoke) URL.revokeObjectURL(img._revoke);
      }
      root.querySelector('#logoWrap').addEventListener('click', () => setTimeout(preview, 400));

      root.querySelector('#wrun').addEventListener('click', async () => {
        const btn = root.querySelector('#wrun'); btn.disabled = true; const old = btn.innerHTML; btn.innerHTML = CT.t('processing');
        const fmt = root.querySelector('#wfmt').value;
        const out = [];
        try {
          for (const f of files) {
            const img = await CT.loadImage(f);
            const c = CT.newCanvas(img.width, img.height), ctx = c.getContext('2d');
            if (fmt === 'jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
            ctx.drawImage(img, 0, 0);
            drawMark(ctx, c.width, c.height, img);
            const blob = await CT.canvasBlob(c, 'image/' + fmt, fmt === 'jpeg' ? 0.93 : undefined);
            out.push({ name: CT.baseName(f.name) + '_wm.' + (fmt === 'jpeg' ? 'jpg' : 'png'), blob: blob, url: URL.createObjectURL(blob) });
            if (img._revoke) URL.revokeObjectURL(img._revoke);
          }
          results = out.concat(results);
          renderRes();
          root.querySelector('#wzip').disabled = !results.length;
          CT.toast(L(files.length + '장에 워터마크를 넣었어요', 'Watermarked ' + files.length + ' photo(s)'));
          files = []; picked();
        } catch (e) { console.error(e); CT.toast(CT.t('error'), 'err'); }
        finally { btn.disabled = false; btn.innerHTML = old; }
      });
      function renderRes() {
        CT.fileList(root.querySelector('#wres'), results, i => { URL.revokeObjectURL(results[i].url); results.splice(i, 1); renderRes(); });
      }
      root.querySelector('#wzip').addEventListener('click', async () => {
        const blob = await CT.zip(results.map(r => ({ name: r.name, blob: r.blob })));
        CT.download(blob, 'creatorkit_watermarked.zip');
      });
      root.querySelector('#wclear').addEventListener('click', () => {
        results.forEach(r => URL.revokeObjectURL(r.url)); results = []; files = []; logo = null; picked();
        renderRes();
        root.querySelector('#wzip').disabled = true;
      });
    }
  });
})();
