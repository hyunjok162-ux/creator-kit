/* 26 — YouTube RPM & revenue calculator */
(function () {
  const L = CT.L;
  CT.register({
    id: 'rpm', cat: 'marketing', icon: 'money',
    title: { ko: '유튜브·쇼츠 RPM 수익 계산기', en: 'YouTube RPM & Revenue Calculator' },
    desc: {
      ko: '조회수와 RPM으로 월·연 예상 수익을 계산하세요. 롱폼과 쇼츠를 따로 넣어 비교할 수 있어요.',
      en: 'Estimate monthly and yearly earnings from views and RPM — with long-form and Shorts calculated separately.'
    },
    keywords: ['rpm', '수익', 'revenue', '유튜브', 'youtube', '쇼츠', 'shorts', '조회수', '광고'],
    mount(root) {
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="field"><span class="field-label">' + L('롱폼', 'Long-form') + '</span></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('월 조회수', 'Monthly views') + '</label><input class="input" id="rlongv" type="number" value="120000"></div>' +
        '<div class="field"><label>' + L('RPM ($)', 'RPM ($)') + '</label><input class="input" id="rlongrpm" type="number" step="0.1" value="4.5"></div>' +
        '</div>' +
        '<div class="field mt"><span class="field-label">' + L('쇼츠', 'Shorts') + '</span></div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('월 조회수', 'Monthly views') + '</label><input class="input" id="rshortv" type="number" value="800000"></div>' +
        '<div class="field"><label>' + L('쇼츠 RPM ($)', 'Shorts RPM ($)') + '</label><input class="input" id="rshortrpm" type="number" step="0.01" value="0.12"></div>' +
        '</div>' +
        '<div class="field"><label>' + L('환율 (₩/$)', 'FX (₩/$)') + '</label><input class="input" id="rfx" type="number" value="1380"></div>' +
        '<div class="notice info">' + CT.icon('info', 15) + '<span>' + L('RPM은 유튜브 수익 배분 후, 광고 외 수익이 섞인 실제 1,000회당 수익이에요. 채널마다 차이가 큽니다.', 'RPM is what you actually keep per 1,000 views after YouTube’s share, including some non-ad revenue. It varies widely.') + '</span></div>' +
        '</div>' +
        '<div><div class="rev-hero" id="rhero"></div>' +
        '<div class="stat-grid mt" id="rstats"></div>' +
        '<div class="section-label">' + L('구성', 'Breakdown') + '</div><div id="rbreak"></div>' +
        '<div class="muted small mt">' + L('계산식: 조회수 ÷ 1,000 × RPM', 'Formula: views ÷ 1,000 × RPM') + '</div></div></div>';

      const g = id => +root.querySelector('#' + id).value || 0;
      function calc() {
        const lv = g('rlongv'), lr = g('rlongrpm'), sv = g('rshortv'), sr = g('rshortrpm'), fx = g('rfx') || 1380;
        const longRev = lv / 1000 * lr;
        const shortRev = sv / 1000 * sr;
        const month = longRev + shortRev;
        root.querySelector('#rhero').innerHTML =
          '<div class="rh-usd">$' + month.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '<small>/mo</small></div>' +
          '<div class="rh-krw">₩' + Math.round(month * fx).toLocaleString() + ' · ' + L('연 ', 'yr ') + '₩' + Math.round(month * fx * 12).toLocaleString() + '</div>';
        root.querySelector('#rstats').innerHTML = [
          [L('월 수익', 'Monthly'), '₩' + Math.round(month * fx).toLocaleString()],
          [L('연 수익', 'Yearly'), '₩' + Math.round(month * fx * 12).toLocaleString()],
          [L('일 평균', 'Per day'), '₩' + Math.round(month * fx / 30).toLocaleString()],
          [L('총 조회', 'Total views'), (lv + sv).toLocaleString()]
        ].map(s => '<div class="stat-tile"><div class="k">' + s[0] + '</div><div class="v">' + s[1] + '</div></div>').join('');
        const total = month || 1;
        root.querySelector('#rbreak').innerHTML =
          '<div class="rev-bar"><span style="width:' + (longRev / total * 100) + '%"></span><span style="width:' + (shortRev / total * 100) + '%"></span></div>' +
          '<div class="rev-legend"><span><i style="background:var(--accent)"></i>' + L('롱폼 ', 'Long ') + '₩' + Math.round(longRev * fx).toLocaleString() + '</span>' +
          '<span><i style="background:var(--accent-2)"></i>' + L('쇼츠 ', 'Shorts ') + '₩' + Math.round(shortRev * fx).toLocaleString() + '</span></div>' +
          '<div class="table-wrap mt"><table class="table"><thead><tr><th>' + L('구분', 'Type') + '</th><th class="num">' + L('조회수', 'Views') + '</th><th class="num">RPM</th><th class="num">$</th></tr></thead><tbody>' +
          '<tr><td>' + L('롱폼', 'Long-form') + '</td><td class="num">' + lv.toLocaleString() + '</td><td class="num">$' + lr.toFixed(2) + '</td><td class="num">$' + longRev.toFixed(0) + '</td></tr>' +
          '<tr><td>' + L('쇼츠', 'Shorts') + '</td><td class="num">' + sv.toLocaleString() + '</td><td class="num">$' + sr.toFixed(2) + '</td><td class="num">$' + shortRev.toFixed(0) + '</td></tr>' +
          '</tbody></table></div>';
      }
      root.querySelectorAll('input').forEach(i => i.addEventListener('input', calc));
      calc();
    }
  });
})();
