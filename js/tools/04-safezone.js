/* 04 — Safe zone previewer for Reels / TikTok / Shorts */
(function () {
  const L = CT.L;
  const PLATFORMS = {
    reels: { name: 'Reels', top: 108, bottom: 300, right: 96, left: 24 },
    tiktok: { name: 'TikTok', top: 96, bottom: 300, right: 112, left: 24 },
    shorts: { name: 'Shorts', top: 120, bottom: 262, right: 92, left: 24 }
  };
  CT.register({
    id: 'safezone', cat: 'video', icon: 'safe',
    title: { ko: '릴스·틱톡·쇼츠 안전영역 미리보기', en: 'Reels · TikTok · Shorts Safe Zone' },
    desc: {
      ko: '플랫폼 UI 버튼에 가려지는 곳을 미리 확인하세요. 사진·영상의 현재 장면에 실제 버튼 오버레이를 얹어 캡처까지.',
      en: 'See exactly what the platform UI will cover. Overlay real button layouts on a photo or video frame and export the preview.'
    },
    keywords: ['safe zone', '안전영역', '릴스', 'reels', 'tiktok', '틱톡', 'shorts', '쇼츠', 'overlay', '가림'],
    mount(root) {
      let media = null; // {type:'image'|'video', el, w, h, url}
      let platform = 'reels';
      root.innerHTML =
        '<div class="split aside">' +
        '<div><div id="dropWrap" class="mb"></div>' +
        '<div class="field"><span class="field-label">' + L('플랫폼', 'Platform') + '</span>' +
        CT.seg('plat', [{ v: 'reels', l: 'Instagram Reels' }, { v: 'tiktok', l: 'TikTok' }, { v: 'shorts', l: 'YouTube Shorts' }], 'reels') + '</div>' +
        '<div class="inline" style="gap:18px">' +
        '<label class="switch"><input type="checkbox" id="uiOn" checked><span class="track"></span>' + L('UI 버튼 표시', 'Show UI buttons') + '</label>' +
        '<label class="switch"><input type="checkbox" id="guideOn" checked><span class="track"></span>' + L('안전영역 가이드', 'Safe zone guide') + '</label>' +
        '</div>' +
        '<div class="field mt" id="seekField" hidden>' + CT.range({ id: 'sseek', label: L('영상 시점', 'Video position'), min: 0, max: 100, step: 0.1, value: 0 }) + '</div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="shot" disabled>' + CT.icon('download', 15) + ' ' + L('미리보기 PNG 저장', 'Save preview PNG') + '</button>' +
        '<button class="btn ghost" id="reset">' + L('초기화', 'Reset') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span id="zoneInfo"></span></div>' +
        '</div>' +
        '<div><div class="canvas-wrap dark" id="stage"><span class="muted small">' + L('사진이나 영상을 넣어 주세요', 'Add a photo or video') + '</span></div></div></div>';

      const drop = CT.fileZone({
        accept: 'image/*,video/*', title: L('사진 · 영상 끌어다 놓기', 'Drop a photo or video'),
        onFiles: async fs => {
          const f = fs[0]; if (!f) return;
          if (media && media.url) URL.revokeObjectURL(media.url);
          const url = URL.createObjectURL(f);
          if (f.type.startsWith('video/')) {
            const v = document.createElement('video');
            v.src = url; v.muted = true; v.playsInline = true; v.preload = 'auto';
            v.addEventListener('loadeddata', () => {
              media = { type: 'video', el: v, w: v.videoWidth, h: v.videoHeight, url };
              const sf = root.querySelector('#seekField');
              sf.hidden = false;
              const r = sf.querySelector('input');
              r.max = Math.max(0.1, v.duration || 1);
              r.value = Math.min(0.5, (v.duration || 1) / 2);
              CT.syncRange(r);
              root.querySelector('#shot').disabled = false;
              draw();
            });
            v.addEventListener('seeked', draw);
          } else {
            const img = await CT.loadImage(f);
            media = { type: 'image', el: img, w: img.width, h: img.height, url };
            root.querySelector('#seekField').hidden = true;
            root.querySelector('#shot').disabled = false;
            draw();
          }
        }
      });
      root.querySelector('#dropWrap').appendChild(drop);
      CT.wireRanges(root);

      const seg = root.querySelector('[data-seg="plat"]');
      seg.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        CT.$$('button', seg).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        platform = b.dataset.val; draw();
      });
      root.querySelector('#uiOn').addEventListener('change', draw);
      root.querySelector('#guideOn').addEventListener('change', draw);
      root.querySelector('#sseek').addEventListener('input', e => {
        if (media && media.type === 'video') { try { media.el.currentTime = +e.target.value; } catch (err) {} }
      });

      function roundRect(ctx, x, y, w, h, r) {
        r = Math.min(r, h / 2, w / 2);
        ctx.beginPath();
        ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
      }
      function drawIcon(ctx, kind, cx, cy, s, color) {
        ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = color; ctx.fillStyle = color;
        ctx.lineWidth = 2.2 * s / 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        if (kind === 'heart') {
          ctx.moveTo(0, s * 0.32);
          ctx.bezierCurveTo(-s * 0.52, -s * 0.1, -s * 0.36, -s * 0.55, 0, -s * 0.24);
          ctx.bezierCurveTo(s * 0.36, -s * 0.55, s * 0.52, -s * 0.1, 0, s * 0.32);
        } else if (kind === 'comment') {
          roundRect(ctx, -s * 0.42, -s * 0.4, s * 0.84, s * 0.64, s * 0.24);
          ctx.moveTo(-s * 0.14, s * 0.24); ctx.lineTo(-s * 0.2, s * 0.46); ctx.lineTo(s * 0.06, s * 0.26);
        } else if (kind === 'share') {
          ctx.moveTo(-s * 0.4, s * 0.1); ctx.lineTo(s * 0.42, -s * 0.36); ctx.lineTo(s * 0.18, s * 0.4); ctx.lineTo(s * 0.04, s * 0.08); ctx.closePath();
        } else if (kind === 'save') {
          ctx.moveTo(-s * 0.3, -s * 0.4); ctx.lineTo(s * 0.3, -s * 0.4); ctx.lineTo(s * 0.3, s * 0.44); ctx.lineTo(0, s * 0.16); ctx.lineTo(-s * 0.3, s * 0.44); ctx.closePath();
        }
        ctx.stroke(); ctx.restore();
      }
      function drawScene(ctx, W, H) {
        const s = W / 720;
        const h = H;
        ctx.clearRect(0, 0, W, h);
        ctx.fillStyle = '#07080c'; ctx.fillRect(0, 0, W, h);
        if (media) {
          if (media.type === 'image') CT.drawCover(ctx, media.el, 0, 0, W, h);
          else if (media.el.readyState >= 2) CT.drawCover(ctx, media.el, 0, 0, W, h);
        } else {
          const g = ctx.createLinearGradient(0, 0, W, h);
          g.addColorStop(0, '#1c2030'); g.addColorStop(1, '#0d1018');
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, h);
          ctx.fillStyle = 'rgba(255,255,255,.35)';
          ctx.font = '600 ' + 22 * s + 'px system-ui, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(L('사진 또는 영상 미리보기', 'Photo or video preview'), W / 2, h / 2);
          ctx.textAlign = 'left';
        }
        const z = PLATFORMS[platform];
        const top = z.top * s, bottom = z.bottom * s, right = z.right * s, left = z.left * s;
        if (root.querySelector('#guideOn').checked) {
          ctx.save();
          ctx.fillStyle = 'rgba(6,8,12,.48)';
          ctx.fillRect(0, 0, W, top); ctx.fillRect(0, h - bottom, W, bottom);
          ctx.fillRect(0, top, left, h - top - bottom);
          ctx.fillRect(W - right, top, right, h - top - bottom);
          ctx.strokeStyle = 'rgba(34,211,238,.95)'; ctx.lineWidth = 2 * s;
          ctx.setLineDash([9 * s, 7 * s]);
          ctx.strokeRect(left, top, W - left - right, h - top - bottom);
          ctx.setLineDash([]);
          ctx.fillStyle = 'rgba(34,211,238,.95)';
          ctx.font = '700 ' + 13 * s + 'px system-ui, sans-serif';
          ctx.fillText('SAFE ZONE', left + 10 * s, top + 22 * s);
          ctx.restore();
        }
        if (root.querySelector('#uiOn').checked) {
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 8 * s;
          ctx.fillStyle = '#fff';
          if (platform === 'reels') {
            ctx.font = '800 ' + 25 * s + 'px system-ui, sans-serif';
            ctx.fillText('Reels', 26 * s, 56 * s);
          } else if (platform === 'shorts') {
            ctx.font = '800 ' + 23 * s + 'px system-ui, sans-serif';
            ctx.fillText('Shorts', 26 * s, 56 * s);
            ctx.fillStyle = 'rgba(255,255,255,.9)';
            ctx.beginPath(); ctx.arc(W - 34 * s, 50 * s, 12 * s, 0, 7); ctx.fill();
          } else {
            ctx.font = '700 ' + 18 * s + 'px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = 'rgba(255,255,255,.6)';
            ctx.fillText('Following', W / 2 - 62 * s, 52 * s);
            ctx.fillStyle = '#fff';
            ctx.fillText('For You', W / 2 + 58 * s, 52 * s);
            ctx.fillRect(W / 2 + 34 * s, 66 * s, 48 * s, 2.5 * s);
            ctx.textAlign = 'left';
          }
          // bottom legibility gradient
          const bgGrad = ctx.createLinearGradient(0, h - 430 * s, 0, h);
          bgGrad.addColorStop(0, 'rgba(0,0,0,0)');
          bgGrad.addColorStop(1, 'rgba(0,0,0,.55)');
          ctx.fillStyle = bgGrad; ctx.fillRect(0, h - 430 * s, W, 430 * s);
          // right rail
          const rx = W - 58 * s;
          let ry = h - 430 * s;
          if (platform !== 'shorts') {
            ctx.fillStyle = 'rgba(255,255,255,.95)';
            ctx.beginPath(); ctx.arc(rx, ry - 54 * s, 26 * s, 0, 7); ctx.fill();
            ctx.fillStyle = '#20242e'; ctx.font = '800 ' + 22 * s + 'px system-ui,sans-serif';
            ctx.textAlign = 'center'; ctx.fillText('Y', rx, ry - 46 * s); ctx.textAlign = 'left';
          }
          const icons = platform === 'shorts' ? ['heart', 'comment', 'share'] : ['heart', 'comment', 'share', 'save'];
          icons.forEach((ic, i) => {
            const cy = ry + i * 68 * s;
            drawIcon(ctx, ic, rx, cy, 38 * s, '#fff');
            ctx.fillStyle = '#fff'; ctx.font = '600 ' + 14 * s + 'px system-ui,sans-serif'; ctx.textAlign = 'center';
            const counts = ['12.4K', '308', '1.2K', '54'];
            ctx.fillText(counts[i], rx, cy + 32 * s); ctx.textAlign = 'left';
          });
          // caption block
          const bx = 24 * s;
          let by = h - 250 * s;
          ctx.font = '700 ' + 19 * s + 'px system-ui,sans-serif';
          ctx.fillStyle = '#fff';
          ctx.fillText('@your_handle', bx, by); by += 31 * s;
          ctx.font = '500 ' + 16 * s + 'px system-ui,sans-serif';
          ctx.fillStyle = 'rgba(255,255,255,.92)';
          ctx.fillText(L('여기에 캡션 첫 줄이 들어가요 #릴스', 'Your caption first line goes here #reels'), bx, by); by += 22 * s;
          ctx.fillText(L('해시태그와 설명은 이 영역에 표시됩니다', 'Hashtags and description appear here'), bx, by); by += 32 * s;
          ctx.fillStyle = 'rgba(255,255,255,.9)';
          ctx.font = '600 ' + 15 * s + 'px system-ui,sans-serif';
          ctx.fillText('♫  original audio — your_handle', bx, by);
          // progress bar
          ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(0, h - 6 * s, W, 3 * s);
          ctx.fillStyle = '#fff'; ctx.fillRect(0, h - 6 * s, W * 0.42, 3 * s);
          ctx.restore();
        }
      }

      function draw() {
        const stage = root.querySelector('#stage');
        const W = 720, H = 1280;
        const c = CT.newCanvas(W, H);
        drawScene(c.getContext('2d'), W, H);
        stage.innerHTML = '';
        c.style.maxHeight = '600px';
        stage.appendChild(c);
        const z = PLATFORMS[platform];
        root.querySelector('#zoneInfo').innerHTML = L(
          '상단 ' + Math.round(z.top / 12.8) + '% · 하단 ' + Math.round(z.bottom / 12.8) + '% · 오른쪽 ' + Math.round(z.right / 7.2) + '%가 플랫폼 UI에 가려질 수 있어요. 중요한 글자는 초록 점선 안에 두세요.',
          'Top ' + Math.round(z.top / 12.8) + '%, bottom ' + Math.round(z.bottom / 12.8) + '%, right ' + Math.round(z.right / 7.2) + '% may be covered by the platform UI. Keep important text inside the dashed box.');
      }
      draw();

      root.querySelector('#shot').addEventListener('click', async () => {
        const c = CT.newCanvas(1080, 1920);
        drawScene(c.getContext('2d'), 1080, 1920);
        const blob = await CT.canvasBlob(c, 'image/png');
        CT.download(blob, 'safezone_' + platform + '.png');
        CT.toast(L('미리보기를 저장했어요', 'Preview saved'));
      });
      root.querySelector('#reset').addEventListener('click', () => {
        if (media && media.url) URL.revokeObjectURL(media.url);
        media = null;
        root.querySelector('#seekField').hidden = true;
        root.querySelector('#shot').disabled = true;
        draw();
      });
    }
  });
})();
