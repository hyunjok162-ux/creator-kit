/* 11 — Image format converter */
(function () {
  const L = CT.L;
  CT.register({
    id: 'convert', cat: 'image', icon: 'convert',
    title: { ko: '이미지 형식 일괄 변환기', en: 'Image Format Converter' },
    desc: {
      ko: 'PNG ↔ JPG ↔ WebP를 한 번에. 투명 배경 처리와 화질까지 정하고 폴더째 변환하세요.',
      en: 'Convert PNG, JPG and WebP in bulk — with transparent-background handling and quality control.'
    },
    keywords: ['convert', '변환', 'png', 'jpg', 'jpeg', 'webp', 'heic', '형식'],
    mount(root) {
      let files = [], results = [];
      root.innerHTML =
        '<div class="split">' +
        '<div><div id="dropWrap" class="mb"></div><div id="picked" class="mini-list mb"></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="cfmt">' + L('바꿀 형식', 'Convert to') + '</label><select class="select" id="cfmt">' +
        '<option value="png">PNG</option><option value="jpeg" selected>JPG</option><option value="webp">WebP</option></select></div>' +
        '<div class="field" id="cbgField"><label for="cbg">' + L('투명 배경 채우기', 'Transparent background') + '</label><input type="color" id="cbg" value="#ffffff"></div>' +
        '</div>' +
        '<div class="field" id="cqField">' + CT.range({ id: 'cquality2', label: L('화질', 'Quality'), min: 40, max: 100, step: 1, value: 85 }) + '</div>' +
        '<div class="btn-row mt"><button class="btn primary" id="crun2" disabled>' + CT.icon('convert', 15) + ' ' + L('변환하기', 'Convert') + '</button>' +
        '<button class="btn soft" id="czip2" disabled>' + CT.icon('download', 15) + ' ZIP</button>' +
        '<button class="btn ghost" id="cclear">' + L('초기화', 'Reset') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('HEIC(아이폰 원본)은 브라우저가 직접 열 수 없어요. 아이폰 설정에서 “높은 호환성”으로 바꾸거나 JPG로 내보낸 뒤 사용하세요.', 'Browsers cannot decode HEIC (iPhone originals) directly. Export as JPG or set iPhone camera to “Most Compatible” first.') + '</span></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('결과', 'Results') + '</div><div class="results" id="cres2"></div></div></div>';

      root.querySelector('#dropWrap').appendChild(CT.fileZone({
        multiple: true, accept: 'image/*', title: L('이미지 여러 장 끌어다 놓기', 'Drop images'),
        onFiles: fs => {
          const heic = fs.filter(f => /\.(heic|heif)$/i.test(f.name) || /heic|heif/i.test(f.type));
          if (heic.length) CT.toast(L('HEIC ' + heic.length + '장은 건너뜁니다 (JPG로 내보내 주세요)', 'Skipping ' + heic.length + ' HEIC file(s) — export as JPG first'), 'err');
          files = files.concat(fs.filter(f => f.type.startsWith('image/') && !/\.(heic|heif)$/i.test(f.name)));
          picked();
        }
      }));
      CT.wireRanges(root);
      root.querySelector('#cfmt').addEventListener('change', () => {
        const jpg = root.querySelector('#cfmt').value === 'jpeg';
        root.querySelector('#cbgField').style.visibility = jpg ? 'visible' : 'hidden';
        root.querySelector('#cqField').hidden = root.querySelector('#cfmt').value === 'png';
      });
      root.querySelector('#cfmt').dispatchEvent(new Event('change'));

      function picked() {
        root.querySelector('#picked').innerHTML = files.map((f, i) =>
          '<div class="mini-row"><span class="idx">' + (i + 1) + '</span><span class="nm">' + CT.esc(f.name) + '</span>' +
          '<span class="dim">' + CT.bytes(f.size) + '</span><button class="btn xs ghost" data-del="' + i + '">' + CT.icon('x', 12) + '</button></div>').join('');
        root.querySelector('#picked').onclick = e => {
          const b = e.target.closest('[data-del]'); if (!b) return;
          files.splice(+b.dataset.del, 1); picked();
        };
        root.querySelector('#crun2').disabled = !files.length;
      }
      picked();

      root.querySelector('#crun2').addEventListener('click', async () => {
        const btn = root.querySelector('#crun2'); btn.disabled = true; const old = btn.innerHTML; btn.innerHTML = CT.t('processing');
        const fmt = root.querySelector('#cfmt').value;
        const bg = root.querySelector('#cbg').value;
        const q = +root.querySelector('#cquality2').value / 100;
        const out = [];
        try {
          for (const f of files) {
            const img = await CT.loadImage(f);
            const c = CT.newCanvas(img.width, img.height), ctx = c.getContext('2d');
            if (fmt === 'jpeg') { ctx.fillStyle = bg; ctx.fillRect(0, 0, c.width, c.height); }
            ctx.drawImage(img, 0, 0);
            const blob = await CT.canvasBlob(c, 'image/' + fmt, fmt === 'png' ? undefined : q);
            out.push({ name: CT.baseName(f.name) + '.' + (fmt === 'jpeg' ? 'jpg' : fmt), blob: blob, url: URL.createObjectURL(blob), note: CT.bytes(f.size) + ' → ' + CT.bytes(blob.size) });
            if (img._revoke) URL.revokeObjectURL(img._revoke);
          }
          results = out.concat(results);
          renderRes();
          CT.toast(L('변환 완료', 'Converted'));
          files = []; picked();
        } catch (e) { console.error(e); CT.toast(CT.t('error'), 'err'); }
        finally { btn.disabled = false; btn.innerHTML = old; }
      });
      function renderRes() {
        CT.fileList(root.querySelector('#cres2'), results, i => { URL.revokeObjectURL(results[i].url); results.splice(i, 1); renderRes(); });
        root.querySelector('#czip2').disabled = !results.length;
      }
      renderRes();
      root.querySelector('#czip2').addEventListener('click', async () => {
        const blob = await CT.zip(results.map(r => ({ name: r.name, blob: r.blob })));
        CT.download(blob, 'creatorkit_converted.zip');
      });
      root.querySelector('#cclear').addEventListener('click', () => {
        results.forEach(r => URL.revokeObjectURL(r.url)); results = []; files = []; picked(); renderRes();
      });
    }
  });
})();
