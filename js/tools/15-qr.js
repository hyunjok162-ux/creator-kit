/* 15 — QR code generator */
(function () {
  const L = CT.L;
  CT.register({
    id: 'qr', cat: 'etc', icon: 'qr',
    title: { ko: '무료 QR코드 생성기', en: 'Free QR Code Generator' },
    desc: {
      ko: '링크·글·연락처를 QR로. 색과 크기를 바꾸고 PNG·SVG로 바로 저장하세요. 만료도, 워터마크도 없어요.',
      en: 'Turn a link or text into a QR code. Custom colors and size, saved as PNG or SVG — no expiry, no watermark.'
    },
    keywords: ['qr', '큐알', 'qr코드', 'link', '링크', 'svg', 'png', '주소'],
    mount(root) {
      let last = null;
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="qtext">' + L('내용 (링크 또는 글)', 'Content (link or text)') + '</label>' +
        '<textarea class="textarea" id="qtext" rows="3" placeholder="https://example.com">https://creatorkit.app</textarea></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="qsize">' + L('크기', 'Size') + '</label><select class="select" id="qsize"><option value="256">256px</option><option value="512" selected>512px</option><option value="1024">1024px</option><option value="2048">2048px</option></select></div>' +
        '<div class="field"><label for="qecc">' + L('오류 복원', 'Error correction') + '</label><select class="select" id="qecc"><option value="L">L · 7%</option><option value="M" selected>M · 15%</option><option value="Q">Q · 25%</option><option value="H">H · 30%</option></select></div>' +
        '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="qfg">' + L('코드 색', 'Code color') + '</label><input type="color" id="qfg" value="#0b0d12"></div>' +
        '<div class="field"><label for="qbg">' + L('배경 색', 'Background') + '</label><input type="color" id="qbg" value="#ffffff"></div>' +
        '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="qstyle">' + L('모양', 'Style') + '</label><select class="select" id="qstyle"><option value="square">' + L('사각형', 'Squares') + '</option><option value="dots">' + L('동그라미', 'Dots') + '</option></select></div>' +
        '<div class="field">' + CT.range({ id: 'qmargin', label: L('여백', 'Quiet zone'), min: 0, max: 6, step: 1, value: 2 }) + '</div>' +
        '</div>' +
        '<label class="switch"><input type="checkbox" id="qtrans"><span class="track"></span>' + L('투명 배경 (PNG)', 'Transparent background (PNG)') + '</label>' +
        '<div class="btn-row mt"><button class="btn primary" id="qpng">' + CT.icon('download', 15) + ' PNG</button>' +
        '<button class="btn soft" id="qsvg">' + CT.icon('download', 15) + ' SVG</button></div>' +
        '<div id="qerr" class="notice mt" hidden></div>' +
        '</div>' +
        '<div><div class="canvas-wrap" id="qstage" style="min-height:320px"></div><div class="muted small center mt" id="qinfo"></div></div></div>';

      const canvas = null;
      CT.wireRanges(root);

      function build() {
        const text = root.querySelector('#qtext').value;
        const size = +root.querySelector('#qsize').value;
        const ecc = root.querySelector('#qecc').value;
        const margin = +root.querySelector('#qmargin').value;
        const style = root.querySelector('#qstyle').value;
        const fg = root.querySelector('#qfg').value;
        const bg = root.querySelector('#qbg').value;
        const trans = root.querySelector('#qtrans').checked;
        if (!text.trim()) {
          root.querySelector('#qstage').innerHTML = '<span class="muted small">' + L('내용을 입력하면 QR이 만들어져요', 'Type something to generate a QR') + '</span>';
          root.querySelector('#qinfo').textContent = '';
          last = null;
          return;
        }
        let qr;
        try {
          qr = qrcode(0, ecc);
          qr.addData(text, 'Byte');
          qr.make();
        } catch (e) {
          root.querySelector('#qerr').hidden = false;
          root.querySelector('#qerr').innerHTML = CT.icon('info', 15) + '<span>' + L('내용이 너무 길어 QR로 만들 수 없어요. 조금 줄이거나 오류 복원을 L로 낮춰 보세요.', 'That is too much data for one QR. Shorten it or lower error correction to L.') + '</span>';
          root.querySelector('#qstage').innerHTML = '';
          root.querySelector('#qinfo').textContent = '';
          last = null;
          return;
        }
        root.querySelector('#qerr').hidden = true;
        const count = qr.getModuleCount();
        const total = count + margin * 2;
        const c = CT.newCanvas(size, size);
        const ctx = c.getContext('2d');
        if (!trans) { ctx.fillStyle = bg; ctx.fillRect(0, 0, size, size); }
        const cell = size / total;
        ctx.fillStyle = fg;
        for (let y = 0; y < count; y++) {
          for (let x = 0; x < count; x++) {
            if (!qr.isDark(y, x)) continue;
            const px = (x + margin) * cell, py = (y + margin) * cell;
            if (style === 'dots') {
              ctx.beginPath(); ctx.arc(px + cell / 2, py + cell / 2, cell * 0.46, 0, Math.PI * 2); ctx.fill();
            } else {
              ctx.fillRect(px - 0.2, py - 0.2, cell + 0.4, cell + 0.4);
            }
          }
        }
        const stage = root.querySelector('#qstage');
        stage.innerHTML = ''; stage.appendChild(c);
        c.style.maxWidth = '300px'; c.style.width = '100%';
        root.querySelector('#qinfo').textContent = total + '×' + total + ' modules · ' + size + 'px · ' + ecc;
        last = { qr: qr, count: count, margin: margin, size: size, fg: fg, bg: bg, trans: trans, style: style };
      }
      const rebuild = CT.debounce(build, 160);
      root.querySelectorAll('#qtext,#qsize,#qecc,#qfg,#qbg,#qstyle,#qmargin,#qtrans').forEach(el => {
        el.addEventListener('input', rebuild); el.addEventListener('change', rebuild);
      });
      root.querySelector('#qmargin').addEventListener('input', build);

      root.querySelector('#qpng').addEventListener('click', () => {
        if (!last) return;
        const stage = root.querySelector('#qstage');
        const cv = stage.querySelector('canvas'); if (!cv) return;
        cv.toBlob(b => { CT.download(b, 'qrcode.png'); CT.toast(L('PNG 저장 완료', 'PNG saved')); }, 'image/png');
      });
      root.querySelector('#qsvg').addEventListener('click', () => {
        if (!last) return;
        const { qr, count, margin, fg, bg, trans, style } = last;
        const total = count + margin * 2;
        let d = '';
        for (let y = 0; y < count; y++) for (let x = 0; x < count; x++) {
          if (!qr.isDark(y, x)) continue;
          const px = x + margin, py = y + margin;
          if (style === 'dots') d += 'M' + (px + 0.5) + ' ' + py + 'a.5.5 0 1 0 0 1zm0 0a.5.5 0 1 0 0-1z';
          else d += 'M' + px + ' ' + py + 'h1v1h-1z';
        }
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" width="' + last.size + '" height="' + last.size + '" shape-rendering="crispEdges">' +
          (trans ? '' : '<rect width="' + total + '" height="' + total + '" fill="' + bg + '"/>') +
          '<path fill="' + fg + '" d="' + d + '"/></svg>';
        CT.download(new Blob([svg], { type: 'image/svg+xml' }), 'qrcode.svg');
        CT.toast(L('SVG 저장 완료', 'SVG saved'));
      });
      build();
    }
  });
})();
