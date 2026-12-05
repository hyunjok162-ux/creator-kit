/* 03 — Landscape to vertical with blurred background */
(function () {
  const L = CT.L;
  CT.register({
    id: 'blurbg', cat: 'image', icon: 'blur',
    title: { ko: '16:9 가로 사진 → 9:16 블러 배경', en: 'Landscape to Vertical (Blur BG)' },
    desc: {
      ko: '가로 사진 한 장으로 세로가 꽉 찬 릴스·쇼츠 커버를. 원본은 잘리지 않고, 배경은 자동으로 블러 처리됩니다.',
      en: 'Make a full-bleed 9:16 Reels or Shorts cover from a landscape photo — original untouched, background auto-blurred.'
    },
    keywords: ['blur', '블러', '배경', '9:16', 'reels', 'shorts', '릴스', '쇼츠', '세로', 'vertical', 'background'],
    mount(root) {
      let img = null, name = 'cover';
      root.innerHTML =
        '<div class="split aside">' +
        '<div><div id="dropWrap" class="mb"></div>' +
        '<div class="field">' + CT.range({ id: 'bblur', label: L('배경 블러', 'Background blur'), min: 0, max: 60, step: 1, value: 26 }) + '</div>' +
        '<div class="field">' + CT.range({ id: 'bdim', label: L('배경 어둡게', 'Background dim'), min: 0, max: 80, step: 1, value: 18, attr: 'data-suffix="%"' }) + '</div>' +
        '<div class="field">' + CT.range({ id: 'bscale', label: L('원본 크기', 'Foreground size'), min: 70, max: 100, step: 1, value: 94, attr: 'data-suffix="%"' }) + '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="bsize">' + L('출력 크기', 'Output size') + '</label><select class="select" id="bsize">' +
        '<option value="1080">1080 × 1920</option><option value="720">720 × 1280</option></select></div>' +
        '<div class="field"><label for="bfmt">' + L('파일 형식', 'Format') + '</label><select class="select" id="bfmt"><option value="jpeg">JPG</option><option value="png">PNG</option></select></div>' +
        '</div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="bdl" disabled>' + CT.icon('download', 15) + ' ' + L('세로 이미지 저장', 'Save vertical image') + '</button>' +
        '<button class="btn ghost" id="breset">' + L('초기화', 'Reset') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('원본이 세로 사진이어도 그대로 쓸 수 있어요. 배경은 자동으로 채워집니다.', 'Works with portrait photos too — the background fills itself.') + '</span></div>' +
        '</div>' +
        '<div><div class="canvas-wrap dark" id="preview"><span class="muted small">' + L('이미지를 넣으면 미리보기가 나와요', 'Add an image to see the preview') + '</span></div>' +
        '<div class="muted small center mt" id="dim">9:16 · 1080×1920</div></div></div>';

      const drop = CT.fileZone({
        accept: 'image/*', title: L('가로 사진 끌어다 놓기', 'Drop a landscape photo'),
        onFiles: async fs => {
          const f = fs.find(x => x.type.startsWith('image/')); if (!f) return;
          if (img && img._revoke) URL.revokeObjectURL(img._revoke);
          img = await CT.loadImage(f); name = CT.baseName(f.name);
          root.querySelector('#bdl').disabled = false;
          draw();
        }
      });
      root.querySelector('#dropWrap').appendChild(drop);
      CT.wireRanges(root);

      const W = () => +root.querySelector('#bsize').value;
      const H = () => Math.round(+root.querySelector('#bsize').value * 16 / 9);

      function draw() {
        const prev = root.querySelector('#preview');
        if (!img) return;
        const w = W(), h = H();
        const c = CT.newCanvas(w, h), ctx = c.getContext('2d');
        const blur = +root.querySelector('#bblur').value;
        const dim = +root.querySelector('#bdim').value / 100;
        const scale = +root.querySelector('#bscale').value / 100;
        const k = w / 1080;
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.filter = 'blur(' + Math.round(blur * k) + 'px)';
        const over = 1.12;
        CT.drawCover(ctx, img, -w * (over - 1) / 2, -h * (over - 1) / 2, w * over, h * over);
        ctx.restore();
        ctx.fillStyle = 'rgba(0,0,0,' + dim + ')'; ctx.fillRect(0, 0, w, h);
        const sw = w * scale;
        let sh = img.height * (sw / img.width);
        if (sh > h * 0.96) { sh = h * 0.96; }
        const sx = (w - sw) / 2, sy = (h - sh) / 2;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 30 * k; ctx.shadowOffsetY = 8 * k;
        ctx.drawImage(img, sx, sy, sw, sh);
        ctx.restore();
        prev.innerHTML = '';
        c.style.maxHeight = '520px';
        prev.appendChild(c);
        root.querySelector('#dim').textContent = '9:16 · ' + w + '×' + h + ' · ' + L('원본 ' + img.width + '×' + img.height, 'source ' + img.width + '×' + img.height);
      }
      root.querySelectorAll('#bblur,#bdim,#bscale,#bsize').forEach(el => el.addEventListener('input', draw));
      root.querySelector('#bsize').addEventListener('change', draw);

      root.querySelector('#bdl').addEventListener('click', async () => {
        if (!img) return;
        const w = W(), h = H();
        const c = CT.newCanvas(w, h), ctx = c.getContext('2d');
        const blur = +root.querySelector('#bblur').value, dim = +root.querySelector('#bdim').value / 100;
        const scale = +root.querySelector('#bscale').value / 100, k = w / 1080;
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
        ctx.save(); ctx.filter = 'blur(' + Math.round(blur * k) + 'px)';
        const over = 1.12;
        CT.drawCover(ctx, img, -w * (over - 1) / 2, -h * (over - 1) / 2, w * over, h * over);
        ctx.restore();
        ctx.fillStyle = 'rgba(0,0,0,' + dim + ')'; ctx.fillRect(0, 0, w, h);
        const sw = w * scale;
        let sh = img.height * (sw / img.width);
        if (sh > h * 0.96) sh = h * 0.96;
        ctx.drawImage(img, (w - sw) / 2, (h - sh) / 2, sw, sh);
        const f = root.querySelector('#bfmt').value;
        const blob = await CT.canvasBlob(c, 'image/' + f, f === 'jpeg' ? 0.94 : undefined);
        CT.download(blob, name + '_9x16.' + (f === 'jpeg' ? 'jpg' : 'png'));
        CT.toast(L('저장했어요', 'Saved'));
      });
      root.querySelector('#breset').addEventListener('click', () => {
        if (img && img._revoke) URL.revokeObjectURL(img._revoke);
        img = null; name = 'cover';
        root.querySelector('#preview').innerHTML = '<span class="muted small">' + L('이미지를 넣으면 미리보기가 나와요', 'Add an image to see the preview') + '</span>';
        root.querySelector('#bdl').disabled = true;
      });
    }
  });
})();
