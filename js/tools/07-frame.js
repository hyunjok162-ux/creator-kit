/* 07 — Video frame extractor */
(function () {
  const L = CT.L;
  CT.register({
    id: 'frame', cat: 'video', icon: 'frame',
    title: { ko: '고화질 영상 프레임(썸네일) 추출기', en: 'Video Frame & Thumbnail Grabber' },
    desc: {
      ko: '영상에서 원하는 장면을 원본 해상도 그대로 썸네일로 뽑아요. JPG/PNG 저장, 여러 장 모아 ZIP까지.',
      en: 'Grab any moment from a video at full resolution. Save as JPG or PNG, collect several, download as a ZIP.'
    },
    keywords: ['frame', 'thumbnail', '썸네일', '프레임', 'capture', '영상', 'video', 'still'],
    mount(root) {
      let video = null, vurl = null, results = [], name = 'frame';
      root.innerHTML =
        '<div class="split aside">' +
        '<div><div id="dropWrap" class="mb"></div>' +
        '<div class="field" id="timeField" hidden>' +
        '<div class="range-top"><span>' + L('장면 위치', 'Position') + '</span><output id="tout">0:00.0</output></div>' +
        '<input type="range" id="tslider" min="0" max="10" step="0.05" value="0">' +
        '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="ffmt">' + L('파일 형식', 'Format') + '</label><select class="select" id="ffmt"><option value="jpeg">JPG</option><option value="png">' + L('PNG (무손실)', 'PNG (lossless)') + '</option></select></div>' +
        '<div class="field"><label for="fscale">' + L('출력 해상도', 'Resolution') + '</label><select class="select" id="fscale">' +
        '<option value="1">' + L('원본 해상도', 'Original') + '</option><option value="0.5">50%</option></select></div>' +
        '</div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="grab" disabled>' + CT.icon('frame', 15) + ' ' + L('현재 장면 캡처', 'Capture this frame') + '</button>' +
        '<button class="btn soft" id="zip" disabled>' + CT.icon('download', 15) + ' ' + L('ZIP', 'ZIP') + '</button>' +
        '</div>' +
        '<div class="muted small mt" id="vinfo"></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('흔들리는 장면은 0.05초 단위로 세밀하게 맞출 수 있어요. 영상은 창 밖으로 나가지 않습니다.', 'Nudge the slider in 0.05s steps to catch fast motion. The video never leaves this page.') + '</span></div>' +
        '</div>' +
        '<div><div class="canvas-wrap dark" id="vstage"><span class="muted small">' + L('영상을 넣으면 여기서 재생돼요', 'Drop a video to preview it here') + '</span></div>' +
        '<div class="section-label">' + L('캡처한 프레임', 'Captured frames') + '</div><div class="results" id="fres"></div></div></div>';

      root.querySelector('#dropWrap').appendChild(CT.fileZone({
        accept: 'video/*', title: L('영상 파일 끌어다 놓기', 'Drop a video file'), sub: 'MP4 · WebM · MOV',
        onFiles: fs => {
          const f = fs.find(x => (x.type || '').startsWith('video/')) || fs[0];
          if (!f) return;
          if (vurl) URL.revokeObjectURL(vurl);
          vurl = URL.createObjectURL(f); name = CT.baseName(f.name);
          const stage = root.querySelector('#vstage');
          stage.innerHTML = '';
          video = document.createElement('video');
          video.src = vurl; video.controls = true; video.playsInline = true; video.preload = 'auto';
          video.style.maxHeight = '460px'; video.style.width = '100%'; video.style.borderRadius = '10px';
          stage.appendChild(video);
          video.addEventListener('loadedmetadata', () => {
            const sl = root.querySelector('#tslider');
            sl.max = Math.max(0.1, video.duration || 1);
            root.querySelector('#timeField').hidden = false;
            root.querySelector('#grab').disabled = false;
            root.querySelector('#vinfo').textContent = f.name + ' · ' + video.videoWidth + '×' + video.videoHeight + ' · ' + CT.fmtTime(video.duration || 0);
            updateTime();
          });
          video.addEventListener('timeupdate', updateTime);
          sl_up();
          function sl_up() {
            const sl = root.querySelector('#tslider');
            sl.oninput = () => {
              if (video) { try { video.currentTime = +sl.value; } catch (e) {} }
              updateTime();
            };
          }
        }
      }));
      function updateTime() {
        const sl = root.querySelector('#tslider');
        const t = video ? video.currentTime : 0;
        if (sl && document.activeElement !== sl) sl.value = t;
        const out = root.querySelector('#tout');
        if (out) out.textContent = CT.fmtTime(t, true);
      }

      root.querySelector('#grab').addEventListener('click', async () => {
        if (!video || !video.videoWidth) return;
        const scale = +root.querySelector('#fscale').value;
        const w = Math.round(video.videoWidth * scale), h = Math.round(video.videoHeight * scale);
        const c = CT.newCanvas(w, h);
        c.getContext('2d').drawImage(video, 0, 0, w, h);
        const fmt = root.querySelector('#ffmt').value;
        const blob = await CT.canvasBlob(c, 'image/' + fmt, fmt === 'jpeg' ? 0.95 : undefined);
        const t = video.currentTime;
        results.unshift({
          name: name + '_' + CT.fmtTime(t, false).replace(/:/g, '-') + '.' + (fmt === 'jpeg' ? 'jpg' : 'png'),
          blob: blob, url: URL.createObjectURL(blob), note: w + '×' + h + ' · ' + CT.fmtTime(t, true)
        });
        drawRes();
        CT.toast(L('프레임을 캡처했어요', 'Frame captured'));
      });
      function drawRes() {
        CT.fileList(root.querySelector('#fres'), results, i => { URL.revokeObjectURL(results[i].url); results.splice(i, 1); drawRes(); });
        root.querySelector('#zip').disabled = !results.length;
      }
      drawRes();
      root.querySelector('#zip').addEventListener('click', async () => {
        if (!results.length) return;
        const blob = await CT.zip(results.map(r => ({ name: r.name, blob: r.blob })));
        CT.download(blob, name + '_frames.zip');
      });
    }
  });
})();
