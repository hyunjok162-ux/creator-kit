/* 27 — FX, card fee & customs calculator */
(function () {
  const L = CT.L;
  const DEFAULT = [
    { code: 'USD', ko: '미국 달러', en: 'US dollar', per: 1, rate: 1380 },
    { code: 'JPY', ko: '일본 엔', en: 'Japanese yen', per: 100, rate: 920 },
    { code: 'EUR', ko: '유로', en: 'Euro', per: 1, rate: 1490 },
    { code: 'CNY', ko: '중국 위안', en: 'Chinese yuan', per: 1, rate: 190 },
    { code: 'GBP', ko: '영국 파운드', en: 'British pound', per: 1, rate: 1750 },
    { code: 'AUD', ko: '호주 달러', en: 'Australian dollar', per: 1, rate: 900 },
    { code: 'CAD', ko: '캐나다 달러', en: 'Canadian dollar', per: 1, rate: 990 },
    { code: 'HKD', ko: '홍콩 달러', en: 'Hong Kong dollar', per: 1, rate: 177 },
    { code: 'TWD', ko: '대만 달러', en: 'Taiwan dollar', per: 1, rate: 43 },
    { code: 'SGD', ko: '싱가포르 달러', en: 'Singapore dollar', per: 1, rate: 1020 },
    { code: 'THB', ko: '태국 바트', en: 'Thai baht', per: 1, rate: 39 },
    { code: 'VND', ko: '베트남 동', en: 'Vietnamese dong', per: 100, rate: 5.4 }
  ];
  const curName = (c) => L(c.ko || c.name || c.code, c.en || c.name || c.code);
  CT.register({
    id: 'fx', cat: 'etc', icon: 'fx',
    title: { ko: '환율 · 카드수수료 · 관세 계산기', en: 'FX, Card Fee & Customs Calculator' },
    desc: {
      ko: '해외여행·직구 결제 전에 실제 청구액을 확인하세요. 환율은 직접 고치고, 관세·부가세까지 한 번에.',
      en: 'Know the real charge before you pay abroad. Editable rates, card fees, duty and VAT in one place.'
    },
    keywords: ['환율', 'fx', '달러', '엔', '직구', '관세', '카드수수료', '해외결제', 'customs'],
    mount(root) {
      let list = CT.LS.get('fxRates', null);
      if (!Array.isArray(list) || list.length < 5) list = JSON.parse(JSON.stringify(DEFAULT));
      else list = list.map(c => { const d = DEFAULT.find(x => x.code === c.code); return d ? Object.assign({}, d) : { code: c.code, ko: c.ko || c.name, en: c.en || c.name, per: c.per || 1, rate: c.rate }; });
      root.innerHTML =
        '<div class="split aside">' +
        '<div>' +
        '<div class="section-label" style="margin-top:0">' + L('환율 계산', 'Currency converter') + '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('금액', 'Amount') + '</label><input class="input" id="fxamt" type="number" value="100" step="0.01"></div>' +
        '<div class="field"><label>' + L('통화', 'Currency') + '</label><select class="select" id="fxcur">' +
        list.map(c => '<option value="' + c.code + '">' + c.code + ' · ' + curName(c) + '</option>').join('') + '</select></div>' +
        '</div>' +
        '<div class="fx-result" id="fxout"></div>' +
        '<div class="grid-2 mt">' +
        '<div class="field"><label>' + L('카드 해외결제 수수료', 'Card FX fee') + '</label><input class="input" id="fxfee" type="number" step="0.1" value="1.5"></div>' +
        '<div class="field"><label>' + L('고정 수수료 (₩)', 'Fixed fee (₩)') + '</label><input class="input" id="fxfix" type="number" value="0"></div>' +
        '</div>' +
        '<div class="muted small" id="fxcharge"></div>' +
        '<hr class="sep">' +
        '<div class="section-label">' + L('환율 직접 수정', 'Edit rates') + '</div>' +
        '<div class="rate-grid" id="fxgrid"></div>' +
        '<div class="btn-row mt"><button class="btn ghost sm" id="fxreset">' + CT.icon('refresh', 13) + ' ' + L('기본값으로', 'Reset rates') + '</button>' +
        '<span class="muted small">' + L('마지막 수정값이 이 브라우저에 저장돼요.', 'Saved in this browser.') + '</span></div>' +
        '</div>' +
        '<div><div class="section-label" style="margin-top:0">' + L('직구 관세 · 부가세', 'Import duty & VAT') + '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('상품 가격 (USD)', 'Item price (USD)') + '</label><input class="input" id="dprice" type="number" value="180"></div>' +
        '<div class="field"><label>' + L('배송비 (USD)', 'Shipping (USD)') + '</label><input class="input" id="dship" type="number" value="20"></div>' +
        '</div>' +
        '<div class="grid-2">' +
        '<div class="field"><label>' + L('발송 국가', 'Origin') + '</label><select class="select" id="dcountry"><option value="us">' + L('미국 (면세 $200)', 'USA ($200 duty-free)') + '</option><option value="other">' + L('그 외 ($150)', 'Other ($150)') + '</option></select></div>' +
        '<div class="field"><label>' + L('관세율 %', 'Duty rate %') + '</label><input class="input" id="dduty" type="number" step="0.1" value="8"></div>' +
        '</div>' +
        '<div class="duty-box" id="dout"></div>' +
        '<div class="notice info mt">' + CT.icon('info', 15) + '<span>' + L('목록통관 기준: 미국발 $200, 그 외 $150 이하 면세. 초과 시 (상품+배송)에 관세와 부가세 10%가 붙어요. 실제 고시 환율과 품목에 따라 달라집니다.', 'De minimis: $200 from the US, $150 elsewhere. Above that, duty plus 10% VAT applies to item + shipping. Real rates vary by category.') + '</span></div>' +
        '</div></div>';

      const g = id => +root.querySelector('#' + id).value || 0;
      function cur(code) { return list.find(c => c.code === code) || list[0]; }
      function rateOf(c) { return c.rate / c.per; }

      function renderGrid() {
        root.querySelector('#fxgrid').innerHTML = list.map((c, i) =>
          '<div class="rate-cell"><label>' + c.code + (c.per > 1 ? ' <small>/' + c.per + '</small>' : '') + '</label>' +
          '<input class="input mono" data-rate="' + i + '" type="number" step="0.01" value="' + c.rate + '"></div>').join('');
        root.querySelector('#fxgrid').onchange = e => {
          const inp = e.target.closest('[data-rate]'); if (!inp) return;
          list[+inp.dataset.rate].rate = +inp.value || 0;
          CT.LS.set('fxRates', list);
          calc();
        };
        const sel = root.querySelector('#fxcur');
        if (sel && !sel.options.length) {}
      }
      function calc() {
        const c = cur(root.querySelector('#fxcur').value);
        const amount = g('fxamt');
        const krw = amount * rateOf(c);
        const fee = krw * g('fxfee') / 100 + g('fxfix');
        root.querySelector('#fxout').innerHTML =
          '<div class="fx-krw">₩' + Math.round(krw).toLocaleString() + '</div>' +
          '<div class="fx-sub">' + L('1 ' + c.code + ' = ₩' + Math.round(rateOf(c)).toLocaleString(), '1 ' + c.code + ' = ₩' + Math.round(rateOf(c)).toLocaleString()) +
          (c.per > 1 ? ' · ' + L('(' + c.per + c.code + ' = ₩' + c.rate.toLocaleString() + ')', ' (' + c.per + c.code + ' = ₩' + c.rate + ')') : '') + '</div>';
        root.querySelector('#fxcharge').innerHTML = L(
          '수수료 ' + g('fxfee') + '% 포함 실제 청구 예상 <b>₩' + Math.round(krw + fee).toLocaleString() + '</b>',
          'Estimated charge incl. ' + g('fxfee') + '% fee: <b>₩' + Math.round(krw + fee).toLocaleString() + '</b>');
        duty();
      }
      function duty() {
        const price = g('dprice'), ship = g('dship');
        const threshold = root.querySelector('#dcountry').value === 'us' ? 200 : 150;
        const usd = price + ship;
        const fx = rateOf(cur('USD'));
        const dutiable = usd > threshold;
        const dRate = g('dduty') / 100;
        const dutyUsd = dutiable ? usd * dRate : 0;
        const vatUsd = dutiable ? (usd + dutyUsd) * 0.1 : 0;
        const totalUsd = usd + dutyUsd + vatUsd;
        root.querySelector('#dout').innerHTML =
          '<div class="duty-row"><span>' + L('과세 대상 금액', 'Customs value') + '</span><b>$' + usd.toFixed(2) + '</b></div>' +
          '<div class="duty-row"><span>' + L('면세 한도', 'Duty-free limit') + '</span><b>$' + threshold + (dutiable ? ' <span class="grew">' + L('초과', 'over') + '</span>' : ' <span class="saved">' + L('이내', 'within') + '</span>') + '</b></div>' +
          '<div class="duty-row"><span>' + L('관세', 'Duty') + ' (' + g('dduty') + '%)</span><b>$' + dutyUsd.toFixed(2) + '</b></div>' +
          '<div class="duty-row"><span>' + L('부가세', 'VAT') + ' (10%)</span><b>$' + vatUsd.toFixed(2) + '</b></div>' +
          '<div class="duty-total"><span>' + L('예상 총 결제', 'Estimated total') + '</span><div><b>₩' + Math.round(totalUsd * fx).toLocaleString() + '</b><small>($' + totalUsd.toFixed(2) + ')</small></div></div>';
      }
      root.querySelector('#fxcur').addEventListener('change', calc);
      root.querySelectorAll('#fxamt,#fxfee,#fxfix,#dprice,#dship,#dduty,#dcountry').forEach(el => {
        el.addEventListener('input', calc); el.addEventListener('change', calc);
      });
      root.querySelector('#fxreset').addEventListener('click', () => {
        list = JSON.parse(JSON.stringify(DEFAULT)); CT.LS.set('fxRates', list); renderGrid(); calc();
        CT.toast(L('기본 환율로 되돌렸어요', 'Rates reset'));
      });
      renderGrid(); calc();
    }
  });
})();
