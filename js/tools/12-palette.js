/* 12 — Color palette extractor */
(function () {
  const L = CT.L;
  CT.register({
    id: 'palette', cat: 'image', icon: 'palette',
    title: { ko: '이미지 컬러 팔레트 추출기', en: 'Color Palette Extractor' },
    desc: {
      ko: '사진을 넣으면 대표 색 6개를 뽑아 HEX로 보여줘요. 클릭 한 번으로 복사하고 팔레트 이미지로도 저장.',
      en: 'Pull six dominant colors from any photo as HEX codes. One-click copy, or save the palette as an image.'
    },
    keywords: ['palette', '팔레트', 'color', '컬러', '색상', 'hex', '색추출', '디자인'],
    mount(root) {
      let img = null, colors = [], name = 'palette';
      root.innerHTML =
        '<div class="split aside">' +
        '<div><div id="dropWrap" class="mb"></div>' +
        '<div class="field"><label for="pcount">' + L('색 개수', 'Colors') + '</label>' +
        '<select class="select" id="pcount"><option>5</option><option selected>6</option><option>8</option></select></div>' +
        '<div class="btn-row"><button class="btn primary" id="pcopyall" disabled>' + CT.icon('copy', 14) + ' ' + L('CSS 변수로 복사', 'Copy as CSS') + '</button>' +
        '<button class="btn soft" id="psave" disabled>' + CT.icon('download', 14) + ' ' + L('팔레트 PNG', 'Palette PNG') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('썸네일을 클릭하면 HEX가 복사돼요. 브랜드 컬러를 정할 때 쓰기 좋아요.', 'Click a swatch to copy its HEX — handy for picking brand colors.') + '</span></div>' +
        '</div>' +
        '<div><div class="canvas-wrap dark" id="pstage"><span class="muted small">' + L('이미지를 넣어 주세요', 'Add an image') + '</span></div>' +
        '<div class="swatch-row mt" id="swatches"></div><div class="muted small mt" id="pinfo"></div></div></div>';

      root.querySelector('#dropWrap').appendChild(CT.fileZone({
        accept: 'image/*', title: L('사진 끌어다 놓기', 'Drop a photo'),
        onFiles: async fs => {
          const f = fs.find(x => x.type.startsWith('image/')); if (!f) return;
          if (img && img._revoke) URL.revokeObjectURL(img._revoke);
          img = await CT.loadImage(f); name = CT.baseName(f.name);
          const stage = root.querySelector('#pstage'); stage.innerHTML = '';
          const im = document.createElement('img');
          im.src = img.src; im.alt = ''; im.style.maxHeight = '420px'; im.style.borderRadius = '8px';
          stage.appendChild(im);
          extract();
        }
      }));
      root.querySelector('#pcount').addEventListener('change', extract);

      function extract() {
        if (!img) return;
        const w = Math.min(240, img.width), h = Math.round(img.height * w / img.width);
        const c = CT.newCanvas(w, h), ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        colors = CT.quantize(data, +root.querySelector('#pcount').value);
        colors.sort((a, b) => CT.relLum(CT.rgbToHex(a[0], a[1], a[2])) - CT.relLum(CT.rgbToHex(b[0], b[1], b[2])));
        const hexes = colors.map(c => CT.rgbToHex(c[0], c[1], c[2]));
        root.querySelector('#swatches').innerHTML = hexes.map(hex =>
          '<button class="swatch" data-hex="' + hex + '"><span class="c" style="background:' + hex + '"></span><span class="h">' + hex.toUpperCase() + '</span></button>').join('');
        root.querySelector('#swatches').onclick = e => {
          const b = e.target.closest('.swatch'); if (!b) return;
          CT.copy(b.dataset.hex.toUpperCase());
        };
        root.querySelector('#pcopyall').disabled = false;
        root.querySelector('#psave').disabled = false;
        root.querySelector('#pinfo').textContent = L('원본 ' + img.width + '×' + img.height + ' · ' + hexes.length + '색', img.width + '×' + img.height + ' · ' + hexes.length + ' colors');
      }

      root.querySelector('#pcopyall').addEventListener('click', () => {
        const css = ':root {\n' + colors.map((c, i) => '  --color-' + (i + 1) + ': ' + CT.rgbToHex(c[0], c[1], c[2]) + ';').join('\n') + '\n}';
        CT.copy(css);
      });
      root.querySelector('#psave').addEventListener('click', () => {
        if (!colors.length) return;
        const n = colors.length, cw = 1200 / n;
        const c = CT.newCanvas(1200, 460), ctx = c.getContext('2d');
        ctx.fillStyle = '#0b0d12'; ctx.fillRect(0, 0, 1200, 460);
        colors.forEach((col, i) => {
          const hex = CT.rgbToHex(col[0], col[1], col[2]);
          ctx.fillStyle = hex; ctx.fillRect(i * cw, 0, cw, 360);
          const lum = CT.relLum(hex);
          ctx.fillStyle = lum > 0.5 ? '#111' : '#fff';
          ctx.font = '700 19px ui-monospace, monospace'; ctx.textAlign = 'center';
          ctx.fillText(hex.toUpperCase(), i * cw + cw / 2, 410);
          ctx.font = '500 13px system-ui,sans-serif';
          ctx.fillText('RGB ' + col[0] + ' ' + col[1] + ' ' + col[2], i * cw + cw / 2, 434);
        });
        c.toBlob(b => { CT.download(b, name + '_palette.png'); CT.toast(L('팔레트를 저장했어요', 'Palette saved')); });
      });
    }
  });
})();
