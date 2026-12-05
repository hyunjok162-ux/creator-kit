/* 19 — Script read time & shot calculator */
(function () {
  const L = CT.L;
  CT.register({
    id: 'timing', cat: 'text', icon: 'clock',
    title: { ko: '대본 읽기 시간 · 숏폼 컷 계산기', en: 'Script Timing & Shot Calculator' },
    desc: {
      ko: '대본을 붙여넣으면 느림·보통·빠름 속도별 영상 길이를 계산해요. 필요한 컷 수까지 알려 드립니다.',
      en: 'Paste a script to get its runtime at slow, normal and fast pace — plus how many cuts your shortform edit needs.'
    },
    keywords: ['대본', 'script', 'timing', '읽기 시간', '초', '컷', 'shorts', '릴스', '나레이션', 'voiceover'],
    mount(root) {
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="tscript">' + L('대본 붙여넣기', 'Paste your script') + '</label>' +
        '<textarea class="textarea" id="tscript" rows="12" placeholder="' + L('안녕하세요, 오늘은 3분 만에 끝내는 릴스 편집법을 알려드릴게요…', 'Hey guys, today I am showing you a Reels edit you can finish in three minutes…') + '"></textarea></div>' +
        '<div class="stat-grid" id="tstats"></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('한국어는 분당 330자, 영어는 분당 150단어를 표준으로 계산해요.', 'Korean uses 330 characters/min, English 150 words/min as the baseline.') + '</span></div>' +
        '</div>' +
        '<div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="tspeed">' + L('추천 기준', 'Recommendation') + '</label><select class="select" id="tspeed">' +
        '<option value="normal">' + L('보통', 'Normal') + '</option><option value="slow">' + L('느림', 'Slow') + '</option><option value="fast">' + L('빠름', 'Fast') + '</option></select></div>' +
        '<div class="field">' + CT.range({ id: 'tshot', label: L('평균 컷 길이', 'Avg. shot length'), min: 1.5, max: 6, step: 0.1, value: 2.8, attr: 'data-suffix="s"' }) + '</div>' +
        '</div>' +
        '<div class="section-label">' + L('예상 길이', 'Estimated runtime') + '</div>' +
        '<div class="timing-cards" id="tcards"></div>' +
        '<div class="section-label">' + L('숏폼 컷 플랜', 'Shot plan') + '</div><div id="tcuts" class="cut-plan"></div></div></div>';

      const ta = root.querySelector('#tscript');
      CT.wireRanges(root);

      function units(text) {
        const ko = (text.match(/[\uAC00-\uD7A3]/g) || []).length;
        const latin = (text.match(/[A-Za-z]+/g) || []).length;
        const koShare = ko / Math.max(1, ko + latin * 2);
        if (koShare >= 0.4) {
          const syllables = (text.replace(/\s/g, '').match(/[\uAC00-\uD7A3]/g) || []).length;
          return { lang: 'ko', n: syllables, unit: L('자', 'syllables') };
        }
        return { lang: 'en', n: (text.trim().match(/[A-Za-z'’-]+/g) || []).length, unit: L('단어', 'words') };
      }
      const RATES = { ko: { slow: 260, normal: 330, fast: 400 }, en: { slow: 110, normal: 150, fast: 190 } };

      function render() {
        const text = ta.value.trim();
        const u = units(text);
        const speeds = [
          { k: 'slow', label: L('느림 · 차분하게', 'Slow · calm') },
          { k: 'normal', label: L('보통 · 기본', 'Normal · default') },
          { k: 'fast', label: L('빠름 · 숏폼 텐션', 'Fast · shortform energy') }
        ];
        const rate = RATES[u.lang];
        const rec = root.querySelector('#tspeed').value;
        const shot = +root.querySelector('#tshot').value;
        root.querySelector('#tstats').innerHTML = [
          [L('감지 언어', 'Detected'), u.lang === 'ko' ? L('한국어', 'Korean') : 'English'],
          [u.unit, u.n.toLocaleString()],
          [L('문장', 'Sentences'), text ? (text.match(/[.!?。？！]\s|[.!?。？！]$/g) || []).length || 1 : 0]
        ].map(s => '<div class="stat-tile"><div class="k">' + s[0] + '</div><div class="v">' + s[1] + '</div></div>').join('');

        root.querySelector('#tcards').innerHTML = speeds.map(sp => {
          const mins = u.n / rate[sp.k];
          const sec = mins * 60;
          const cuts = Math.max(1, Math.ceil(sec / shot));
          return '<div class="timing-card' + (sp.k === rec ? ' rec' : '') + '">' +
            '<div class="tc-head"><span>' + sp.label + '</span>' + (sp.k === rec ? '<span class="pill ok">' + L('추천', 'Picked') + '</span>' : '') + '</div>' +
            '<div class="tc-time">' + (mins >= 1 ? Math.floor(mins) + '<small>m</small> ' + Math.round(sec % 60) + '<small>s</small>' : Math.round(sec) + '<small>s</small>') + '</div>' +
            '<div class="tc-sub">' + L(Math.round(rate[sp.k]) + (u.lang === 'ko' ? '자/분' : '단어/분'), Math.round(rate[sp.k]) + (u.lang === 'ko' ? ' chars/min' : ' wpm')) + ' · ' + cuts + L('컷', ' cuts') + '</div>' +
            '<div class="tc-secs">' + L('15초 ', '15s ') + Math.ceil(15 / shot) + L('컷 · 30초 ', '· 30s ') + Math.ceil(30 / shot) + L('컷 · 60초 ', '· 60s ') + Math.ceil(60 / shot) + L('컷', ' cuts') + '</div>' +
            '</div>';
        }).join('');

        const pick = speeds.find(s => s.k === rec);
        const sec = u.n / rate[rec] * 60;
        const cuts = Math.max(1, Math.ceil(sec / shot));
        const beats = Math.max(1, Math.round(sec / shot));
        root.querySelector('#tcuts').innerHTML = u.n === 0
          ? '<div class="muted small">' + L('대본을 넣으면 컷 플랜이 나와요.', 'Add a script to see a shot plan.') + '</div>'
          : '<div class="cut-hero"><b>' + Math.max(1, Math.round(sec)) + '</b><span>' + L('초 · 약 ', 's · about ') + cuts + L('컷', ' cuts') + '</span></div>' +
          '<div class="cut-track">' + Array.from({ length: Math.min(12, cuts) }).map((_, i) =>
            '<span style="width:' + (100 / Math.min(12, cuts)) + '%">' + (i + 1) + '</span>').join('') + '</div>' +
          '<div class="muted small mt">' + L('평균 ' + shot.toFixed(1) + '초마다 장면을 바꾸면 ' + pick.label + ' 기준 약 ' + beats + '컷이에요. 첫 3초에 훅을 넣으세요.', 'Switching scenes every ' + shot.toFixed(1) + 's gives about ' + beats + ' cuts at ' + pick.label + '. Put the hook in the first 3 seconds.') + '</div>';
      }
      ta.addEventListener('input', render);
      root.querySelector('#tspeed').addEventListener('change', render);
      root.querySelector('#tshot').addEventListener('input', render);
      render();
    }
  });
})();
