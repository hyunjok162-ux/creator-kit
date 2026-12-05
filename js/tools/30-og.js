/* 30 — OG meta tag & social share preview */
(function () {
  const L = CT.L;
  CT.register({
    id: 'og', cat: 'marketing', icon: 'share',
    title: { ko: 'OG 메타태그 · 공유 미리보기', en: 'OG Meta Tags & Share Preview' },
    desc: {
      ko: '블로그·사이트 링크를 카톡·X·스레드에서 어떻게 보여줄지 미리 확인하고, 붙여넣을 태그를 바로 복사하세요.',
      en: 'Preview how your link looks on KakaoTalk, X and Threads, then copy the exact meta tags to paste.'
    },
    keywords: ['og', '메타태그', 'meta', '공유', '미리보기', '카톡', 'open graph', 'seo', '블로그'],
    mount(root) {
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="ogtitle">' + L('제목', 'Title') + '</label><input class="input" id="ogtitle" value="' + L('릴스 편집, 3분이면 끝납니다', 'Edit Reels in three minutes') + '"></div>' +
        '<div class="field"><label for="ogdesc">' + L('설명', 'Description') + '</label><textarea class="textarea" id="ogdesc" rows="2">' + L('크리에이터를 위한 실전 툴 30종. 업로드 없이 브라우저에서 바로.', '30 real-world tools for creators — right in your browser, no uploads.') + '</textarea></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="ogurl">' + L('페이지 URL', 'Page URL') + '</label><input class="input mono" id="ogurl" value="https://creatorkit.app/"></div>' +
        '<div class="field"><label for="ogsite">' + L('사이트 이름', 'Site name') + '</label><input class="input" id="ogsite" value="CreatorKit"></div>' +
        '</div>' +
        '<div class="field"><label for="ogimage">' + L('이미지 URL (1200×630 권장)', 'Image URL (1200×630)') + '</label><input class="input mono" id="ogimage" placeholder="https://.../og.png"></div>' +
        '<div class="notice info">' + CT.icon('info', 15) + '<span>' + L('카카오톡은 이미지가 없으면 미리보기가 밋밋해져요. 1200×630 PNG/JPG를 함께 올리세요.', 'KakaoTalk looks flat without an image. Add a 1200×630 PNG/JPG.') + '</span></div>' +
        '<div class="field mt"><span class="field-label">' + L('메타태그', 'Meta tags') + '</span>' +
        '<textarea class="textarea mono" id="ogtags" rows="10" readonly spellcheck="false"></textarea></div>' +
        '<div class="btn-row"><button class="btn primary" id="ogcopy">' + CT.icon('copy', 15) + ' ' + L('태그 복사', 'Copy tags') + '</button>' +
        '<button class="btn soft" id="ogcounts"></button></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('공유 미리보기', 'Share preview') + '</div>' +
        '<div class="preview-tabs"><span>' + L('카카오톡', 'KakaoTalk') + '</span><span>X</span><span>Threads</span></div>' +
        '<div class="og-card kakao" id="ogkakao"></div>' +
        '<div class="og-card x mt" id="ogx"></div>' +
        '<div class="og-card mt" id="ogthreads"></div>' +
        '</div></div>';

      const g = id => root.querySelector('#' + id).value.trim();
      function domain() {
        try { return new URL(g('ogurl')).hostname.replace(/^www\./, ''); } catch (e) { return 'example.com'; }
      }
      function render() {
        const title = g('ogtitle'), desc = g('ogdesc'), img = g('ogimage'), site = g('ogsite'), dom = domain();
        const imgHTML = img
          ? '<img src="' + CT.esc(img) + '" alt="" onerror="this.style.display=\'none\';this.parentNode.classList.add(\'noimg\')">'
          : '<span>' + L('이미지 없음', 'No image') + '</span>';
        const card = (cls) => '<div class="img">' + imgHTML + '</div><div class="body"><span class="domain">' + CT.esc(dom) + '</span><div class="t">' + CT.esc(title) + '</div><div class="d">' + CT.esc(desc) + '</div></div>';
        root.querySelector('#ogkakao').innerHTML = card();
        root.querySelector('#ogx').innerHTML = card();
        root.querySelector('#ogthreads').innerHTML = card();
        const tags =
          '<meta property="og:type" content="website">\n' +
          '<meta property="og:title" content="' + CT.esc(title) + '">\n' +
          '<meta property="og:description" content="' + CT.esc(desc) + '">\n' +
          '<meta property="og:url" content="' + CT.esc(g('ogurl')) + '">\n' +
          (img ? '<meta property="og:image" content="' + CT.esc(img) + '">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n' : '') +
          '<meta property="og:site_name" content="' + CT.esc(site) + '">\n' +
          '<meta name="twitter:card" content="summary_large_image">\n' +
          '<meta name="twitter:title" content="' + CT.esc(title) + '">\n' +
          '<meta name="twitter:description" content="' + CT.esc(desc) + '">\n' +
          (img ? '<meta name="twitter:image" content="' + CT.esc(img) + '">' : '');
        root.querySelector('#ogtags').value = tags;
        const tl = Array.from(title).length, dl = Array.from(desc).length;
        const btn = root.querySelector('#ogcounts');
        btn.innerHTML = L('제목 ' + tl + '/60 · 설명 ' + dl + '/110', 'Title ' + tl + '/60 · Desc ' + dl + '/110');
        btn.className = 'btn soft ' + (tl > 60 || dl > 110 ? '' : '');
      }
      root.querySelectorAll('#ogtitle,#ogdesc,#ogurl,#ogsite,#ogimage').forEach(el => el.addEventListener('input', CT.debounce(render, 150)));
      root.querySelector('#ogcopy').addEventListener('click', () => CT.copy(root.querySelector('#ogtags').value));
      render();
    }
  });
})();
