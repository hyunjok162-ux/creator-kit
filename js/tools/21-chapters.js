/* 21 — YouTube chapter formatter */
(function () {
  const L = CT.L;
  CT.register({
    id: 'chapters', cat: 'text', icon: 'list',
    title: { ko: '유튜브 타임스탬프(챕터) 포매터', en: 'YouTube Chapter Formatter' },
    desc: {
      ko: '대충 적은 타임스탬프 메모를 유튜브 설명란 챕터 형식으로. 시간순 정렬과 규칙 검사까지.',
      en: 'Turn messy timestamp notes into clean YouTube chapters — sorted, formatted and rule-checked.'
    },
    keywords: ['youtube', '유튜브', '챕터', 'chapter', '타임스탬프', 'timestamp', '설명란', 'description'],
    mount(root) {
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="chin">' + L('타임스탬프 메모', 'Timestamp notes') + '</label>' +
        '<textarea class="textarea mono" id="chin" rows="10" placeholder="00:00 인트로&#10;1:20 준비물&#10;03:45 촬영 시작&#10;7:10 편집 팁"></textarea></div>' +
        '<label class="switch"><input type="checkbox" id="cauto" checked><span class="track"></span>' + L('0:00 챕터가 없으면 자동 추가', 'Add a 0:00 chapter if missing') + '</label>' +
        '<div class="btn-row mt"><button class="btn primary" id="crun">' + CT.icon('wand', 15) + ' ' + L('챕터 정리', 'Format chapters') + '</button>' +
        '<button class="btn ghost" id="cclear">' + CT.t('clear') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('유튜브 규칙: 최소 3개, 첫 챕터는 0:00, 각 챕터 10초 이상. 통과해야 챕터가 활성화돼요.', 'YouTube rules: at least 3 chapters, first at 0:00, each 10s or longer.') + '</span></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('결과', 'Result') + '</div>' +
        '<div class="field"><textarea class="textarea mono" id="chout" rows="10" readonly></textarea></div>' +
        '<div class="btn-row"><button class="btn primary" id="ccopy">' + CT.icon('copy', 15) + ' ' + L('설명란에 붙여넣기', 'Copy for description') + '</button></div>' +
        '<div id="cwarn" class="mt"></div></div></div>';

      function parseTime(line) {
        // e.g. 00:00, 0:00, 01:20:30, also 1:20
        const m = line.match(/^\s*(?:(\d{1,2}):)?(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?/);
        if (!m) return null;
        let h = m[1] ? +m[1] : 0, mi = +m[2], s = +m[3];
        // if two groups: could be h:mm:ss or mm:ss
        let sec;
        if (m[1] !== undefined) sec = h * 3600 + mi * 60 + s;
        else sec = mi * 60 + s;
        let title = line.slice(m[0].length).replace(/^[\s\-–—:·|]+/, '').trim();
        return { sec: sec, title: title };
      }
      function fmt(sec) {
        const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.floor(sec % 60);
        return h ? h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') : m + ':' + String(s).padStart(2, '0');
      }
      function run() {
        const lines = root.querySelector('#chin').value.split('\n');
        const items = [];
        lines.forEach(line => {
          if (!line.trim()) return;
          const p = parseTime(line);
          if (p) items.push(p);
          else items.push({ sec: null, title: line.trim() });
        });
        const timed = items.filter(i => i.sec !== null).sort((a, b) => a.sec - b.sec);
        const untimed = items.filter(i => i.sec === null);
        // attach untimed lines as titles for entries without titles
        let ui = 0;
        timed.forEach(t => { if (!t.title && untimed[ui]) { t.title = untimed[ui].title; untimed.splice(ui, 1); } });
        const warned = [];
        if (!timed.length) {
          root.querySelector('#chout').value = '';
          root.querySelector('#cwarn').innerHTML = '<div class="notice">' + CT.icon('info', 15) + '<span>' + L('시간이 있는 줄이 없어요. “0:00 인트로”처럼 적어 주세요.', 'No timestamps found. Write lines like “0:00 Intro”.') + '</span></div>';
          return;
        }
        if (timed[0].sec > 0 && root.querySelector('#cauto').checked) {
          timed.unshift({ sec: 0, title: L('인트로', 'Intro') });
        }
        if (timed[0].sec !== 0) warned.push(L('첫 챕터가 0:00이 아니에요. 유튜브 챕터가 표시되지 않아요.', 'The first chapter is not 0:00 — YouTube will not show chapters.'));
        if (timed.length < 3) warned.push(L('챕터는 3개 이상이어야 해요.', 'YouTube needs at least three chapters.'));
        for (let i = 1; i < timed.length; i++) {
          if (timed[i].sec - timed[i - 1].sec < 10) {
            warned.push(L('“' + (timed[i].title || '무제') + '” 챕터가 10초보다 짧아요.', 'Chapter “' + (timed[i].title || 'untitled') + '” is shorter than 10 seconds.'));
            break;
          }
        }
        const text = timed.map(t => fmt(t.sec) + ' ' + (t.title || L('챕터', 'Chapter'))).join('\n');
        root.querySelector('#chout').value = text;
        root.querySelector('#cwarn').innerHTML = warned.length
          ? '<div class="notice">' + CT.icon('info', 15) + '<span>' + warned.join('<br>') + '</span></div>'
          : '<div class="notice good">' + CT.icon('check', 15) + '<span>' + L('유튜브 챕터 조건을 모두 통과했어요. 설명란에 붙여넣으면 끝!', 'All YouTube chapter rules pass. Paste it into your description.') + '</span></div>';
      }
      root.querySelector('#crun').addEventListener('click', run);
      root.querySelector('#chin').addEventListener('input', CT.debounce(run, 250));
      root.querySelector('#cclear').addEventListener('click', () => { root.querySelector('#chin').value = ''; run(); });
      root.querySelector('#ccopy').addEventListener('click', () => {
        const v = root.querySelector('#chout').value;
        if (!v) { CT.toast(CT.t('needInput'), 'err'); return; }
        CT.copy(v);
      });
      root.querySelector('#cauto').addEventListener('change', run);
      root.querySelector('#chin').value = CT.state.lang === 'en'
        ? '0:00 Intro\n1:20 What you need\n3:45 Start shooting\n7:10 Editing tips'
        : '00:00 인트로\n1:20 준비물\n03:45 촬영 시작\n7:10 편집 팁';
      run();
    }
  });
})();
