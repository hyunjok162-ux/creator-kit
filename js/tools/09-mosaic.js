/* 09 — Mosaic / blur to hide faces, plates, IDs */
(function () {
  const L = CT.L;
  CT.register({
    id: 'mosaic', cat: 'image', icon: 'mosaic',
    title: { ko: '이미지 모자이크·블러 가리기', en: 'Mosaic & Blur Privacy Tool' },
    desc: {
      ko: '얼굴·번호판·아이디를 드래그 한 번으로 가리세요. 강도 조절, 되돌리기, 원본 해상도 저장까지.',
      en: 'Drag over faces, license plates or IDs to hide them. Adjust strength, undo, and export at full resolution.'
    },
    keywords: ['mosaic', '모자이크', '블러', 'blur', 'privacy', '개인정보', '가리기', '얼굴', '번호판'],
    mount(root) {
      let img = null, name = 'image', regions = [], drawing = null, mode = 'mosaic';
      root.innerHTML =
        '<div class="split aside">' +
        '<div><div id="dropWrap" class="mb"></div>' +
        '<div class="field"><div class="inline"><span class="field-label">' + L('가리기 방식', 'Blur type') + '</span></div>' +
        CT.seg('mmode', [{ v: 'mosaic', l: L('모자이크', 'Mosaic') }, { v: 'blur', l: L('블러', 'Blur') }], 'mosaic') + '</div>' +
        '<div class="field">' + CT.range({ id: 'mstr', label: L('강도', 'Strength'), min: 6, max: 40, step: 1, value: 16 }) + '</div>' +
        '<div class="btn-row">' +
        '<button class="btn soft sm" id="mundo">' + CT.icon('back', 14) + ' ' + L('되돌리기', 'Undo') + '</button>' +
        '<button class="btn soft sm" id="mclear">' + L('영역 지우기', 'Clear areas') + '</button>' +
        '</div>' +
        '<div class="btn-row mt"><button class="btn primary" id="mdl" disabled>' + CT.icon('download', 15) + ' ' + L('가린 이미지 저장', 'Save hidden image') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('가릴 곳을 마우스나 손가락으로 드래그하세요. 여러 번 칠할수록 촘촘해집니다.', 'Drag over what you want to hide. Add several boxes for extra safety.') + '</span></div>' +
        '</div>' +
        '<div><div class="canvas-wrap dark" id="mstage"><span class="muted small">' + L('이미지를 넣어 주세요', 'Add an image to start') + '</span></div>' +
        '<div class="muted small center mt" id="mhint"></div></div></div>';

      root.querySelector('#dropWrap').appendChild(CT.fileZone({
        accept: 'image/*', title: L('사진 끌어다 놓기', 'Drop a photo'),
        onFiles: async fs => {
          const f = fs.find(x => x.type.startsWith('image/')); if (!f) return;
          img = await CT.loadImage(f); name = CT.baseName(f.name);
          regions = [];
          root.querySelector('#mdl').disabled = false;
          render();
        }
      }));
      CT.wireRanges(root);
      const seg = root.querySelector('[data-seg="mmode"]');
      seg.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        CT.$$('button', seg).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        mode = b.dataset.val; render();
      });
      root.querySelector('#mstr').addEventListener('input', render);

      let cvs = null;
      function render(sel) {
        const stage = root.querySelector('#mstage');
        if (!img) return;
        const maxW = Math.min(860, stage.clientWidth ? stage.clientWidth - 20 : 800);
        const scale = Math.min(1, maxW / img.width);
        const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        if (!cvs || cvs.width !== w || cvs.height !== h) {
          cvs = CT.newCanvas(w, h);
          cvs.style.maxHeight = '540px';
          stage.innerHTML = '';
          stage.appendChild(cvs);
          wirePointer();
        }
        const ctx = cvs.getContext('2d');
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const strength = +root.querySelector('#mstr').value * scale;
        regions.forEach(r => applyRegion(ctx, r.x * w, r.y * h, r.w * w, r.h * h, strength, mode));
        if (sel) {
          ctx.save();
          ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
          ctx.strokeRect(sel.x, sel.y, sel.w, sel.h);
          ctx.fillStyle = 'rgba(34,211,238,.12)'; ctx.fillRect(sel.x, sel.y, sel.w, sel.h);
          ctx.restore();
        }
        root.querySelector('#mhint').textContent = L('원본 ' + img.width + '×' + img.height + ' · 가린 영역 ' + regions.length + '곳', img.width + '×' + img.height + ' · ' + regions.length + ' area(s) hidden');
      }

      function applyRegion(ctx, x, y, w, h, strength, m) {
        w = Math.round(w); h = Math.round(h); x = Math.round(x); y = Math.round(y);
        if (w < 3 || h < 3) return;
        if (m === 'mosaic') {
          const b = Math.max(3, strength);
          const sw = Math.max(1, Math.round(w / b)), sh = Math.max(1, Math.round(h / b));
          const t = CT.newCanvas(sw, sh);
          t.getContext('2d').drawImage(ctx.canvas, x, y, w, h, 0, 0, sw, sh);
          ctx.save(); ctx.imageSmoothingEnabled = false;
          ctx.drawImage(t, 0, 0, sw, sh, x, y, w, h);
          ctx.restore();
        } else {
          const t = CT.newCanvas(w, h);
          t.getContext('2d').drawImage(ctx.canvas, x, y, w, h, 0, 0, w, h);
          ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
          ctx.filter = 'blur(' + Math.max(2, strength / 3) + 'px)';
          ctx.drawImage(t, x, y);
          ctx.restore();
        }
      }

      function wirePointer() {
        if (!cvs) return;
        const pos = e => {
          const r = cvs.getBoundingClientRect();
          const x = (e.clientX - r.left) * (cvs.width / r.width);
          const y = (e.clientY - r.top) * (cvs.height / r.height);
          return { x: CT.clamp(x, 0, cvs.width), y: CT.clamp(y, 0, cvs.height) };
        };
        let start = null;
        cvs.addEventListener('pointerdown', e => {
          e.preventDefault(); cvs.setPointerCapture(e.pointerId);
          start = pos(e); drawing = { x: start.x, y: start.y, w: 0, h: 0 };
        });
        cvs.addEventListener('pointermove', e => {
          if (!start) return;
          const p = pos(e);
          drawing = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
          render(drawing);
        });
        const end = () => {
          if (start && drawing && drawing.w > 4 && drawing.h > 4) {
            regions.push({ x: drawing.x / cvs.width, y: drawing.y / cvs.height, w: drawing.w / cvs.width, h: drawing.h / cvs.height });
          }
          start = null; drawing = null; render();
        };
        cvs.addEventListener('pointerup', end);
        cvs.addEventListener('pointercancel', end);
      }

      root.querySelector('#mundo').addEventListener('click', () => { regions.pop(); render(); });
      root.querySelector('#mclear').addEventListener('click', () => { regions = []; render(); });
      root.querySelector('#mdl').addEventListener('click', async () => {
        if (!img) return;
        const c = CT.newCanvas(img.width, img.height);
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const k = cvs ? img.width / cvs.width : 1;
        const strength = +root.querySelector('#mstr').value * k;
        regions.forEach(r => applyRegion(ctx, r.x * img.width, r.y * img.height, r.w * img.width, r.h * img.height, strength, mode));
        const blob = await CT.canvasBlob(c, 'image/png');
        CT.download(blob, name + '_hidden.png');
        CT.toast(L('가린 이미지를 저장했어요', 'Saved with hidden areas'));
      });
    }
  });
})();
