/* 17 — Platform character & hashtag counter */
(function () {
  const L = CT.L;
  const LIMITS = [
    { id: 'ig', name: 'Instagram', label: ['캡션', 'Caption'], limit: 2200, note: ['해시태그 30개까지', 'up to 30 hashtags'] },
    { id: 'threads', name: 'Threads', label: ['게시물', 'Post'], limit: 500, note: ['한 게시물 기준', 'per post'] },
    { id: 'tiktok', name: 'TikTok', label: ['캡션', 'Caption'], limit: 2200, note: ['해시태그 포함', 'hashtags included'] },
    { id: 'ytTitle', name: 'YouTube', label: ['제목', 'Title'], limit: 100, note: ['검색 노출에 중요', 'matters for search'] },
    { id: 'ytDesc', name: 'YouTube', label: ['설명', 'Description'], limit: 5000, note: ['링크·챕터 포함', 'links & chapters'] },
    { id: 'x', name: 'X', label: ['게시물', 'Post'], limit: 280, note: ['URL은 23자로 계산', 'URLs count as 23'] }
  ];
  const tr = (pair) => L(pair[0], pair[1]);
  CT.register({
    id: 'counter', cat: 'text', icon: 'hash',
    title: { ko: 'SNS 플랫폼별 글자수·해시태그 카운터', en: 'Platform Character & Hashtag Counter' },
    desc: {
      ko: '인스타·스레드·틱톡·유튜브·X 제한을 한눈에. 넘치면 빨갛게 알려주고 해시태그 개수까지 세어 줍니다.',
      en: 'See Instagram, Threads, TikTok, YouTube and X limits at a glance — with over-limit warnings and hashtag counts.'
    },
    keywords: ['글자수', 'character', 'counter', '해시태그', 'hashtag', '인스타', 'threads', 'x', '유튜브', '제한'],
    mount(root) {
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="ctext">' + L('캡션·설명 붙여넣기', 'Paste your caption') + '</label>' +
        '<textarea class="textarea" id="ctext" rows="14" placeholder="' + L('여기에 쓰거나 붙여넣으면 실시간으로 세어 드려요.', 'Type or paste here — counts update live.') + '"></textarea></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('X는 링크를 23자로, 이모지를 2자로 계산해요. 플랫폼 정책은 바뀔 수 있으니 참고용으로 봐 주세요.', 'X counts links as 23 and emoji as 2. Platform rules change — use this as a guide.') + '</span></div>' +
        '</div>' +
        '<div><div class="stat-grid" id="cstats"></div>' +
        '<div class="section-label">' + L('플랫폼별 제한', 'Platform limits') + '</div>' +
        '<div class="limit-list" id="climits"></div></div></div>';

      const ta = root.querySelector('#ctext');

      function analyze(text) {
        const chars = Array.from(text).length;
        const noSpace = Array.from(text.replace(/\s/g, '')).length;
        const words = (text.trim().match(/[\p{L}\p{N}]+/gu) || []).length;
        const lines = text ? text.split('\n').length : 0;
        const tags = (text.match(/#[\p{L}\p{N}_]+/gu) || []).length;
        const mentions = (text.match(/@[\w.]+/g) || []).length;
        const links = (text.match(/https?:\/\/\S+/g) || []).length;
        const xText = text.replace(/https?:\/\/\S+/g, 'x'.repeat(23));
        const xLen = Array.from(xText.replace(/\p{Extended_Pictographic}/gu, 'xx')).length;
        return { chars, noSpace, words, lines, tags, mentions, links, xLen };
      }
      function render() {
        const text = ta.value;
        const a = analyze(text);
        root.querySelector('#cstats').innerHTML = [
          [L('전체 글자', 'Characters'), a.chars],
          [L('공백 제외', 'No spaces'), a.noSpace],
          [L('단어', 'Words'), a.words],
          [L('줄', 'Lines'), a.lines],
          [L('해시태그', 'Hashtags'), a.tags],
          [L('멘션', 'Mentions'), a.mentions]
        ].map(s => '<div class="stat-tile"><div class="k">' + s[0] + '</div><div class="v">' + s[1].toLocaleString() + '</div></div>').join('');
        root.querySelector('#climits').innerHTML = LIMITS.map(p => {
          const n = p.id === 'x' ? a.xLen : a.chars;
          const ratio = n / p.limit;
          const cls = ratio > 1 ? 'over' : ratio > 0.9 ? 'warn' : '';
          return '<div class="limit-card" data-p="' + p.id + '">' +
            '<div class="lc-top"><span class="lc-name">' + p.name + ' <small>' + tr(p.label) + '</small></span>' +
            '<span class="lc-count ' + (ratio > 1 ? 'over' : '') + '">' + n.toLocaleString() + ' <span>/ ' + p.limit.toLocaleString() + '</span></span></div>' +
            '<div class="limit-bar ' + cls + '"><span style="width:' + Math.min(100, ratio * 100) + '%"></span></div>' +
            '<div class="lc-note">' + (ratio > 1 ? L('⚠ ' + (n - p.limit).toLocaleString() + '자 초과', '⚠ ' + (n - p.limit) + ' over') : tr(p.note)) + '</div>' +
            (p.id === 'ig' ? '<div class="lc-tags ' + (a.tags > 30 ? 'over' : '') + '">' + L('해시태그 ', 'Hashtags ') + a.tags + ' / 30</div>' : '') +
            '</div>';
        }).join('');
      }
      ta.addEventListener('input', render);
      render();
    }
  });
})();
