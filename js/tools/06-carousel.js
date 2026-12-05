/* 06 — Panorama to carousel splitter */
(function () {
  const L = CT.L;
  CT.register({
    id: 'carousel', cat: 'image', icon: 'carousel',
    title: { ko: '카드뉴스 파노라마 자동 분할기', en: 'Panorama Carousel Splitter' },
    desc: {
      ko: '가로로 긴 이미지 한 장을 2~5장의 카드뉴스로 뚝뚝 잘라 드려요. 1:1 또는 4:5, 순서대로 ZIP 저장.',
      en: 'Slice one long panorama into 2–5 clean carousel panels — square or 4:5, zipped in order.'
    },
    keywords: ['carousel', '카드뉴스', '캐러셀', '분할', 'split', 'panorama', '인스타', '4:5'],
    mount(root) {
      let img = null, name = 'carousel', results = [];
      root.innerHTML =
        '<div class="split aside">' +
        '<div><div id="dropWrap" class="mb"></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="ccount">' + L('분할 장수', 'Panels') + '</label>' +
        '<select class="select" id="ccount"><option>2</option><option>3</option><option selected>4</option><option>5</option></select></div>' +
        '<div class="field"><label for="cratio">' + L('카드 비율', 'Panel ratio') + '</label>' +
        '<select class="select" id="cratio"><option value="1">1:1</option><option value="1.25" selected>4:5</option></select></div>' +
        '</div>' +
        '<div class="field"><label for="csize">' + L('출력 너비', 'Output width') + '</label>' +
        '<select class="select" id="csize"><option value="1080">1080px</option><option value="1440">1440px</option></select></div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="crun" disabled>' + CT.icon('wand', 15) + ' ' + L('분할하기', 'Split') + '</button>' +
        '<button class="btn soft" id="czip" disabled>' + CT.icon('download', 15) + ' ' + L('ZIP 다운로드', 'Download ZIP') + '</button>' +
        '</div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('가로로 이어 그린 카드뉴스를 한 장으로 저장한 뒤 넣으면, 인스타 캐러셀 순서대로 잘려요.', 'Save a wide panorama made of your slides, drop it here, and get Instagram carousel panels in order.') + '</span></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('분할 결과', 'Panels') + '</div><div class="results" id="cres"></div></div></div>';

      root.querySelector('#dropWrap').appendChild(CT.fileZone({
        accept: 'image/*', title: L('가로로 긴 이미지 넣기', 'Drop a wide panorama'),
        onFiles: async fs => {
          const f = fs.find(x => x.type.startsWith('image/')); if (!f) return;
          if (img && img._revoke) URL.revokeObjectURL(img._revoke);
          img = await CT.loadImage(f); name = CT.baseName(f.name);
          root.querySelector('#crun').disabled = false;
          root.querySelector('#hint').textContent = L('원본 ' + img.width + '×' + img.height + 'px · 장당 약 ' + Math.round(img.width / +root.querySelector('#ccount').value) + 'px', img.width + '×' + img.height + 'px source · ~' + Math.round(img.width / +root.querySelector('#ccount').value) + 'px each');
        }
      }));
      root.querySelector('#dropWrap').insertAdjacentHTML('afterend', '<div class="muted small mb" id="hint"></div>');

      root.querySelector('#crun').addEventListener('click', async () => {
        if (!img) return;
        const n = +root.querySelector('#ccount').value;
        const ratio = +root.querySelector('#cratio').value;
        const width = +root.querySelector('#csize').value;
        const height = Math.round(width * ratio);
        const sliceW = img.width / n;
        results.forEach(r => URL.revokeObjectURL(r.url));
        results = [];
        for (let i = 0; i < n; i++) {
          const c = CT.newCanvas(width, height), ctx = c.getContext('2d');
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, width, height);
          // source rect for this slice, center-cropped to the panel ratio
          let sx = i * sliceW, sw = sliceW, sy = 0, sh = img.height;
          const targetRatio = width / height;
          const srcRatio = sliceW / img.height;
          if (srcRatio < targetRatio) {
            // slice is taller than target: crop top/bottom
            sh = sliceW / targetRatio; sy = (img.height - sh) / 2;
          } else {
            sw = img.height * targetRatio; sx = i * sliceW + (sliceW - sw) / 2; sh = img.height;
          }
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
          const blob = await CT.canvasBlob(c, 'image/jpeg', 0.94);
          results.push({
            name: name + '_' + (i + 1) + 'of' + n + '.jpg', blob: blob, url: URL.createObjectURL(blob),
            note: (i + 1) + ' / ' + n + ' · ' + width + '×' + height
          });
        }
        renderRes();
        root.querySelector('#czip').disabled = !results.length;
        CT.toast(L(n + '장으로 나눴어요', 'Split into ' + n + ' panels'));
      });

      function renderRes() {
        CT.fileList(root.querySelector('#cres'), results, i => { URL.revokeObjectURL(results[i].url); results.splice(i, 1); renderRes(); });
      }

      root.querySelector('#czip').addEventListener('click', async () => {
        if (!results.length) return;
        const blob = await CT.zip(results.map(r => ({ name: r.name, blob: r.blob })));
        CT.download(blob, name + '_carousel.zip');
      });
    }
  });
})();
