/* 05 — Instagram 3-column feed grid preview */
(function () {
  const L = CT.L;
  CT.register({
    id: 'grid', cat: 'image', icon: 'grid',
    title: { ko: '인스타 피드 3열 그리드 미리보기', en: 'Instagram Feed Grid Preview' },
    desc: {
      ko: '사진 여러 장을 올려 내 피드가 어떻게 보일지 미리 배치해 보세요. 순서 바꾸기, 삭제, 이미지로 저장까지.',
      en: 'Arrange photos to see how your feed will look. Reorder, remove, and export the grid as one image.'
    },
    keywords: ['instagram', '인스타', '피드', 'grid', '그리드', '9칸', 'preview', '미리보기'],
    mount(root) {
      let items = [];
      root.innerHTML =
        '<div class="split aside">' +
        '<div><div id="dropWrap" class="mb"></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('계정 이름', 'Display name') + '</label><input class="input" id="gname" value="Your Name"></div>' +
        '<div class="field"><label>' + L('아이디', 'Handle') + '</label><input class="input" id="ghandle" value="@your_handle"></div>' +
        '</div>' +
        '<div class="inline" style="gap:18px">' +
        '<label class="switch"><input type="checkbox" id="g45"><span class="track"></span>' + L('4:5 비율로 보기', '4:5 ratio') + '</label>' +
        '<label class="switch"><input type="checkbox" id="ghead" checked><span class="track"></span>' + L('프로필 헤더 포함 저장', 'Include header in export') + '</label>' +
        '</div>' +
        '<div class="btn-row mt">' +
        '<button class="btn primary" id="gsave" disabled>' + CT.icon('download', 15) + ' ' + L('그리드 PNG 저장', 'Save grid PNG') + '</button>' +
        '<button class="btn ghost" id="gclear">' + L('초기화', 'Reset') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('카드 순서는 드래그하거나 ← → 버튼으로 바꿀 수 있어요. 최신 글이 왼쪽 위예요.', 'Drag a tile or use ← → to reorder. Newest post sits top-left.') + '</span></div>' +
        '</div>' +
        '<div><div class="phone"><div class="notch"></div><div class="screen" id="screen"></div></div></div></div>';

      root.querySelector('#dropWrap').appendChild(CT.fileZone({
        multiple: true, accept: 'image/*', title: L('사진 여러 장 끌어다 놓기', 'Drop photos here'),
        onFiles: async fs => {
          for (const f of fs.filter(x => x.type.startsWith('image/'))) {
            if (items.length >= 30) break;
            try { const img = await CT.loadImage(f); items.push({ img: img, url: img._revoke, name: f.name }); } catch (e) {}
          }
          render();
        }
      }));

      function tileHTML(it, i, cls) {
        return '<div class="' + cls + '" data-i="' + i + '" draggable="true">' +
          '<img src="' + it.url + '" alt="" draggable="false">' +
          (cls === 'gtile' ?
            '<div class="gops"><button data-up="' + i + '" aria-label="left">←</button><button data-down="' + i + '" aria-label="right">→</button><button data-rm="' + i + '" aria-label="remove">×</button></div>' : '') +
          '</div>';
      }
      function render() {
        const screen = root.querySelector('#screen');
        const ratio = root.querySelector('#g45').checked ? '4 / 5' : '1 / 1';
        screen.innerHTML =
          '<div class="ig-head"><div class="ig-av">' + CT.esc((root.querySelector('#gname').value || 'Y')[0]) + '</div>' +
          '<div class="ig-info"><b>' + CT.esc(root.querySelector('#ghandle').value || '@your_handle') + '</b>' +
          '<span>' + CT.esc(root.querySelector('#gname').value || '') + ' · ' + L('게시물 ' + Math.max(items.length, 9) + '개', Math.max(items.length, 9) + ' posts') + '</span></div></div>' +
          '<div class="ig-grid" style="--ar:' + ratio + '">' +
          items.map((it, i) => tileHTML(it, i, 'gtile')).join('') +
          (items.length === 0 ? '<div class="ig-empty">' + L('사진을 넣으면 여기에 3열로 배치돼요', 'Photos will appear here in 3 columns') + '</div>' : '') +
          '</div>';
        root.querySelector('#gsave').disabled = !items.length;
        screen.onclick = e => {
          const up = e.target.closest('[data-up]'), dn = e.target.closest('[data-down]'), rm = e.target.closest('[data-rm]');
          if (up) { const i = +up.dataset.up; if (i > 0) { [items[i - 1], items[i]] = [items[i], items[i - 1]]; render(); } }
          else if (dn) { const i = +dn.dataset.down; if (i < items.length - 1) { [items[i + 1], items[i]] = [items[i], items[i + 1]]; render(); } }
          else if (rm) { items.splice(+rm.dataset.rm, 1); render(); }
        };
        let dragFrom = null;
        screen.querySelectorAll('.gtile').forEach(el => {
          el.addEventListener('dragstart', e => { dragFrom = +el.dataset.i; e.dataTransfer.effectAllowed = 'move'; });
          el.addEventListener('dragover', e => { e.preventDefault(); el.style.outline = '2px solid var(--accent)'; });
          el.addEventListener('dragleave', () => { el.style.outline = ''; });
          el.addEventListener('drop', e => {
            e.preventDefault(); el.style.outline = '';
            const to = +el.dataset.i;
            if (dragFrom == null || dragFrom === to) return;
            const moved = items.splice(dragFrom, 1)[0]; items.splice(to, 0, moved); render();
          });
        });
      }
      ['#gname', '#ghandle'].forEach(s => root.querySelector(s).addEventListener('input', render));
      root.querySelector('#g45').addEventListener('change', render);

      root.querySelector('#gsave').addEventListener('click', async () => {
        if (!items.length) return;
        const withHead = root.querySelector('#ghead').checked;
        const ratio45 = root.querySelector('#g45').checked;
        const cell = 450, gap = 4, cols = 3;
        const headH = withHead ? 190 : 0;
        const rows = Math.ceil(items.length / cols);
        const cellH = ratio45 ? 562 : 450;
        const W = cols * cell + gap * 2;
        const H = headH + rows * cellH + gap * (rows - 1);
        const c = CT.newCanvas(W, H), ctx = c.getContext('2d');
        const light = (document.documentElement.dataset.theme || 'dark') === 'light';
        ctx.fillStyle = light ? '#fff' : '#0a0c11'; ctx.fillRect(0, 0, W, H);
        if (withHead) {
          const name = root.querySelector('#gname').value || 'Y';
          const handle = root.querySelector('#ghandle').value || '@your_handle';
          ctx.fillStyle = light ? '#111' : '#fff';
          ctx.font = '700 34px system-ui, sans-serif';
          ctx.fillText(handle, 150, 74);
          ctx.fillStyle = light ? '#666' : 'rgba(255,255,255,.6)';
          ctx.font = '500 24px system-ui, sans-serif';
          ctx.fillText(name, 150, 112);
          ctx.beginPath(); ctx.arc(78, 82, 46, 0, 7);
          const g = ctx.createLinearGradient(32, 36, 124, 128); g.addColorStop(0, '#8b5cf6'); g.addColorStop(1, '#22d3ee');
          ctx.fillStyle = g; ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 40px system-ui,sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(name[0].toUpperCase(), 78, 96); ctx.textAlign = 'left';
        }
        items.slice(0, cols * rows).forEach((it, i) => {
          const x = (i % cols) * (cell + gap), y = headH + Math.floor(i / cols) * (cellH + gap);
          ctx.save(); ctx.beginPath(); ctx.rect(x, y, cell, cellH); ctx.clip();
          CT.drawCover(ctx, it.img, x, y, cell, cellH);
          ctx.restore();
        });
        const blob = await CT.canvasBlob(c, 'image/png');
        CT.download(blob, 'feed_grid.png');
        CT.toast(L('그리드를 저장했어요', 'Grid saved'));
      });
      root.querySelector('#gclear').addEventListener('click', () => {
        items.forEach(it => { if (it.url) URL.revokeObjectURL(it.url); });
        items = []; render();
      });
      render();
    }
  });
})();
