/* 재테크 계산기 (/tools/) — 로요그의 기록
   기준: 2026년 12월. 계산 결과는 참고용 추정치입니다. */
(function () {
  'use strict';

  var app = document.getElementById('toolsApp');
  if (!app) return;

  /* ---------- 공통 도우미 ---------- */
  function $(sel) { return app.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(app.querySelectorAll(sel)); }

  function won(n) {
    if (!isFinite(n)) n = 0;
    var r = Math.round(n);
    var sign = r < 0 ? '-' : '';
    return sign + Math.abs(r).toLocaleString('ko-KR') + '원';
  }
  function numFrom(el) {
    if (!el) return 0;
    var raw = String(el.value == null ? '' : el.value).replace(/[^0-9.]/g, '');
    var v = parseFloat(raw);
    return isFinite(v) ? v : 0;
  }
  function pct(n, d) {
    if (!isFinite(n)) n = 0;
    return n.toFixed(d == null ? 2 : d);
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function commaDigits(raw) {
    raw = raw.replace(/[^0-9]/g, '');
    if (raw.length > 15) raw = raw.slice(0, 15);
    return raw ? Number(raw).toLocaleString('ko-KR') : '';
  }

  /* 콤마 금액 입력 */
  $$('input.ta-money').forEach(function (el) {
    el.addEventListener('input', function () {
      el.value = commaDigits(el.value);
    });
    el.addEventListener('blur', function () {
      el.value = commaDigits(el.value);
    });
  });

  /* 프리셋 칩 */
  $$('.ta-chip[data-fill]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-fill'));
      if (!target) return;
      var v = btn.getAttribute('data-val');
      if (target.classList.contains('ta-money')) {
        target.value = commaDigits(String(v));
      } else {
        target.value = v;
      }
      target.dispatchEvent(new Event('input', { bubbles: true }));
      target.dispatchEvent(new Event('change', { bubbles: true }));
      if (target.focus) target.focus({ preventScroll: true });
    });
  });

  /* ---------- 탭 ---------- */
  var TABS = ['card', 'tax', 'dividend', 'cheongyak', 'yearend'];
  var tabBtns = $$('.ta-tab');

  function activate(name, push) {
    if (TABS.indexOf(name) < 0) name = 'card';
    tabBtns.forEach(function (b) {
      var on = b.getAttribute('data-tab') === name;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    TABS.forEach(function (t) {
      var panel = document.getElementById('panel-' + t);
      if (panel) panel.classList.toggle('is-on', t === name);
    });
    if (push) {
      try { history.replaceState(null, '', '#' + name); } catch (e) { }
    }
  }

  tabBtns.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      activate(b.getAttribute('data-tab'), true);
    });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var i = TABS.indexOf(b.getAttribute('data-tab'));
      var next = TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
      activate(next, true);
      var el = tabBtns.filter(function (x) { return x.getAttribute('data-tab') === next; })[0];
      if (el) el.focus();
      e.preventDefault();
    });
  });

  window.addEventListener('hashchange', function () {
    activate((location.hash || '').replace('#', ''), false);
  });

  /* =========================================================
     1) 카드 피킹률 · 전월실적
     ========================================================= */
  var cSpend = $('#c-spend');
  var cBenefit = $('#c-benefit');
  var cFee = $('#c-fee');
  var cFeeReflect = $('#c-feeReflect');
  var cOut = $('#c-out');
  var cNote = $('#c-note');

  function cardRender() {
    var spend = numFrom(cSpend);
    var benefit = numFrom(cBenefit);
    var fee = numFrom(cFee);
    var reflect = cFeeReflect.checked;

    if (spend <= 0) {
      cOut.innerHTML = '<p class="ta-err">월 이용금액을 입력하면 결과가 바로 계산됩니다.</p>';
      cNote.innerHTML = '';
      return;
    }

    var monthlyFee = fee / 12;
    var netMonth = benefit - (reflect ? monthlyFee : 0);
    var rate = netMonth / spend * 100;
    var nominal = benefit / spend * 100;
    var annualNet = benefit * 12 - fee;
    var feeOnly = fee > 0 ? (fee / (spend * 12) * 100) : 0;

    var grade, cls;
    if (rate >= 5) { grade = '우수 · 5% 이상'; cls = 'ok'; }
    else if (rate >= 3) { grade = '양호 · 3~4.9%'; cls = 'ok'; }
    else if (rate >= 1) { grade = '보통 · 1~2.9%'; cls = 'warn'; }
    else { grade = '아쉬움 · 1% 미만'; cls = 'bad'; }

    var html = '';
    html += '<div class="ta-res-head"><span class="ta-res-label">실질 피킹률 (연회비 ' + (reflect ? '반영' : '미반영') + ')</span>';
    html += '<span class="ta-badge ' + cls + '">' + grade + '</span></div>';
    html += '<span class="ta-big' + (rate >= 3 ? ' is-acc' : '') + '">' + pct(rate, 2) + '<small>%</small></span>';
    html += '<p class="ta-sub">월 ' + won(spend) + ' 쓰고 월 ' + won(benefit) + ' 혜택 · 연회비 ' + won(fee) + '</p>';

    html += '<table class="ta-table"><caption>연 기준으로 환산한 금액</caption><tbody>';
    html += '<tr><td>연 혜택 합계</td><td class="num">' + won(benefit * 12) + '</td></tr>';
    html += '<tr><td>연회비</td><td class="num">' + (fee > 0 ? '-' + won(fee) : '0원') + '</td></tr>';
    html += '<tr class="ta-sum"><td>연 순혜택</td><td class="num">' + won(annualNet) + '</td></tr>';
    html += '<tr><td>월 환산 순혜택</td><td class="num">' + won(annualNet / 12) + '</td></tr>';
    html += '<tr><td>명목 피킹률 (연회비 미반영)</td><td class="num">' + pct(nominal, 2) + '%</td></tr>';
    if (fee > 0) {
      html += '<tr><td>연회비가 깎아먹는 비율</td><td class="num">- ' + pct(feeOnly, 2) + '%p</td></tr>';
    }
    html += '</tbody></table>';

    cOut.innerHTML = html;

    var notes = [];
    if (fee > 0 && !reflect) {
      notes.push('<b>연회비를 피킹률에 반영</b>을 켜면 실질 피킹률이 ' + pct(rate - feeOnly, 2) + '%에서 ' + pct(rate, 2) + '%로 바뀝니다.');
    }
    if (rate < 0) {
      notes.push('연회비가 1년 혜택보다 큽니다. 이 조합이면 카드를 쓰지 않는 편이 낫습니다.');
    }
    if (benefit > spend * 0.15) {
      notes.push('월 혜택이 이용금액의 15%를 넘습니다. 한도·조건이 실제로 채워지는지 카드사 안내를 확인하세요.');
    }
    notes.push('대부분의 카드는 <b>월·연 혜택 한도</b>와 <b>전월실적 구간</b>이 있어, 이용금액이 구간을 넘으면 피킹률이 다시 떨어집니다.');
    cNote.innerHTML = notes.join('<br>');
  }

  [cSpend, cBenefit, cFee].forEach(function (el) {
    if (el) el.addEventListener('input', cardRender);
  });
  if (cFeeReflect) cFeeReflect.addEventListener('change', cardRender);
  cardRender();

  /* =========================================================
     2) 취득세 · 중개보수 (주택 / 오피스텔)
     ========================================================= */
  var tPrice = $('#t-price');
  var tProp = $('#t-prop');
  var tPropHint = $('#t-prop-hint');
  var tKind = $('#t-kind');
  var tKindWrap = $('#t-kind-wrap');
  var tArea = $('#t-area');
  var tAreaWrap = $('#t-area-wrap');
  var tTemp2 = $('#t-temp2');
  var tTemp2Wrap = $('#t-temp2-wrap');
  var tOut = $('#t-out');
  var tNote = $('#t-note');

  /* 오피스텔(업무시설)은 면적·주택 수와 무관하게 4.6%:
     취득세 4%(지방세법 §11①7나목) + 지방교육세 0.4%((4%-2%)×20%) + 농어촌특별세 0.2% */
  var OFFICE = { rate: 0.04, edu: 0.004, farm: 0.002 };

  /* 주택 전용 입력(주택 수·지역, 전용면적, 일시적 2주택)은 오피스텔 모드에서 끕니다. */
  function syncPropFields(isOffice) {
    [tKind, tArea, tTemp2].forEach(function (el) { if (el) el.disabled = isOffice; });
    if (tKindWrap) tKindWrap.classList.toggle('is-dim', isOffice);
    if (tAreaWrap) tAreaWrap.classList.toggle('is-dim', isOffice);
    if (tTemp2Wrap) tTemp2Wrap.classList.toggle('is-dim', isOffice || tKind.value !== 'adj2');
    if (tPropHint) {
      tPropHint.textContent = isOffice
        ? '업무시설이라 면적·주택 수와 관계없이 4.6%입니다.'
        : '주택은 1~3% 세율과 면적에 따른 농어촌특별세가 적용됩니다.';
    }
  }

  /* 1~3% 기본세율 (지방세법 §11①8) */
  function baseRate(p) {
    if (p <= 0) return 0;
    if (p <= 600000000) return 0.01;
    if (p <= 900000000) {
      var r = (p / 300000000 * 2 - 3) / 100;
      return Math.round(r * 10000) / 10000; /* 소수점 다섯째 자리에서 반올림해 넷째 자리까지 */
    }
    return 0.03;
  }

  /* 중개보수 상한요율 (공인중개사법 시행규칙 별표1, 2021.10.19. 시행) */
  function brokerRate(p) {
    if (p < 50000000) return { r: 0.006, cap: 250000, label: '5천만원 미만' };
    if (p < 200000000) return { r: 0.005, cap: 800000, label: '5천만원 이상 2억원 미만' };
    if (p < 900000000) return { r: 0.004, cap: 0, label: '2억원 이상 9억원 미만' };
    if (p < 1200000000) return { r: 0.005, cap: 0, label: '9억원 이상 12억원 미만' };
    if (p < 1500000000) return { r: 0.006, cap: 0, label: '12억원 이상 15억원 미만' };
    return { r: 0.007, cap: 0, label: '15억원 이상' };
  }

  /* 세율 근거 문구 */
  function taxBasis(isOffice, group, rate) {
    if (isOffice) {
      return '취득세 4% — 지방세법 제11조 제1항 제7호 나목 · 지방교육세 0.4% — 같은 법 제151조((4% − 2%) × 20%) · 농어촌특별세 0.2% — 농어촌특별세법 제5조';
    }
    if (group === 'heavy') {
      return '취득세 ' + pct(rate * 100, 0) + '% — 지방세법 제13조의2(다주택 중과) · 지방교육세 0.4% — 같은 법 제151조 · 농어촌특별세 — 농어촌특별세법 제5조';
    }
    return '취득세 1~3% — 지방세법 제11조 제1항 제8호(주택 유상거래) · 지방교육세 — 같은 법 제151조 · 농어촌특별세 — 농어촌특별세법 제4조·제5조';
  }

  function taxRender() {
    var p = numFrom(tPrice);
    var isOffice = !!tProp && tProp.value === 'office';
    var kind = tKind.value;
    var over85 = tArea.value === 'over';
    var temp2 = !isOffice && tTemp2.checked && kind === 'adj2';

    syncPropFields(isOffice);

    if (p <= 0) {
      tOut.innerHTML = '<p class="ta-err">매수가격을 입력하면 세금과 중개보수가 바로 계산됩니다.</p>';
      tNote.innerHTML = '';
      return;
    }

    var rate, group, kindText;
    if (isOffice) {
      rate = OFFICE.rate; group = 'office'; kindText = '오피스텔(업무시설) 4.6%';
    } else if (kind === 'adj2') {
      if (temp2) { rate = baseRate(p); group = 'general'; kindText = '조정대상지역 2주택 · 일시적 2주택(1~3%)'; }
      else { rate = 0.08; group = 'heavy'; kindText = '조정대상지역 2주택 중과 8%'; }
    } else if (kind === 'non2') {
      rate = baseRate(p); group = 'general'; kindText = '비조정대상지역 2주택(1~3%)';
    } else if (kind === 'adj3') {
      rate = 0.12; group = 'heavy'; kindText = '조정대상지역 3주택 중과 12%';
    } else if (kind === 'non3') {
      rate = 0.08; group = 'heavy'; kindText = '비조정대상지역 3주택 중과 8%';
    } else if (kind === 'multi4') {
      rate = 0.12; group = 'heavy'; kindText = '4주택 이상 중과 12%';
    } else {
      rate = baseRate(p); group = 'general'; kindText = '1주택(무주택 → 1주택) 1~3%';
    }

    var edu, farm;
    if (group === 'office') {
      edu = OFFICE.edu;
      farm = OFFICE.farm;   /* 오피스텔은 85㎡ 이하여도 농어촌특별세 0.2% */
    } else {
      edu = group === 'general' ? rate * 0.1 : 0.004;
      farm = 0;
      if (over85) {
        if (group === 'general') farm = 0.002;
        else if (Math.abs(rate - 0.08) < 1e-9) farm = 0.006;
        else farm = 0.01;
      }
    }

    var acqTax = p * rate;
    var eduTax = p * edu;
    var farmTax = p * farm;
    var acqTotal = acqTax + eduTax + farmTax;
    var acqPct = (acqTotal / p) * 100;

    /* 중개보수: 오피스텔은 별표2(전용 85㎡ 이하 매매·교환 0.5% 상한, 한도액 없음) */
    var br = group === 'office'
      ? { r: 0.005, cap: 0, label: '오피스텔 · 전용 85㎡ 이하' }
      : brokerRate(p);
    var brFee = Math.min(p * br.r, br.cap > 0 ? br.cap : Infinity);
    var brVat = brFee * 0.1;
    var brTotal = brFee + brVat;
    var allIn = p + acqTotal + brTotal;

    var html = '';
    html += '<div class="ta-res-head"><span class="ta-res-label">취득 관련 세금 합계</span>';
    html += '<span class="ta-badge plain">' + esc(kindText) + '</span></div>';
    html += '<span class="ta-big is-acc">' + won(acqTotal) + '</span>';
    html += '<p class="ta-sub">매수가격 ' + won(p) + ' · ' + (group === 'office' ? '면적·주택 수 무관' : '전용면적 85㎡ ' + (over85 ? '초과' : '이하')) + ' · 총 부담률 ' + pct(acqPct, 2) + '%</p>';

    html += '<table class="ta-table"><caption>취득세 계산 내역</caption><thead><tr><th>항목</th><th>세율</th><th>금액</th></tr></thead><tbody>';
    html += '<tr><td>취득세</td><td class="num">' + pct(rate * 100, 2) + '%</td><td class="num">' + won(acqTax) + '</td></tr>';
    html += '<tr><td>지방교육세</td><td class="num">' + pct(edu * 100, 2) + '%</td><td class="num">' + won(eduTax) + '</td></tr>';
    html += '<tr><td>농어촌특별세</td><td class="num">' + (farm > 0 ? pct(farm * 100, 2) + '%' : '해당 없음') + '</td><td class="num">' + won(farmTax) + '</td></tr>';
    html += '<tr class="ta-sum"><td>합계</td><td class="num">' + pct(acqPct, 2) + '%</td><td class="num">' + won(acqTotal) + '</td></tr>';
    html += '</tbody></table>';

    html += '<p class="ta-basis"><b>세율 근거</b> · ' + esc(taxBasis(isOffice, group, rate)) + '</p>';

    html += '<table class="ta-table"><caption>법정 상한 중개보수 (' + esc(br.label) + ' 구간, 요율 ' + pct(br.r * 100, 1) + '%)</caption><tbody>';
    html += '<tr><td>중개보수 상한</td><td class="num">' + won(brFee) + '</td></tr>';
    if (br.cap > 0) {
      html += '<tr><td>한도액</td><td class="num">' + won(br.cap) + ' 이내</td></tr>';
    }
    html += '<tr><td>부가세 (10%)</td><td class="num">' + won(brVat) + '</td></tr>';
    html += '<tr class="ta-sum"><td>부가세 포함 합계</td><td class="num">' + won(brTotal) + '</td></tr>';
    html += '</tbody></table>';

    html += '<table class="ta-table"><caption>매수 시 필요한 총자금 (대출·등기비용 제외)</caption><tbody>';
    html += '<tr><td>매수가격</td><td class="num">' + won(p) + '</td></tr>';
    html += '<tr><td>취득세 합계</td><td class="num">' + won(acqTotal) + '</td></tr>';
    html += '<tr><td>중개보수 (부가세 포함)</td><td class="num">' + won(brTotal) + '</td></tr>';
    html += '<tr class="ta-sum"><td>합계</td><td class="num">' + won(allIn) + '</td></tr>';
    html += '</tbody></table>';

    tOut.innerHTML = html;

    var notes = [];
    if (group === 'office') {
      notes.push('<b>오피스텔(업무시설)</b>은 건축물대장 용도가 주택이 아니어서 주택 세율(1~3%)이 아닌 일반 건축물 표준세율 4%가 적용됩니다. 여기에 지방교육세 0.4%와 농어촌특별세 0.2%를 더해 4.6%입니다.');
      notes.push('농어촌특별세 비과세(전용 85㎡ 이하)는 <b>주택에만</b> 해당됩니다. 전용면적이 좁아도 오피스텔은 0.2%가 붙습니다.');
      notes.push('<b>다주택 중과(8%·12%)는 주택</b>을 살 때만 적용됩니다. 오피스텔 자체는 몇 채를 보유해도 4.6%입니다. 다만 재산세가 주택분으로 과세되는 주거용 오피스텔은 나중에 주택을 살 때 주택 수에 가산됩니다.');
      notes.push('중개보수는 전용 85㎡ 이하 오피스텔 매매 상한요율 0.5%로 계산했습니다. 전용 85㎡ 초과이거나 입식부엌·전용 욕실을 갖추지 못하면 거래금액의 0.9% 이내에서 협의합니다.');
      notes.push('지방자치단체 조례로 취득세와 지방교육세를 50% 범위에서 조정할 수 있어 실제 고지액은 조금 달라질 수 있습니다. 위택스나 관할 구청에서 확인하세요.');
    } else {
      if (group === 'heavy') {
        notes.push('<b>다주택 중과</b>가 적용되었습니다. 취득 후 1세대 주택 수와 조정대상지역 지정 여부로 세율이 달라지고, 중과 시 지방교육세는 0.4%, 농어촌특별세는 85㎡ 초과일 때 0.6~1.0%로 고정됩니다.');
      }
      if (kind === 'adj2' && !temp2) {
        notes.push('이사·학업·취업 때문에 일시적으로 2주택이 되는 경우, 기한 안에 종전 주택을 처분하면 1~3%가 적용됩니다. 위 <b>일시적 2주택</b>에 체크해 비교해 보세요.');
      }
      if (p > 600000000 && p <= 900000000 && group === 'general') {
        notes.push('6억 초과~9억 이하 구간은 <b>(매수가격 × 2/3억원 − 3)%</b>로 세율이 올라갑니다. 세율은 소수점 다섯째 자리에서 반올림해 넷째 자리까지 적용합니다.');
      }
      if (over85) {
        notes.push('전용면적 85㎡ 초과 주택은 농어촌특별세가 붙습니다. 85㎡ 이하 국민주택규모는 비과세입니다.');
      } else {
        notes.push('전용면적 85㎡ 이하 주택은 농어촌특별세가 비과세입니다(국민주택규모).');
      }
      notes.push('생애최초 감면(최대 200만원, 소형주택 300만원)·법인·증여·상속은 반영하지 않았습니다. 실제 고지액은 위택스나 관할 구청에서 확인하세요.');
    }
    tNote.innerHTML = notes.join('<br>');
  }

  [tPrice].forEach(function (el) { if (el) el.addEventListener('input', taxRender); });
  [tProp, tKind, tArea].forEach(function (el) { if (el) el.addEventListener('change', taxRender); });
  if (tTemp2) tTemp2.addEventListener('change', taxRender);
  taxRender();

  /* =========================================================
     3) 배당 세후 실수령액 · 비과세(감액) 배당 비교
     ========================================================= */
  var dBase = $('#d-base');
  var dAlt = $('#d-alt');
  var dOut = $('#d-out');
  var dNote = $('#d-note');
  var dPrice = $('#d-price');
  var dRate = $('#d-rate');
  var dQty = $('#d-qty');
  var dApply = $('#d-apply');
  var dCalc = $('#d-calc');

  function divPreview() {
    var price = numFrom(dPrice);
    var rate = numFrom(dRate);
    var qty = numFrom(dQty);
    if (!dCalc) return;
    if (price > 0 && rate > 0 && qty > 0) {
      dCalc.innerHTML = '주가 ' + won(price) + ' × ' + qty.toLocaleString('ko-KR') + '주 × 배당률 ' + pct(rate, 2) + '% = <b>' + won(price * rate / 100 * qty) + '</b>';
    } else {
      dCalc.innerHTML = '주가·배당률·수량을 모두 입력하면 세전 배당금이 계산됩니다.';
    }
  }

  function divRender() {
    var base = numFrom(dBase);
    var altRate = parseFloat(dAlt.value);
    if (!isFinite(altRate)) altRate = 0;

    if (base <= 0) {
      dOut.innerHTML = '<p class="ta-err">세전 배당금을 입력하면 두 경우의 실수령액이 비교됩니다.</p>';
      dNote.innerHTML = '';
      return;
    }

    var generalTax = base * 0.154;
    var generalNet = base - generalTax;
    var altTax = base * altRate;
    var altNet = base - altTax;
    var save = generalNet === 0 ? 0 : (altNet / generalNet - 1) * 100;
    var diff = altNet - generalNet;

    var altLabel = altRate === 0 ? '비과세 배당 (0%)' : '고배당 분리과세 (' + pct(altRate * 100, 0) + '%)';
    var badge = altRate === 0
      ? '<span class="ta-badge ok">세금 0원</span>'
      : '<span class="ta-badge plain">분리과세 적용</span>';

    var html = '';
    html += '<div class="ta-res-head"><span class="ta-res-label">' + esc(altLabel) + ' 세후 실수령액</span>' + badge + '</div>';
    html += '<span class="ta-big is-acc">' + won(altNet) + '</span>';
    html += '<p class="ta-sub">세전 ' + won(base) + ' → 일반 배당이면 ' + won(generalNet) + ' · 차이 <b>+' + won(diff) + '</b> (+' + pct(save, 1) + '%)</p>';

    html += '<table class="ta-table"><caption>세후 실수령액 비교</caption><thead><tr><th>구분</th><th>세율</th><th>세금</th><th>실수령</th></tr></thead><tbody>';
    html += '<tr><td>일반 배당</td><td class="num">15.4%</td><td class="num">-' + won(generalTax) + '</td><td class="num">' + won(generalNet) + '</td></tr>';
    html += '<tr><td>' + esc(altLabel) + '</td><td class="num">' + pct(altRate * 100, 1) + '%</td><td class="num">' + (altTax > 0 ? '-' + won(altTax) : '0원') + '</td><td class="num">' + won(altNet) + '</td></tr>';
    html += '<tr class="ta-sum"><td>절세액</td><td class="num">-</td><td class="num">' + won(generalTax - altTax) + '</td><td class="num">+' + won(diff) + '</td></tr>';
    html += '</tbody></table>';

    dOut.innerHTML = html;

    var notes = [];
    if (altRate === 0) {
      notes.push('15.4%는 <b>소득세 14% + 지방소득세 1.4%</b>입니다. 비과세 배당이면 이 15.4%를 떼지 않아 실수령액이 18.2% 늘어납니다.');
    }
    notes.push('비과세·감액 배당은 회사가 요건을 갖춰 신청한 배당에만 적용됩니다. 내 종목이 대상인지 증권사 공지로 확인하세요.');
    if (base > 20000000) {
      notes.push('금융소득(이자+배당)이 연 2,000만원을 넘으면 <b>종합과세</b> 대상이 되어 실제 세부담이 달라질 수 있습니다. 이 계산기는 원천징수 세율만 비교합니다.');
    }
    notes.push('배당소득 분리과세(고배당기업)는 5월 종합소득세 신고 때 신청해야 혜택을 받습니다.');
    dNote.innerHTML = notes.join('<br>');
  }

  if (dBase) dBase.addEventListener('input', divRender);
  if (dAlt) dAlt.addEventListener('change', divRender);
  [dPrice, dRate, dQty].forEach(function (el) { if (el) el.addEventListener('input', divPreview); });
  if (dApply) {
    dApply.addEventListener('click', function () {
      var price = numFrom(dPrice), rate = numFrom(dRate), qty = numFrom(dQty);
      if (price <= 0 || rate <= 0 || qty <= 0) {
        dApply.blur();
        dCalc.innerHTML = '<span class="ta-err">주가·배당률·수량을 모두 입력해 주세요.</span>';
        return;
      }
      dBase.value = commaDigits(String(Math.round(price * rate / 100 * qty)));
      divRender();
      dBase.focus({ preventScroll: true });
    });
  }
  divPreview();
  divRender();

  /* =========================================================
     4) 주택청약 가점 (84점)
     ========================================================= */
  var kHome = $('#k-home');
  var kFamily = $('#k-family');
  var kAccount = $('#k-account');
  var kSpouse = $('#k-spouse');
  var kOut = $('#k-out');
  var kNote = $('#k-note');

  function cheongyakRender() {
    var home = parseInt(kHome.value, 10) || 0;
    var family = parseInt(kFamily.value, 10) || 0;
    var account = parseInt(kAccount.value, 10) || 0;
    var spouse = parseInt(kSpouse.value, 10) || 0;

    var accountTotal = Math.min(17, account + spouse);
    var total = home + family + accountTotal;

    var html = '';
    html += '<div class="ta-res-head"><span class="ta-res-label">청약 가점 합계</span>';
    html += '<span class="ta-badge ' + (total >= 60 ? 'ok' : total >= 40 ? 'warn' : 'plain') + '">84점 만점</span></div>';
    html += '<span class="ta-big is-acc">' + total + '<small>점</small></span>';
    html += '<p class="ta-sub">무주택 ' + home + ' + 부양가족 ' + family + ' + 통장 ' + accountTotal + ' = ' + total + '점 (만점 대비 ' + pct(total / 84 * 100, 0) + '%)</p>';

    html += '<div class="ta-gauges">';
    [['무주택 기간', home, 32], ['부양가족 수', family, 35], ['청약통장 가입기간', accountTotal, 17]].forEach(function (row) {
      var w = Math.max(0, Math.min(100, row[1] / row[2] * 100));
      html += '<div class="ta-gauge"><div class="ta-gauge-top"><span>' + row[0] + '</span><b>' + row[1] + ' / ' + row[2] + '점</b></div>';
      html += '<div class="ta-gauge-bar"><span style="width:' + w.toFixed(1) + '%"></span></div></div>';
    });
    html += '</div>';

    html += '<table class="ta-table"><caption>항목별 점수</caption><thead><tr><th>항목</th><th>점수</th><th>만점</th></tr></thead><tbody>';
    html += '<tr><td>무주택 기간</td><td class="num">' + home + '점</td><td class="num">32점</td></tr>';
    html += '<tr><td>부양가족 수</td><td class="num">' + family + '점</td><td class="num">35점</td></tr>';
    html += '<tr><td>청약통장 가입기간' + (spouse > 0 ? ' (배우자 ' + spouse + '점 포함)' : '') + '</td><td class="num">' + accountTotal + '점</td><td class="num">17점</td></tr>';
    html += '<tr class="ta-sum"><td>합계</td><td class="num">' + total + '점</td><td class="num">84점</td></tr>';
    html += '</tbody></table>';

    kOut.innerHTML = html;

    var notes = [];
    if (home === 0 && kHome.value === '0') {
      notes.push('만 30세 미만 미혼이거나 세대에 주택이 있으면 무주택 기간은 0점입니다. 무주택 기간은 만 30세가 된 날(30세 전 혼인 시 혼인신고일)부터 셉니다.');
    }
    if (spouse > 0) {
      notes.push('배우자 통장 가점은 배우자 가입기간의 50%를 점수표로 환산해 최대 3점까지 더하고, 본인 점수와 합쳐 17점을 넘지 않습니다.');
    }
    notes.push('당첨 커트라인은 단지·지역·공고마다 달라서 점수만으로 당첨 여부를 단정할 수 없습니다. 청약홈 가점계산기와 모집공고문으로 최종 확인하세요.');
    kNote.innerHTML = notes.join('<br>');
  }

  [kHome, kFamily, kAccount, kSpouse].forEach(function (el) {
    if (el) el.addEventListener('change', cheongyakRender);
  });

  /* 가점 예시 프리셋 */
  $$('.ta-chip[data-gj]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = btn.getAttribute('data-gj').split(',');
      kHome.value = v[0];
      kFamily.value = v[1];
      kAccount.value = v[2];
      kSpouse.value = v[3] || '0';
      cheongyakRender();
    });
  });

  cheongyakRender();

  /* =========================================================
     5) 연말정산 · 신용/체크카드 황금비율
     ========================================================= */
  var ySalary = $('#y-salary');
  var yKids = $('#y-kids');
  var yCredit = $('#y-credit');
  var yCheck = $('#y-check');
  var yMarket = $('#y-market');
  var yOut = $('#y-out');
  var yNote = $('#y-note');

  var BRACKETS = [
    { label: '1,400만원 이하', rate: 0.06 },
    { label: '1,400만 ~ 5,000만원', rate: 0.15 },
    { label: '5,000만 ~ 8,800만원', rate: 0.24 },
    { label: '8,800만 ~ 1.5억원', rate: 0.35 },
    { label: '1.5억 ~ 3억원', rate: 0.38 },
    { label: '3억 ~ 5억원', rate: 0.40 },
    { label: '5억 ~ 10억원', rate: 0.42 },
    { label: '10억원 초과', rate: 0.45 }
  ];

  function cardLimit(salary, kids) {
    var over = salary > 70000000;
    if (!over) return kids >= 2 ? 4000000 : kids === 1 ? 3500000 : 3000000;
    return kids >= 2 ? 3000000 : kids === 1 ? 2750000 : 2500000;
  }

  function yearendRender() {
    var salary = numFrom(ySalary);
    var kids = parseInt(yKids.value, 10) || 0;
    var credit = numFrom(yCredit);
    var check = numFrom(yCheck);
    var market = numFrom(yMarket);

    if (salary <= 0) {
      yOut.innerHTML = '<p class="ta-err">연간 총급여액을 입력하면 소득공제액이 바로 계산됩니다.</p>';
      yNote.innerHTML = '';
      return;
    }

    var threshold = salary * 0.25;
    var total = credit + check + market;
    var progress = threshold > 0 ? total / threshold * 100 : 0;
    var remain = Math.max(0, threshold - total);
    var limit = cardLimit(salary, kids);

    /* 최저사용금액(총급여 25%)은 낮은 공제율부터 차감: 신용 → 체크·현금 → 전통시장·대중교통 */
    var t = threshold;
    var creditBase = Math.max(0, credit - t);
    t = Math.max(0, t - credit);
    var checkBase = Math.max(0, check - t);
    t = Math.max(0, t - check);
    var marketBase = Math.max(0, market - t);

    var creditDed = creditBase * 0.15;
    var checkDed = checkBase * 0.30;
    var marketDed = marketBase * 0.40;
    var raw = creditDed + checkDed + marketDed;

    var baseDed = Math.min(raw, limit);
    var extra = 0;
    if (raw > limit) {
      var extraCap = salary <= 70000000 ? 3000000 : 2000000;
      extra = Math.min(raw - limit, Math.min(marketDed, extraCap));
    }
    var ded = baseDed + extra;

    var passed = total >= threshold;
    var capped = raw >= limit;

    var html = '';
    html += '<div class="ta-res-head"><span class="ta-res-label">예상 소득공제액 (한도 반영)</span>';
    html += '<span class="ta-badge ' + (passed ? 'ok' : 'warn') + '">' + (passed ? '25% 문턱 통과' : '문턱 미달') + '</span></div>';
    html += '<span class="ta-big' + (ded > 0 ? ' is-acc' : '') + '">' + won(ded) + '</span>';
    html += '<p class="ta-sub">총 사용액 ' + won(total) + ' · 문턱 ' + won(threshold) + ' (달성률 ' + pct(progress, 0) + '%)</p>';

    html += '<div class="ta-gauge"><div class="ta-gauge-top"><span>25% 문턱 달성률</span><b>' + pct(progress, 0) + '%</b></div>';
    html += '<div class="ta-gauge-bar"><span style="width:' + Math.max(0, Math.min(100, progress)).toFixed(1) + '%"></span></div></div>';

    /* 사용액 구성 */
    var compTotal = total > 0 ? total : 1;
    html += '<div class="ta-stack" role="img" aria-label="사용액 구성">';
    if (credit > 0) html += '<span class="s-credit" style="width:' + (credit / compTotal * 100).toFixed(1) + '%"></span>';
    if (check > 0) html += '<span class="s-check" style="width:' + (check / compTotal * 100).toFixed(1) + '%"></span>';
    if (market > 0) html += '<span class="s-market" style="width:' + (market / compTotal * 100).toFixed(1) + '%"></span>';
    html += '</div>';
    html += '<ul class="ta-legend"><li><i style="background:#0b63c5"></i>신용 ' + won(credit) + '</li><li><i style="background:#2e9e6b"></i>체크·현금 ' + won(check) + '</li><li><i style="background:#d4a017"></i>전통시장·대중교통 ' + won(market) + '</li></ul>';

    /* 판정 */
    var vcls, vttl, vmsg;
    if (!passed) {
      vcls = 'is-wait';
      vttl = '아직 문턱 전';
      vmsg = '아직 문턱까지 <b>' + won(remain) + '</b> 남았어요. 문턱을 넘기 전까지 쓴 금액은 소득공제가 <b>0원</b>입니다. 남은 금액은 혜택 좋은 <b>신용카드</b>로 채우는 게 유리해요 — 어차피 공제 대상이 아닌 구간이라면 카드 자체 혜택(포인트·할인)이 그대로 남기 때문입니다.';
    } else if (capped) {
      vcls = 'is-cap';
      vttl = '한도 도달';
      vmsg = '소득공제 한도(' + won(limit) + ')를 이미 채웠어요. 더 써도 소득공제는 늘지 않으니, 이제는 <b>카드 혜택이 큰 쪽</b>으로 쓰세요. 전통시장·대중교통 사용분은 한도와 별도로 조금 더 인정됩니다.';
    } else if (credit >= threshold) {
      vcls = 'is-good';
      vttl = '25% 문턱 통과 · 지금부터는 체크';
      vmsg = '25% 문턱을 <b>신용카드만으로</b> 채웠어요. 이제부터 쓰는 금액은 공제율이 2배(15% → 30%)인 <b>체크카드·현금영수증</b>이 유리합니다. 전통시장·대중교통은 40%예요.';
    } else {
      vcls = 'is-good';
      vttl = '25% 문턱 통과 · 지금부터는 체크';
      vmsg = '25% 문턱을 넘었어요. 남은 금액과 앞으로 쓸 금액은 공제율이 2배(15% → 30%)인 <b>체크카드·현금영수증</b>이 유리합니다. 전통시장·대중교통은 40%예요.';
    }
    html += '<div class="ta-verdict ' + vcls + '"><span class="ta-verdict-ttl">' + vttl + '</span>' + vmsg + '</div>';

    /* 내역 */
    html += '<div class="ta-scroll"><table class="ta-table"><caption>공제 내역 (문턱 차감 후)</caption><thead><tr><th>구분</th><th>사용액</th><th>공제 대상</th><th>공제액</th></tr></thead><tbody>';
    html += '<tr><td>신용카드 <span class="ta-rate">15%</span></td><td class="num">' + won(credit) + '</td><td class="num">' + won(creditBase) + '</td><td class="num">' + won(creditDed) + '</td></tr>';
    html += '<tr><td>체크카드·현금영수증 <span class="ta-rate">30%</span></td><td class="num">' + won(check) + '</td><td class="num">' + won(checkBase) + '</td><td class="num">' + won(checkDed) + '</td></tr>';
    html += '<tr><td>전통시장·대중교통 <span class="ta-rate">40%</span></td><td class="num">' + won(market) + '</td><td class="num">' + won(marketBase) + '</td><td class="num">' + won(marketDed) + '</td></tr>';
    html += '<tr><td>공제액 합계</td><td class="num">-</td><td class="num">-</td><td class="num">' + won(raw) + '</td></tr>';
    html += '<tr><td>적용 한도' + (kids > 0 ? ' (자녀 ' + (kids >= 2 ? '2명 이상' : '1명') + ')' : '') + '</td><td class="num">-</td><td class="num">-</td><td class="num">' + won(limit) + '</td></tr>';
    if (extra > 0) {
      html += '<tr><td>한도 밖 추가공제</td><td class="num">-</td><td class="num">-</td><td class="num">+' + won(extra) + '</td></tr>';
    }
    html += '<tr class="ta-sum"><td>최종 소득공제액</td><td class="num">-</td><td class="num">-</td><td class="num">' + won(ded) + '</td></tr>';
    html += '</tbody></table></div>';

    /* 절세 효과 */
    html += '<table class="ta-table"><caption>과세표준 구간별 예상 절세액 (지방소득세 10% 포함)</caption><thead><tr><th>과세표준</th><th>소득세율</th><th>예상 절세액</th></tr></thead><tbody>';
    BRACKETS.forEach(function (b) {
      html += '<tr><td>' + b.label + '</td><td class="num">' + (b.rate * 100) + '%</td><td class="num">' + won(ded * b.rate * 1.1) + '</td></tr>';
    });
    html += '</tbody></table>';

    yOut.innerHTML = html;

    var notes = [];
    notes.push('소득공제는 세금을 바로 돌려주는 게 아니라 <b>과세표준을 줄여 주는</b> 제도입니다. 실제 환급액은 위 표에서 본인 과세표준 구간의 값과 비슷해집니다.');
    if (raw >= limit) {
      notes.push('한도(' + won(limit) + ')에 닿았습니다. 기본은 총급여 7,000만원 이하 300만원, 초과 250만원이고, 2026년 사용분부터 20세 이하 자녀가 있으면 한도가 올라갑니다.');
    }
    notes.push('보험료·국민연금·세금·공과금·자동차 구입비·아파트 관리비·상품권 구입 등은 공제 대상이 아니니 빼고 넣으세요. 국외 사용분도 제외됩니다.');
    notes.push('본인과 기본공제대상 가족(배우자·직계존비속)의 카드 사용액은 합산할 수 있습니다. 실제 반영 금액은 연말정산 간소화 서비스에서 확인하세요.');
    yNote.innerHTML = notes.join('<br>');
  }

  [ySalary, yCredit, yCheck, yMarket].forEach(function (el) {
    if (el) el.addEventListener('input', yearendRender);
  });
  if (yKids) yKids.addEventListener('change', yearendRender);
  yearendRender();

  /* ---------- 시작 탭 ---------- */
  var startTab = (location.hash || '').replace('#', '');
  activate(TABS.indexOf(startTab) >= 0 ? startTab : 'card', false);
})();
