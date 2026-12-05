/* 29 — Random raffle draw */
(function () {
  const L = CT.L;
  CT.register({
    id: 'raffle', cat: 'etc', icon: 'star',
    title: { ko: '랜덤 경품 · 댓글 추첨기', en: 'Random Prize Draw' },
    desc: {
      ko: '참여자 명단을 붙여넣으면 중복을 걸러 공정하게 추첨해요. 결과는 복사해서 바로 공지하면 끝.',
      en: 'Paste your entry list, remove duplicates and draw fairly. Copy the winners straight into your announcement.'
    },
    keywords: ['추첨', 'raffle', '경품', '당첨', '댓글', 'random', '랜덤', '이벤트'],
    mount(root) {
      let winners = [], spinning = false;
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><label for="rnames">' + L('참여자 명단', 'Entrants') + '</label>' +
        '<textarea class="textarea" id="rnames" rows="10" placeholder="' + L('한 줄에 한 명씩, 또는 쉼표로 구분\n@user1\n@user2\n@user3', 'One per line, or comma separated\n@user1\n@user2\n@user3') + '"></textarea></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('뽑을 인원', 'Winners') + '</label><input class="input" id="rcount" type="number" min="1" max="50" value="1"></div>' +
        '<div class="field" style="justify-content:flex-end"><label class="switch"><input type="checkbox" id="rdedupe" checked><span class="track"></span>' + L('중복 제거', 'Remove duplicates') + '</label></div>' +
        '</div>' +
        '<div class="btn-row"><button class="btn primary" id="rdraw">' + CT.icon('star', 15) + ' ' + L('추첨하기', 'Draw winners') + '</button>' +
        '<button class="btn ghost" id="rreset">' + CT.t('reset') + '</button></div>' +
        '<div class="muted small mt" id="rinfo"></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('암호학적 난수로 순서를 섞어요. 참여자 명단은 어디에도 전송되지 않습니다.', 'Shuffled with cryptographic randomness. The list never leaves your device.') + '</span></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('결과', 'Result') + '</div>' +
        '<div class="raffle-stage" id="rstage"><div class="rs-placeholder">' + CT.icon('star', 30) + '<span>' + L('추첨 버튼을 눌러 주세요', 'Press draw to pick winners') + '</span></div></div>' +
        '<div class="btn-row mt"><button class="btn soft" id="rcopywin" disabled>' + CT.icon('copy', 14) + ' ' + L('당첨자 복사', 'Copy winners') + '</button></div>' +
        '<div class="notice mt" id="rerr" hidden></div></div></div>';

      function names() {
        let arr = root.querySelector('#rnames').value.split(/[\n,]+/).map(x => x.trim()).filter(Boolean);
        if (root.querySelector('#rdedupe').checked) arr = arr.filter((x, i, a) => a.findIndex(y => y.toLowerCase() === x.toLowerCase()) === i);
        return arr;
      }
      function info() {
        const a = names();
        const raw = root.querySelector('#rnames').value.split(/[\n,]+/).map(x => x.trim()).filter(Boolean);
        root.querySelector('#rinfo').innerHTML = '<b>' + a.length + '</b> ' + L('명 참여', 'entrants') +
          (raw.length !== a.length ? ' · ' + L('중복 ' + (raw.length - a.length) + '개 제거', (raw.length - a.length) + ' duplicates removed') : '');
      }
      root.querySelector('#rnames').addEventListener('input', info);
      root.querySelector('#rdedupe').addEventListener('change', info);

      function pick(arr, n) {
        const a = arr.slice();
        const rnd = new Uint32Array(a.length);
        crypto.getRandomValues(rnd);
        for (let i = a.length - 1; i > 0; i--) {
          const j = rnd[i] % (i + 1);
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a.slice(0, n);
      }
      root.querySelector('#rdraw').addEventListener('click', () => {
        if (spinning) return;
        const arr = names();
        const n = Math.max(1, Math.min(50, +root.querySelector('#rcount').value || 1));
        const err = root.querySelector('#rerr');
        err.hidden = true;
        if (!arr.length) { err.hidden = false; err.innerHTML = CT.icon('info', 15) + '<span>' + L('참여자 명단을 먼저 넣어 주세요.', 'Add some entrants first.') + '</span>'; return; }
        if (n > arr.length) { err.hidden = false; err.innerHTML = CT.icon('info', 15) + '<span>' + L('참여자보다 많은 인원을 뽑을 수 없어요.', 'You cannot draw more winners than entrants.') + '</span>'; return; }
        spinning = true;
        root.querySelector('#rdraw').disabled = true;
        const stage = root.querySelector('#rstage');
        let ticks = 0;
        const timer = setInterval(() => {
          const fake = pick(arr, n);
          stage.innerHTML = '<div class="rolling">' + fake.map(f => '<div class="roll-name">' + CT.esc(f) + '</div>').join('') + '</div>';
          ticks++;
          if (ticks > 16) {
            clearInterval(timer);
            winners = pick(arr, n);
            stage.innerHTML = '<div class="winner-wrap">' + winners.map((w, i) =>
              '<div class="winner" style="animation-delay:' + (i * 0.08) + 's"><span class="w-rank">' + (i + 1) + '</span><b>' + CT.esc(w) + '</b><span class="w-star">★</span></div>').join('') + '</div>' +
              '<div class="muted small center mt">' + L('축하합니다! 결과를 복사해 공지하세요.', 'Congratulations! Copy the result for your announcement.') + '</div>';
            root.querySelector('#rcopywin').disabled = false;
            root.querySelector('#rdraw').disabled = false;
            spinning = false;
          }
        }, 70);
      });
      root.querySelector('#rcopywin').addEventListener('click', () => {
        if (!winners.length) return;
        CT.copy(L('🎉 추첨 결과\n', '🎉 Winners\n') + winners.map((w, i) => (i + 1) + '. ' + w).join('\n'));
      });
      root.querySelector('#rreset').addEventListener('click', () => {
        root.querySelector('#rnames').value = ''; winners = []; info();
        root.querySelector('#rstage').innerHTML = '<div class="rs-placeholder">' + CT.icon('star', 30) + '<span>' + L('추첨 버튼을 눌러 주세요', 'Press draw to pick winners') + '</span></div>';
        root.querySelector('#rcopywin').disabled = true;
      });
      info();
    }
  });
})();
