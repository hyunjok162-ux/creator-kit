/* 25 — Engagement rate & sponsorship rate calculator */
(function () {
  const L = CT.L;
  CT.register({
    id: 'er', cat: 'marketing', icon: 'heart',
    title: { ko: '참여율(ER) · 협찬 단가 계산기', en: 'Engagement Rate & Sponsorship Rate' },
    desc: {
      ko: '팔로워·조회·좋아요·댓글을 넣으면 참여율과 예상 협찬 단가를 $와 ₩로. 브랜드 협상 전에 내 기준을 잡으세요.',
      en: 'Enter followers, views, likes and comments to get your engagement rate and a sponsorship price range in USD and KRW.'
    },
    keywords: ['참여율', 'er', 'engagement', '협찬', '단가', 'sponsorship', 'cpm', '광고', '수익'],
    mount(root) {
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('팔로워', 'Followers') + '</label><input class="input" id="erfol" type="number" value="18500"></div>' +
        '<div class="field"><label>' + L('평균 조회수', 'Avg. views') + '</label><input class="input" id="erviews" type="number" value="42000"></div>' +
        '<div class="field"><label>' + L('평균 좋아요', 'Avg. likes') + '</label><input class="input" id="erlikes" type="number" value="2600"></div>' +
        '<div class="field"><label>' + L('평균 댓글', 'Avg. comments') + '</label><input class="input" id="ercomments" type="number" value="180"></div>' +
        '</div>' +
        '<hr class="sep">' +
        '<div class="grid-3">' +
        '<div class="field"><label>' + L('CPM 낮음 ($)', 'CPM low ($)') + '</label><input class="input" id="ercpmlo" type="number" value="10"></div>' +
        '<div class="field"><label>' + L('CPM 높음 ($)', 'CPM high ($)') + '</label><input class="input" id="ercpmhi" type="number" value="25"></div>' +
        '<div class="field"><label>' + L('환율 (₩/$)', 'FX (₩/$)') + '</label><input class="input" id="erfx" type="number" value="1380"></div>' +
        '</div>' +
        '<div class="notice info">' + CT.icon('info', 15) + '<span>' + L('CPM은 1,000회 조회당 브랜드가 지불하는 금액이에요. 실제 단가는 협상·독점·제작비에 따라 달라집니다.', 'CPM is what a brand pays per 1,000 views. Final deals vary with exclusivity and production.') + '</span></div>' +
        '</div>' +
        '<div><div class="er-hero" id="erhero"></div>' +
        '<div class="stat-grid mt" id="erstats"></div>' +
        '<div class="section-label">' + L('예상 협찬 단가', 'Estimated sponsorship') + '</div><div id="erprice"></div>' +
        '<div class="btn-row mt"><button class="btn soft" id="ercopy">' + CT.icon('copy', 14) + ' ' + L('요약 복사', 'Copy summary') + '</button></div>' +
        '</div></div>';

      const g = id => +root.querySelector('#' + id).value || 0;
      function calc() {
        const fol = g('erfol'), views = g('erviews'), likes = g('erlikes'), com = g('ercomments');
        const eng = likes + com;
        const erFol = fol ? eng / fol * 100 : 0;
        const erView = views ? eng / views * 100 : 0;
        const grade = erFol >= 6 ? { t: L('매우 좋음 · 상위권', 'Excellent'), c: 'var(--success)' } :
          erFol >= 3 ? { t: L('좋음 · 안정적', 'Good'), c: '#7dd3fc' } :
          erFol >= 1 ? { t: L('보통 · 개선 여지', 'Average'), c: 'var(--warn)' } :
          { t: L('낮음 · 점검 필요', 'Low'), c: 'var(--danger)' };
        const fx = g('erfx') || 1380;
        const cpmLo = g('ercpmlo'), cpmHi = g('ercpmhi');
        const viewLo = views / 1000 * cpmLo, viewHi = views / 1000 * cpmHi;
        const cpeLo = eng * 0.02, cpeHi = eng * 0.06;
        const lo = Math.max(viewLo, cpeLo), hi = Math.max(viewHi, cpeHi);
        root.querySelector('#erhero').innerHTML =
          '<div class="er-num" style="color:' + grade.c + '">' + erFol.toFixed(2) + '<small>%</small></div>' +
          '<div class="er-meta"><b>' + grade.t + '</b><span>' + L('팔로워 기준 참여율', 'ER by followers') + ' · ' + L('조회 기준 ', 'by reach ') + erView.toFixed(2) + '%</span></div>';
        root.querySelector('#erstats').innerHTML = [
          [L('총 참여', 'Engagements'), eng.toLocaleString()],
          [L('참여율(팔로워)', 'ER (followers)'), erFol.toFixed(2) + '%'],
          [L('참여율(조회)', 'ER (reach)'), erView.toFixed(2) + '%'],
          [L('1만 뷰당', 'Per 10K views'), '$' + (cpmLo && cpmHi ? ((cpmLo + cpmHi) / 2 * 10).toFixed(0) : 0)]
        ].map(s => '<div class="stat-tile"><div class="k">' + s[0] + '</div><div class="v">' + s[1] + '</div></div>').join('');
        root.querySelector('#erprice').innerHTML =
          '<div class="price-hero"><div class="ph-usd">$' + Math.round(lo).toLocaleString() + ' – $' + Math.round(hi).toLocaleString() + '</div>' +
          '<div class="ph-krw">₩' + Math.round(lo * fx).toLocaleString() + ' – ₩' + Math.round(hi * fx).toLocaleString() + '</div></div>' +
          '<div class="table-wrap mt"><table class="table"><thead><tr><th>' + L('계산 방식', 'Method') + '</th><th class="num">' + L('예상 단가', 'Estimate') + '</th></tr></thead><tbody>' +
          '<tr><td>' + L('조회 기반 (CPM)', 'View based (CPM)') + '</td><td class="num">$' + Math.round(viewLo).toLocaleString() + ' – ' + Math.round(viewHi).toLocaleString() + '<br><small class="muted">₩' + Math.round(viewLo * fx).toLocaleString() + ' – ' + Math.round(viewHi * fx).toLocaleString() + '</small></td></tr>' +
          '<tr><td>' + L('참여 기반 (CPE)', 'Engagement based (CPE)') + '</td><td class="num">$' + Math.round(cpeLo).toLocaleString() + ' – ' + Math.round(cpeHi).toLocaleString() + '<br><small class="muted">₩' + Math.round(cpeLo * fx).toLocaleString() + ' – ' + Math.round(cpeHi * fx).toLocaleString() + '</small></td></tr>' +
          '</tbody></table></div>';
        return { erFol, erView, lo, hi, fx, eng };
      }
      root.querySelectorAll('input').forEach(i => i.addEventListener('input', calc));
      root.querySelector('#ercopy').addEventListener('click', () => {
        const c = calc();
        CT.copy(L('팔로워 ' + g('erfol').toLocaleString() + ' · 평균 조회 ' + g('erviews').toLocaleString() +
          '\n참여율 ' + c.erFol.toFixed(2) + '% (조회 기준 ' + c.erView.toFixed(2) + '%)' +
          '\n예상 협찬 단가 $' + Math.round(c.lo) + '–$' + Math.round(c.hi) + ' (₩' + Math.round(c.lo * c.fx).toLocaleString() + '–₩' + Math.round(c.hi * c.fx).toLocaleString() + ')',
          'Followers ' + g('erfol').toLocaleString() + ' · avg views ' + g('erviews').toLocaleString() +
          '\nER ' + c.erFol.toFixed(2) + '% (reach ' + c.erView.toFixed(2) + '%)' +
          '\nEst. sponsorship $' + Math.round(c.lo) + '–$' + Math.round(c.hi) + ' (₩' + Math.round(c.lo * c.fx).toLocaleString() + '–₩' + Math.round(c.hi * c.fx).toLocaleString() + ')'));
      });
      calc();
    }
  });
})();
