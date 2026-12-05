/* 18 — Hashtag & phrase vault (localStorage) */
(function () {
  const L = CT.L;
  CT.register({
    id: 'vault', cat: 'marketing', icon: 'vault',
    title: { ko: '해시태그 · 멘트 보관함', en: 'Hashtag & Caption Vault' },
    desc: {
      ko: '자주 쓰는 해시태그와 마무리 멘트를 카테고리로 저장해 두고, 클릭 한 번으로 복사하세요.',
      en: 'Save your go-to hashtag sets and sign-off lines in groups, then copy any of them in one click.'
    },
    keywords: ['hashtag', '해시태그', '보관함', 'vault', '멘트', '저장', '즐겨찾기', 'caption'],
    footnote: { ko: '보관함은 이 브라우저에만 저장돼요. 브라우저 기록을 지우면 함께 사라집니다.', en: 'Your vault lives only in this browser. Clearing site data removes it.' },
    mount(root) {
      let groups = CT.LS.get('vault', []);
      if (!Array.isArray(groups)) groups = [];
      let sep = 'newline';
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="grid-2">' +
        '<div class="field"><label for="vgname">' + L('묶음 이름', 'Group name') + '</label>' +
        '<input class="input" id="vgname" placeholder="' + L('예: 릴스 기본 / 협찬 멘트', 'e.g. Reels basics / Sponsor note') + '"></div>' +
        '<div class="field"><label>&nbsp;</label><div class="inline"><span class="muted small">' + L('줄바꿈 또는 쉼표로 구분', 'Separate by line or comma') + '</span></div></div>' +
        '</div>' +
        '<div class="field"><label for="vitems">' + L('태그 · 멘트', 'Tags · lines') + '</label>' +
        '<textarea class="textarea" id="vitems" rows="4" placeholder="#릴스 #숏폼 #크리에이터&#10;또는: 저장해 두고 보세요!"></textarea></div>' +
        '<div class="btn-row"><button class="btn primary" id="vadd">' + CT.icon('plus', 15) + ' ' + L('묶음 저장', 'Save group') + '</button>' +
        '<button class="btn soft" id="vexample">' + L('예시 넣어 보기', 'Try an example') + '</button></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('SNS 해시태그는 한 게시물 30개가 상한이에요. 묶음마다 몇 개인지 표시해 드려요.', 'Instagram caps hashtags at 30 per post. Each group shows its count here.') + '</span></div>' +
        '<div class="inline mt"><span class="muted small">' + L('전체 복사 형식', 'Copy format') + '</span>' +
        CT.seg('vsep', [{ v: 'newline', l: L('줄바꿈', 'New lines') }, { v: 'space', l: L('띄어쓰기', 'Spaces') }], 'newline') + '</div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('내 보관함', 'My vault') + '</div><div id="vgroups" class="stack"></div></div></div>';

      root.querySelector('[data-seg="vsep"]').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        CT.$$('[data-seg="vsep"] button', root).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        sep = b.dataset.val;
      });

      function save() { CT.LS.set('vault', groups); }
      function parseItems(s) {
        return s.split(/[\n,]+/).map(x => x.trim()).filter(Boolean).filter((x, i, a) => a.indexOf(x) === i);
      }
      function render() {
        const el = root.querySelector('#vgroups');
        if (!groups.length) {
          el.innerHTML = '<div class="empty-vault">' + CT.icon('vault', 26) + '<b>' + L('아직 저장한 묶음이 없어요', 'No saved groups yet') + '</b>' +
            '<span>' + L('왼쪽에서 해시태그 세트나 자주 쓰는 멘트를 저장해 보세요.', 'Save a hashtag set or sign-off line on the left.') + '</span></div>';
          return;
        }
        el.innerHTML = groups.map((g, gi) =>
          '<div class="vault-group" data-g="' + gi + '">' +
          '<div class="vg-head"><b>' + CT.esc(g.name) + '</b>' +
          '<span class="muted small">' + g.items.length + L('개', ' items') + '</span>' +
          '<span class="spacer"></span>' +
          '<button class="btn xs soft" data-copyg="' + gi + '">' + CT.icon('copy', 12) + ' ' + L('전체 복사', 'Copy all') + '</button>' +
          '<button class="btn xs ghost" data-delg="' + gi + '" aria-label="delete">' + CT.icon('trash', 12) + '</button></div>' +
          '<div class="vg-items">' + g.items.map((it, ii) =>
            '<span class="chip-tag" data-copy="' + gi + ':' + ii + '">' + CT.esc(it) + '<button data-delitem="' + gi + ':' + ii + '" aria-label="remove">×</button></span>').join('') +
          '</div></div>').join('');
        el.onclick = e => {
          const dg = e.target.closest('[data-delg]'), cg = e.target.closest('[data-copyg]');
          const di = e.target.closest('[data-delitem]'), cp = e.target.closest('[data-copy]');
          if (di) {
            const [g, i] = di.dataset.delitem.split(':').map(Number);
            groups[g].items.splice(i, 1); save(); render(); return;
          }
          if (dg) { groups.splice(+dg.dataset.delg, 1); save(); render(); return; }
          if (cg) { CT.copy(groups[+cg.dataset.copyg].items.join(sep === 'newline' ? '\n' : ' ')); return; }
          if (cp) {
            const [g, i] = cp.dataset.copy.split(':').map(Number);
            CT.copy(groups[g].items[i]);
          }
        };
      }

      root.querySelector('#vadd').addEventListener('click', () => {
        const name = root.querySelector('#vgname').value.trim();
        const items = parseItems(root.querySelector('#vitems').value);
        if (!name || !items.length) { CT.toast(CT.t('needInput'), 'err'); return; }
        groups.unshift({ id: CT.uid(), name: name, items: items });
        save(); render();
        root.querySelector('#vgname').value = ''; root.querySelector('#vitems').value = '';
        CT.toast(L('묶음을 저장했어요', 'Group saved'));
      });
      root.querySelector('#vexample').addEventListener('click', () => {
        const ko = CT.state.lang !== 'en';
        root.querySelector('#vgname').value = ko ? '릴스 기본 세트' : 'Reels starter set';
        root.querySelector('#vitems').value = ko
          ? '#릴스 #숏폼 #크리에이터 #콘텐츠제작 #영상편집 #일상기록 #추천 #fyp\n저장해 두고 언제든 꺼내 보세요!'
          : '#reels #shorts #creator #contentstrategy #videoediting #dailyvlog #explore #fyp\nSave this for later!';
        CT.toast(L('예시를 채웠어요. 저장을 눌러 주세요.', 'Example filled in — press Save.'));
      });
      render();
    }
  });
})();
