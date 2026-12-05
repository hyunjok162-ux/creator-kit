/* 08 — Video / photo sequence to GIF */
(function () {
  const L = CT.L;
  CT.register({
    id: 'gif', cat: 'video', icon: 'gif',
    title: { ko: '동영상 · 연속사진 → GIF', en: 'Video & Photos to GIF' },
    desc: {
      ko: '영상 구간이나 사진 여러 장을 움짤로. 자체 GIF 인코더가 브라우저에서 직접 만들어 서버도, 워터마크도 없어요.',
      en: 'Turn a clip or a folder of photos into a looping GIF. A built-in encoder does the work — no server, no watermark.'
    },
    keywords: ['gif', '움짤', '움직이는', 'video', 'convert', '루프', '짤', '연속사진', 'photo', 'frames'],
    mount(root) {
      let mode = 'video';
      let video = null, vurl = null, name = 'clip', gifBlob = null, gifUrl = null, busy = false;
      let photos = [];
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><span class="field-label">' + L('소스', 'Source') + '</span>' +
        CT.seg('gmode', [{ v: 'video', l: L('영상', 'Video') }, { v: 'photos', l: L('사진 여러 장', 'Photos') }], 'video') + '</div>' +
        // video pane
        '<div id="vPane">' +
        '<div id="dropWrap" class="mb"></div>' +
        '<div id="cfg" hidden>' +
        '<div class="grid-2">' +
        '<div class="field">' + CT.range({ id: 'gstart', label: L('시작', 'Start'), min: 0, max: 10, step: 0.1, value: 0 }) + '</div>' +
        '<div class="field">' + CT.range({ id: 'gend', label: L('끝', 'End'), min: 0, max: 10, step: 0.1, value: 3 }) + '</div>' +
        '</div>' +
        '<div class="grid-3">' +
        '<div class="field"><label for="gfps">' + L('프레임', 'FPS') + '</label><select class="select" id="gfps">' +
        '<option value="10">10 fps</option><option value="12" selected>12 fps</option><option value="15">15 fps</option><option value="20">20 fps</option></select></div>' +
        '<div class="field"><label for="gwidth">' + L('너비', 'Width') + '</label><select class="select" id="gwidth">' +
        '<option value="320">320px</option><option value="480" selected>480px</option><option value="640">640px</option></select></div>' +
        '<div class="field"><label for="gloop">' + L('반복', 'Loop') + '</label><select class="select" id="gloop"><option value="1">' + L('무한 반복', 'Forever') + '</option><option value="0">' + L('한 번만', 'Once') + '</option></select></div>' +
        '</div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="gmake">' + CT.icon('wand', 15) + ' ' + L('GIF 만들기', 'Make GIF') + '</button>' +
        '<button class="btn soft" id="gdl" disabled>' + CT.icon('download', 15) + ' ' + L('GIF 다운로드', 'Download GIF') + '</button>' +
        '</div>' +
        '<div id="gprog" class="mt" hidden><div class="progress-label"><span id="gplabel">' + L('준비 중…', 'Preparing…') + '</span><span id="gppct">0%</span></div><div class="progress"><span id="gpbar"></span></div></div>' +
        '</div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('3초 이내가 가장 가볍고 예뻐요. 길게 만들면 파일이 커집니다.', 'Under three seconds stays small and crisp — longer clips get heavy.') + '</span></div>' +
        '<div class="muted small mt" id="ginfo"></div>' +
        '</div>' +
        // photo pane
        '<div id="iPane" hidden>' +
        '<div id="idropWrap" class="mb"></div>' +
        '<div id="ipicked" class="mini-list mb"></div>' +
        '<div class="grid-3">' +
        '<div class="field"><label for="ifps">' + L('프레임', 'FPS') + '</label><select class="select" id="ifps">' +
        '<option value="4">4 fps</option><option value="6" selected>6 fps</option><option value="8">8 fps</option><option value="10">10 fps</option></select></div>' +
        '<div class="field"><label for="iwidth">' + L('너비', 'Width') + '</label><select class="select" id="iwidth">' +
        '<option value="320">320px</option><option value="480" selected>480px</option><option value="640">640px</option></select></div>' +
        '<div class="field"><label for="iloop">' + L('반복', 'Loop') + '</label><select class="select" id="iloop"><option value="1">' + L('무한 반복', 'Forever') + '</option><option value="0">' + L('한 번만', 'Once') + '</option></select></div>' +
        '</div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="imake" disabled>' + CT.icon('wand', 15) + ' ' + L('GIF 만들기', 'Make GIF') + '</button>' +
        '<button class="btn soft" id="idl" disabled>' + CT.icon('download', 15) + ' ' + L('GIF 다운로드', 'Download GIF') + '</button>' +
        '<button class="btn ghost" id="iclear">' + CT.t('clear') + '</button>' +
        '</div>' +
        '<div id="iprog" class="mt" hidden><div class="progress-label"><span id="iplabel">' + L('준비 중…', 'Preparing…') + '</span><span id="ippct">0%</span></div><div class="progress"><span id="ipbar"></span></div></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('사진은 고른 순서대로 이어집니다. 같은 크기로 자동 크롭되고, 12장 이하가 가장 자연스러워요.', 'Photos play in the order you pick them. Each is cropped to a shared size — 12 or fewer looks best.') + '</span></div>' +
        '</div>' +
        '</div>' +
        '<div><div class="canvas-wrap dark" id="gstage"><span class="muted small">' + L('GIF 미리보기', 'GIF preview') + '</span></div>' +
        '<div class="muted small center mt" id="gsize"></div></div></div>';

      /* ---------- mode switch ---------- */
      const seg = root.querySelector('[data-seg="gmode"]');
      seg.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        CT.$$('button', seg).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        mode = b.dataset.val;
        root.querySelector('#vPane').hidden = mode !== 'video';
        root.querySelector('#iPane').hidden = mode !== 'photos';
      });

      /* ---------- shared preview ---------- */
      function showGif(blob, w, h, count) {
        if (gifUrl) URL.revokeObjectURL(gifUrl);
        gifBlob = blob; gifUrl = URL.createObjectURL(blob);
        const stage = root.querySelector('#gstage');
        stage.innerHTML = '';
        const im = document.createElement('img');
        im.src = gifUrl; im.alt = 'GIF preview'; im.style.maxHeight = '460px'; im.style.borderRadius = '10px';
        stage.appendChild(im);
        root.querySelector('#gsize').textContent = w + '×' + h + ' · ' + CT.bytes(blob.size) + ' · ' + count + L('프레임', ' frames');
        root.querySelector('#gdl').disabled = false;
        root.querySelector('#idl').disabled = false;
        CT.toast(L('GIF 완성', 'GIF ready'));
      }

      /* ================= VIDEO ================= */
      root.querySelector('#dropWrap').appendChild(CT.fileZone({
        accept: 'video/*', title: L('영상 파일 끌어다 놓기', 'Drop a video'), sub: 'MP4 · WebM · MOV',
        onFiles: fs => {
          const f = fs.find(x => (x.type || '').startsWith('video/')) || fs[0];
          if (!f) return;
          if (vurl) URL.revokeObjectURL(vurl);
          vurl = URL.createObjectURL(f); name = CT.baseName(f.name);
          video = document.createElement('video');
          video.src = vurl; video.muted = true; video.playsInline = true; video.preload = 'auto';
          video.addEventListener('loadedmetadata', () => {
            const dur = video.duration || 1;
            root.querySelector('#cfg').hidden = false;
            const st = root.querySelector('#gstart'), en = root.querySelector('#gend');
            st.max = en.max = Math.max(0.2, dur);
            st.value = 0; en.value = Math.min(dur, 3);
            CT.syncRange(st); CT.syncRange(en);
            root.querySelector('#gprog').hidden = true;
            root.querySelector('#ginfo').textContent = video.videoWidth + '×' + video.videoHeight + ' · ' + CT.fmtTime(dur) + ' · ' + f.name;
            root.querySelector('#gdl').disabled = !gifBlob;
            try { video.currentTime = 0.05; } catch (e) {}
          });
          [['#gstart', 'start'], ['#gend', 'end']].forEach(([sel, which]) => {
            root.querySelector(sel).oninput = e => {
              const v = +e.target.value;
              const st = +root.querySelector('#gstart').value, en = +root.querySelector('#gend').value;
              if (which === 'start' && v > en - 0.2) root.querySelector('#gstart').value = en - 0.2;
              if (which === 'end' && v < st + 0.2) root.querySelector('#gend').value = st + 0.2;
              CT.syncRange(e.target);
              try { video.currentTime = +e.target.value; } catch (err) {}
            };
          });
        }
      }));

      function grabFrame(w, h) {
        return new Promise(res => {
          let done = false;
          const finish = () => {
            if (done) return; done = true;
            video.removeEventListener('seeked', finish);
            const c = CT.newCanvas(w, h);
            const x = c.getContext('2d');
            x.drawImage(video, 0, 0, w, h);
            res(x.getImageData(0, 0, w, h));
          };
          video.addEventListener('seeked', finish);
          setTimeout(finish, 1500);
        });
      }

      root.querySelector('#gmake').addEventListener('click', async () => {
        if (!video || busy) return;
        busy = true;
        const btn = root.querySelector('#gmake');
        btn.disabled = true; const old = btn.innerHTML; btn.innerHTML = CT.t('processing');
        const st = +root.querySelector('#gstart').value;
        const fps = +root.querySelector('#gfps').value;
        const W = +root.querySelector('#gwidth').value;
        const H = Math.max(2, Math.round(W * video.videoHeight / video.videoWidth / 2) * 2);
        const loop = root.querySelector('#gloop').value === '1';
        const dur = video.duration || 1;
        const en = Math.min(+root.querySelector('#gend').value, dur);
        if (!video.videoWidth) { CT.toast(L('영상을 먼저 불러와 주세요', 'Load a video first'), 'err'); busy = false; btn.disabled = false; btn.innerHTML = old; return; }
        const count = Math.max(2, Math.min(150, Math.round((en - st) * fps)));
        const prog = root.querySelector('#gprog'), bar = root.querySelector('#gpbar'), pct = root.querySelector('#gppct'), pl = root.querySelector('#gplabel');
        prog.hidden = false; bar.style.width = '0%'; pct.textContent = '0%';
        const frames = [];
        try {
          video.pause();
          for (let i = 0; i < count; i++) {
            const t = st + (i / Math.max(1, count)) * (en - st);
            pl.textContent = L('프레임 캡처 ', 'Capturing frame ') + (i + 1) + ' / ' + count;
            video.currentTime = Math.min(t, dur - 0.02);
            frames.push(await grabFrame(W, H));
            const p = Math.round((i + 1) / count * 70);
            bar.style.width = p + '%'; pct.textContent = p + '%';
            if (i % 3 === 0) await new Promise(r => setTimeout(r, 0));
          }
          pl.textContent = L('GIF 인코딩 중…', 'Encoding GIF…');
          bar.style.width = '76%'; pct.textContent = '76%';
          await new Promise(r => setTimeout(r, 30));
          const blob = await CreatorGIF.encodeAsync({ frames: frames, width: W, height: H, delay: Math.round(100 / fps), loop: loop });
          showGif(blob, W, H, count);
          bar.style.width = '100%'; pct.textContent = '100%'; pl.textContent = L('완성!', 'Done!');
        } catch (e) {
          console.error(e);
          pl.textContent = L('실패했어요', 'Failed');
          CT.toast(L('GIF 생성 실패: ', 'GIF failed: ') + e.message, 'err');
        } finally {
          busy = false; btn.disabled = false; btn.innerHTML = old;
        }
      });
      root.querySelector('#gdl').addEventListener('click', () => {
        if (gifBlob) CT.download(gifBlob, name + '.gif');
      });

      /* ================= PHOTOS ================= */
      root.querySelector('#idropWrap').appendChild(CT.fileZone({
        multiple: true, accept: 'image/*', title: L('사진 여러 장 끌어다 놓기', 'Drop photos'),
        onFiles: async fs => {
          for (const f of fs.filter(x => (x.type || '').startsWith('image/')).slice(0, 40)) {
            try {
              const img = await CT.loadImage(f);
              photos.push({ img: img, url: img._revoke, name: f.name });
            } catch (e) {}
          }
          renderPhotos();
        }
      }));
      function renderPhotos() {
        root.querySelector('#ipicked').innerHTML = photos.map((p, i) =>
          '<div class="mini-row"><span class="idx">' + (i + 1) + '</span><span class="nm">' + CT.esc(p.name) + '</span>' +
          '<span class="dim">' + p.img.width + '×' + p.img.height + '</span>' +
          '<button class="btn xs ghost" data-up="' + i + '">↑</button><button class="btn xs ghost" data-dn="' + i + '">↓</button>' +
          '<button class="btn xs ghost" data-del="' + i + '">' + CT.icon('x', 11) + '</button></div>').join('');
        root.querySelector('#ipicked').onclick = e => {
          const up = e.target.closest('[data-up]'), dn = e.target.closest('[data-dn]'), del = e.target.closest('[data-del]');
          if (up) { const i = +up.dataset.up; if (i > 0) [photos[i - 1], photos[i]] = [photos[i], photos[i - 1]]; }
          else if (dn) { const i = +dn.dataset.dn; if (i < photos.length - 1) [photos[i + 1], photos[i]] = [photos[i + 1], photos[i]]; }
          else if (del) { const i = +del.dataset.del; URL.revokeObjectURL(photos[i].url); photos.splice(i, 1); }
          else return;
          renderPhotos();
        };
        root.querySelector('#imake').disabled = photos.length < 2;
        root.querySelector('#iclear').hidden = !photos.length;
      }
      renderPhotos();

      root.querySelector('#imake').addEventListener('click', async () => {
        if (photos.length < 2 || busy) return;
        busy = true;
        const btn = root.querySelector('#imake'); btn.disabled = true;
        const old = btn.innerHTML; btn.innerHTML = CT.t('processing');
        const fps = +root.querySelector('#ifps').value;
        const W = +root.querySelector('#iwidth').value;
        const first = photos[0].img;
        const H = Math.max(2, Math.round(W * first.height / first.width / 2) * 2);
        const loop = root.querySelector('#iloop').value === '1';
        const prog = root.querySelector('#iprog'), bar = root.querySelector('#ipbar'), pct = root.querySelector('#ippct'), pl = root.querySelector('#iplabel');
        prog.hidden = false; bar.style.width = '0%'; pct.textContent = '0%'; pl.textContent = L('프레임 준비 중…', 'Preparing frames…');
        name = CT.baseName(photos[0].name) + '_photos';
        try {
          const frames = [];
          for (let i = 0; i < photos.length; i++) {
            const c = CT.newCanvas(W, H), ctx = c.getContext('2d');
            ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
            CT.drawCover(ctx, photos[i].img, 0, 0, W, H);
            frames.push({ data: ctx.getImageData(0, 0, W, H).data, width: W, height: H });
            bar.style.width = Math.round((i + 1) / photos.length * 55) + '%';
            pct.textContent = Math.round((i + 1) / photos.length * 55) + '%';
            if (i % 4 === 0) await new Promise(r => setTimeout(r, 0));
          }
          pl.textContent = L('GIF 인코딩 중…', 'Encoding GIF…');
          bar.style.width = '70%'; pct.textContent = '70%';
          await new Promise(r => setTimeout(r, 30));
          const blob = await CreatorGIF.encodeAsync({ frames: frames, width: W, height: H, delay: Math.round(100 / fps), loop: loop });
          showGif(blob, W, H, photos.length);
          bar.style.width = '100%'; pct.textContent = '100%'; pl.textContent = L('완성!', 'Done!');
        } catch (e) {
          console.error(e);
          pl.textContent = L('실패했어요', 'Failed');
          CT.toast(L('GIF 생성 실패: ', 'GIF failed: ') + e.message, 'err');
        } finally {
          busy = false; btn.disabled = false; btn.innerHTML = old;
        }
      });
      root.querySelector('#idl').addEventListener('click', () => { if (gifBlob) CT.download(gifBlob, name + '.gif'); });
      root.querySelector('#iclear').addEventListener('click', () => {
        photos.forEach(p => URL.revokeObjectURL(p.url)); photos = []; renderPhotos();
      });
    }
  });
})();
