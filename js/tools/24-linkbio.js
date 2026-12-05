/* 24 — Link in bio card builder */
(function () {
  const L = CT.L;
  CT.register({
    id: 'linkbio', cat: 'marketing', icon: 'user',
    title: { ko: '링크 인 바이오 카드 생성기', en: 'Link-in-Bio Card Builder' },
    desc: {
      ko: '내 링크를 모아 모바일 프로필 카드로. 미리보기 그대로 HTML 파일로 내려받아 어디든 올릴 수 있어요.',
      en: 'Bundle your links into a mobile profile card, preview it live, and export a ready-to-host HTML file.'
    },
    keywords: ['link in bio', '링크', '프로필', '카드', 'html', '인스타', '프로필링크', 'landing'],
    mount(root) {
      let links = [
        { label: L('최신 릴스 보기', 'Latest Reels'), url: 'https://instagram.com/' },
        { label: L('전자책 구매하기', 'Get the ebook'), url: 'https://example.com/ebook' }
      ];
      let color = '#8b5cf6';
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('이름', 'Name') + '</label><input class="input" id="lbname" value="Your Name"></div>' +
        '<div class="field"><label>' + L('아이디', 'Handle') + '</label><input class="input" id="lbhandle" value="@your_handle"></div>' +
        '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('한 줄 소개', 'One-line bio') + '</label><input class="input" id="lbbio" value="' + L('AI 숏폼 크리에이터 · 매일 한 편', 'AI shortform creator · one video a day') + '"></div>' +
        '<div class="field"><label>' + L('프로필 이모지', 'Avatar emoji') + '</label><input class="input" id="lbemoji" value="🌿" maxlength="4"></div>' +
        '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('강조 색', 'Accent color') + '</label><input type="color" id="lbcolor" value="' + color + '"></div>' +
        '<div class="field" style="justify-content:flex-end"><button class="btn soft" id="lbadd">' + CT.icon('plus', 14) + ' ' + L('링크 추가', 'Add link') + '</button></div>' +
        '</div>' +
        '<div class="field"><span class="field-label">' + L('링크 목록', 'Links') + '</span><div id="lblinks" class="stack" style="gap:8px"></div></div>' +
        '<div class="btn-row"><button class="btn primary" id="lbhtml">' + CT.icon('download', 15) + ' ' + L('HTML 내려받기', 'Download HTML') + '</button>' +
        '<button class="btn soft" id="lbcopyhtml">' + CT.icon('copy', 15) + ' ' + L('HTML 복사', 'Copy HTML') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('내려받은 파일을 GitHub Pages·Netlify·Vercel 어디든 올리면 바로 링크로 쓸 수 있어요.', 'Host the exported file on GitHub Pages, Netlify or Vercel and it is instantly a live link.') + '</span></div>' +
        '</div>' +
        '<div><div class="phone"><div class="notch"></div><div class="screen" id="lbscreen"></div></div></div></div>';

      function renderLinks() {
        root.querySelector('#lblinks').innerHTML = links.map((l, i) =>
          '<div class="link-row"><span class="idx">' + (i + 1) + '</span>' +
          '<input class="input" data-l="' + i + '" data-k="label" value="' + CT.esc(l.label) + '" placeholder="' + L('버튼 이름', 'Button label') + '">' +
          '<input class="input mono" data-l="' + i + '" data-k="url" value="' + CT.esc(l.url) + '" placeholder="https://">' +
          '<button class="btn xs ghost" data-up="' + i + '">↑</button><button class="btn xs ghost" data-dn="' + i + '">↓</button>' +
          '<button class="btn xs ghost" data-rm="' + i + '">' + CT.icon('x', 11) + '</button></div>').join('') ||
          '<div class="muted small">' + L('링크를 추가해 주세요.', 'Add a link.') + '</div>';
        root.querySelector('#lblinks').onchange = e => {
          const inp = e.target.closest('input[data-l]');
          if (!inp) return;
          links[+inp.dataset.l][inp.dataset.k] = inp.value;
          renderPreview();
        };
        root.querySelector('#lblinks').onclick = e => {
          const up = e.target.closest('[data-up]'), dn = e.target.closest('[data-dn]'), rm = e.target.closest('[data-rm]');
          if (up) { const i = +up.dataset.up; if (i > 0) { [links[i - 1], links[i]] = [links[i], links[i - 1]]; renderLinks(); renderPreview(); } }
          else if (dn) { const i = +dn.dataset.dn; if (i < links.length - 1) { [links[i], links[i + 1]] = [links[i + 1], links[i]]; renderLinks(); renderPreview(); } }
          else if (rm) { links.splice(+rm.dataset.rm, 1); renderLinks(); renderPreview(); }
        };
      }
      function vals() {
        return {
          name: root.querySelector('#lbname').value,
          handle: root.querySelector('#lbhandle').value,
          bio: root.querySelector('#lbbio').value,
          emoji: root.querySelector('#lbemoji').value || '✨',
          color: root.querySelector('#lbcolor').value
        };
      }
      function renderPreview() {
        const v = vals();
        root.querySelector('#lbscreen').innerHTML =
          '<div class="bio-card" style="--acc:' + v.color + '">' +
          '<div class="bio-av">' + CT.esc(v.emoji) + '</div>' +
          '<div class="bio-name">' + CT.esc(v.name) + '</div>' +
          '<div class="bio-handle">' + CT.esc(v.handle) + '</div>' +
          '<div class="bio-desc">' + CT.esc(v.bio) + '</div>' +
          links.map(l => '<a class="bio-btn" href="' + CT.esc(l.url) + '" target="_blank" rel="noopener">' + CT.esc(l.label) + '</a>').join('') +
          '<div class="bio-foot">CreatorKit</div></div>';
      }
      root.querySelectorAll('#lbname,#lbhandle,#lbbio,#lbemoji,#lbcolor').forEach(el => {
        el.addEventListener('input', renderPreview);
      });
      root.querySelector('#lbadd').addEventListener('click', () => {
        links.push({ label: L('새 링크', 'New link'), url: 'https://' });
        renderLinks(); renderPreview();
      });

      function exportHTML() {
        const v = vals();
        const btn = links.map(l =>
          '      <a class="btn" href="' + CT.esc(l.url) + '" target="_blank" rel="noopener">' + CT.esc(l.label) + '</a>').join('\n');
        return '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
          '<title>' + CT.esc(v.name) + ' · Links</title>\n<style>\n' +
          ':root{--acc:' + v.color + '}\n*{box-sizing:border-box}\nbody{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0d12;color:#fff;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Apple SD Gothic Neo","Malgun Gothic",sans-serif;padding:28px 18px}\n' +
          '.card{width:100%;max-width:380px;text-align:center}\n' +
          '.av{width:92px;height:92px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;font-size:42px;background:var(--acc);box-shadow:0 16px 40px -14px var(--acc)}\n' +
          'h1{font-size:22px;margin:0 0 4px;letter-spacing:-.02em}\n.handle{color:#9aa3b2;font-size:13px;margin-bottom:12px}\n' +
          '.desc{color:#c3cad8;font-size:14px;line-height:1.6;margin:0 0 24px}\n' +
          '.btn{display:block;padding:15px 18px;margin-bottom:10px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#fff;text-decoration:none;font-weight:700;font-size:14.5px;transition:.18s}\n' +
          '.btn:hover{background:var(--acc);border-color:transparent;transform:translateY(-2px)}\n' +
          '.foot{margin-top:26px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#5b6474}\n' +
          '</style>\n</head>\n<body>\n  <main class="card">\n    <div class="av">' + CT.esc(v.emoji) + '</div>\n    <h1>' + CT.esc(v.name) + '</h1>\n' +
          '    <div class="handle">' + CT.esc(v.handle) + '</div>\n    <p class="desc">' + CT.esc(v.bio) + '</p>\n' + btn + '\n' +
          '    <div class="foot">CreatorKit</div>\n  </main>\n</body>\n</html>\n';
      }
      root.querySelector('#lbhtml').addEventListener('click', () => {
        CT.download(new Blob([exportHTML()], { type: 'text/html;charset=utf-8' }), 'linkinbio.html');
        CT.toast(L('HTML 파일을 저장했어요', 'HTML downloaded'));
      });
      root.querySelector('#lbcopyhtml').addEventListener('click', () => CT.copy(exportHTML()));
      renderLinks(); renderPreview();
    }
  });
})();
