---
title: 재테크 계산기 5종
date: 2026-12-09 09:00:00
type: page
comments: false
toc:
  enable: false
description: 카드 피킹률, 주택·오피스텔 취득세·중개보수, 배당 세후 실수령액, 주택청약 가점, 연말정산 카드 공제까지 바로 계산해 보는 계산기 모음입니다. 2026년 12월 기준 세율·요율표를 반영했습니다.
---

<div class="tools-app" id="toolsApp">
<link rel="stylesheet" href="/tools/tools.css">
<p class="ta-lead"><strong>카드, 집, 배당, 청약, 연말정산</strong> — 돈이 새는지 버는지 따져 볼 때 늘 나오는 계산 다섯 가지를 한 페이지에 모았습니다. 값을 넣으면 바로 계산되고, 위 탭이나 링크(<code>#card</code>·<code>#tax</code>·<code>#dividend</code>·<code>#cheongyak</code>·<code>#yearend</code>)로 원하는 계산기만 골라 공유할 수 있습니다. 세율과 요율은 <strong>2026년 12월 기준</strong>입니다.</p>
<nav class="ta-tabs" role="tablist" aria-label="계산기 선택">
<button type="button" class="ta-tab is-on" id="tab-card" data-tab="card" role="tab" aria-selected="true" aria-controls="panel-card"><span class="ta-tab-ico" aria-hidden="true">💳</span>카드 피킹률</button>
<button type="button" class="ta-tab" id="tab-tax" data-tab="tax" role="tab" aria-selected="false" aria-controls="panel-tax"><span class="ta-tab-ico" aria-hidden="true">🏠</span>취득세·중개보수</button>
<button type="button" class="ta-tab" id="tab-dividend" data-tab="dividend" role="tab" aria-selected="false" aria-controls="panel-dividend"><span class="ta-tab-ico" aria-hidden="true">💰</span>배당 실수령</button>
<button type="button" class="ta-tab" id="tab-cheongyak" data-tab="cheongyak" role="tab" aria-selected="false" aria-controls="panel-cheongyak"><span class="ta-tab-ico" aria-hidden="true">🎯</span>청약 가점</button>
<button type="button" class="ta-tab" id="tab-yearend" data-tab="yearend" role="tab" aria-selected="false" aria-controls="panel-yearend"><span class="ta-tab-ico" aria-hidden="true">🧾</span>연말정산</button>
</nav>
<section class="ta-panel is-on" id="panel-card" role="tabpanel" aria-labelledby="tab-card">
<h3 class="ta-h3">카드 피킹률 · 전월실적 계산기</h3>
<p class="ta-desc">월 이용금액과 월 혜택금액만 넣으면 내 카드가 실제로 몇 %를 돌려주는지 나옵니다. 연회비를 12로 나눠 빼면 '실질' 피킹률이 됩니다.</p>
<div class="ta-grid">
<label class="ta-field" for="c-spend"><span class="ta-label">월 이용금액</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="c-spend" type="text" inputmode="numeric" autocomplete="off" value="1,000,000"><span class="ta-unit">원</span></span></label>
<label class="ta-field" for="c-benefit"><span class="ta-label">월 혜택금액 (할인 + 적립)</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="c-benefit" type="text" inputmode="numeric" autocomplete="off" value="10,000"><span class="ta-unit">원</span></span></label>
<label class="ta-field" for="c-fee"><span class="ta-label">연회비</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="c-fee" type="text" inputmode="numeric" autocomplete="off" value="0"><span class="ta-unit">원</span></span><span class="ta-hint" id="c-spend-hint">연회비가 없는 카드면 0원으로 두세요.</span></label>
</div>
<div class="ta-presets" aria-label="월 이용금액 예시">
<button type="button" class="ta-chip" data-fill="c-spend" data-val="300000">월 30만</button>
<button type="button" class="ta-chip" data-fill="c-spend" data-val="500000">월 50만</button>
<button type="button" class="ta-chip" data-fill="c-spend" data-val="1000000">월 100만</button>
<button type="button" class="ta-chip" data-fill="c-spend" data-val="2000000">월 200만</button>
</div>
<div class="ta-presets" aria-label="연회비 예시">
<button type="button" class="ta-chip" data-fill="c-fee" data-val="0">연회비 0원</button>
<button type="button" class="ta-chip" data-fill="c-fee" data-val="10000">1만원</button>
<button type="button" class="ta-chip" data-fill="c-fee" data-val="20000">2만원</button>
<button type="button" class="ta-chip" data-fill="c-fee" data-val="30000">3만원</button>
</div>
<label class="ta-check" for="c-feeReflect"><input type="checkbox" id="c-feeReflect" checked><span>연회비를 피킹률에 반영 (월 환산해서 빼기)</span></label>
<div class="ta-res" id="c-out" aria-live="polite"></div>
<div class="ta-note" id="c-note"></div>
<div class="ta-links"><p class="ta-links-title">함께 보면 좋은 글</p><ul><li><a href="/2026/12/04/finance/엔화-환율-820원대-19년-만에-최저-트래블카드-4종-수수료-비교/">트래블카드 4종 수수료 비교</a> — 환전 수수료까지 카드 비용으로 따져 보기</li><li><a href="/2026/12/05/finance/연말정산-미리보기-12월-18일-마감-2026년-달라진-공제-총정리/">2026년 연말정산 달라진 공제</a> — 카드 사용액 소득공제와 함께 보기</li></ul></div>
</section>
<section class="ta-panel" id="panel-tax" role="tabpanel" aria-labelledby="tab-tax">
<h3 class="ta-h3">취득세 · 중개보수 계산기 (주택 · 오피스텔)</h3>
<p class="ta-desc">매수가격과 취득 대상만 넣으면 취득세·지방교육세·농어촌특별세와 법정 상한 중개보수가 한 번에 나옵니다. 주택은 주택 수·면적에 따라 1~3%(중과 8·12%), 오피스텔(업무시설)은 면적·주택 수와 무관하게 4.6%입니다. 매수 전에 필요한 현금을 가늠할 때 쓰세요.</p>
<div class="ta-grid">
<label class="ta-field" for="t-prop"><span class="ta-label">취득 대상</span><select class="ta-sel" id="t-prop"><option value="house">주택 (아파트·단독·다세대)</option><option value="office">오피스텔 (업무시설 · 4.6%)</option></select><span class="ta-hint" id="t-prop-hint">주택은 1~3% 세율과 면적에 따른 농어촌특별세가 적용됩니다.</span></label>
<label class="ta-field" for="t-price"><span class="ta-label">매수가격</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="t-price" type="text" inputmode="numeric" autocomplete="off" value="700,000,000"><span class="ta-unit">원</span></span></label>
<label class="ta-field" id="t-kind-wrap" for="t-kind"><span class="ta-label">취득 후 주택 수 · 지역</span><select class="ta-sel" id="t-kind"><option value="one">1주택 (무주택 → 1주택, 1~3%)</option><option value="adj2">조정대상지역 2주택 (8%)</option><option value="non2">비조정대상지역 2주택 (1~3%)</option><option value="adj3">조정대상지역 3주택 (12%)</option><option value="non3">비조정대상지역 3주택 (8%)</option><option value="multi4">4주택 이상 (12%)</option></select></label>
<label class="ta-field" id="t-area-wrap" for="t-area"><span class="ta-label">전용면적</span><select class="ta-sel" id="t-area"><option value="under">85㎡ 이하 (국민주택규모)</option><option value="over">85㎡ 초과</option></select></label>
<div class="ta-field" id="t-temp2-wrap"><span class="ta-label">일시적 2주택</span><label class="ta-check" for="t-temp2"><input type="checkbox" id="t-temp2"><span>종전 주택을 기한 안에 처분할 예정 (조정대상지역 2주택에만 적용)</span></label></div>
</div>
<div class="ta-presets" aria-label="매수가격 예시">
<button type="button" class="ta-chip" data-fill="t-price" data-val="300000000">3억</button>
<button type="button" class="ta-chip" data-fill="t-price" data-val="500000000">5억</button>
<button type="button" class="ta-chip" data-fill="t-price" data-val="700000000">7억</button>
<button type="button" class="ta-chip" data-fill="t-price" data-val="900000000">9억</button>
<button type="button" class="ta-chip" data-fill="t-price" data-val="1200000000">12억</button>
</div>
<div class="ta-res" id="t-out" aria-live="polite"></div>
<div class="ta-note" id="t-note"></div>
<div class="ta-links"><p class="ta-links-title">이어서 확인할 것</p><ul><li><a href="#cheongyak" data-tab-link="cheongyak">주택청약 가점 계산기</a> — 매수 전에 청약 기회를 먼저 따져 보기</li><li><a href="https://www.wetax.go.kr" target="_blank" rel="noopener">위택스</a> — 실제 고지·납부 금액 확인</li></ul></div>
</section>
<section class="ta-panel" id="panel-dividend" role="tabpanel" aria-labelledby="tab-dividend">
<h3 class="ta-h3">배당 세후 실수령액 · 비과세 배당 비교 계산기</h3>
<p class="ta-desc">세전 배당금을 넣으면 일반 배당(15.4% 원천징수)과 비과세·감액 배당(0%)의 실수령액 차이를 바로 보여 줍니다.</p>
<div class="ta-grid">
<label class="ta-field" for="d-base"><span class="ta-label">세전 배당금</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="d-base" type="text" inputmode="numeric" autocomplete="off" value="1,000,000"><span class="ta-unit">원</span></span></label>
<label class="ta-field" for="d-alt"><span class="ta-label">비교할 세율</span><select class="ta-sel" id="d-alt"><option value="0">비과세 배당 (0%)</option><option value="0.14">고배당 분리과세 (14%)</option></select></label>
</div>
<div class="ta-presets" aria-label="세전 배당금 예시">
<button type="button" class="ta-chip" data-fill="d-base" data-val="300000">30만</button>
<button type="button" class="ta-chip" data-fill="d-base" data-val="1000000">100만</button>
<button type="button" class="ta-chip" data-fill="d-base" data-val="3000000">300만</button>
<button type="button" class="ta-chip" data-fill="d-base" data-val="10000000">1,000만</button>
</div>
<details class="ta-details"><summary>주가·배당률·수량으로 계산하기</summary>
<div class="ta-grid">
<label class="ta-field" for="d-price"><span class="ta-label">주가</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="d-price" type="text" inputmode="numeric" autocomplete="off" value=""><span class="ta-unit">원</span></span></label>
<label class="ta-field" for="d-rate"><span class="ta-label">배당률</span><span class="ta-input-wrap"><input class="ta-in has-unit" id="d-rate" type="text" inputmode="decimal" autocomplete="off" value=""><span class="ta-unit">%</span></span></label>
<label class="ta-field" for="d-qty"><span class="ta-label">보유 수량</span><span class="ta-input-wrap"><input class="ta-in has-unit" id="d-qty" type="text" inputmode="numeric" autocomplete="off" value=""><span class="ta-unit">주</span></span></label>
</div>
<p class="ta-hint" id="d-calc"></p>
<button type="button" class="ta-chip ta-chip-solid" id="d-apply">이 금액을 세전 배당금에 넣기</button>
</details>
<div class="ta-res" id="d-out" aria-live="polite"></div>
<div class="ta-note" id="d-note"></div>
<div class="ta-links"><p class="ta-links-title">함께 보면 좋은 글</p><ul><li><a href="/2026/12/08/finance/비과세-배당-4대-금융지주-배당소득-분리과세-총정리/">4대 금융지주 비과세 배당 — 배당소득세 0원의 조건</a></li><li><a href="/2026/12/06/finance/금융자산-10억-부자-54만-5천명-인구-1퍼센트-돌파-2026-한국-부자-보고서-해설/">금융자산 10억, 누가 갖고 있나 (2026 부자 보고서)</a></li></ul></div>
</section>
<section class="ta-panel" id="panel-cheongyak" role="tabpanel" aria-labelledby="tab-cheongyak">
<h3 class="ta-h3">주택청약 가점 계산기 (84점 만점)</h3>
<p class="ta-desc">무주택 기간 32점 + 부양가족 수 35점 + 청약통장 가입기간 17점. 세 칸만 고르면 내 가점이 나옵니다.</p>
<div class="ta-grid">
<label class="ta-field" for="k-home"><span class="ta-label">무주택 기간</span><select class="ta-sel" id="k-home"><option value="0">유주택 · 만 30세 미만 미혼 (0점)</option><option value="2">1년 미만 (2점)</option><option value="4">1년 이상 ~ 2년 미만 (4점)</option><option value="6">2년 이상 ~ 3년 미만 (6점)</option><option value="8">3년 이상 ~ 4년 미만 (8점)</option><option value="10" selected>4년 이상 ~ 5년 미만 (10점)</option><option value="12">5년 이상 ~ 6년 미만 (12점)</option><option value="14">6년 이상 ~ 7년 미만 (14점)</option><option value="16">7년 이상 ~ 8년 미만 (16점)</option><option value="18">8년 이상 ~ 9년 미만 (18점)</option><option value="20">9년 이상 ~ 10년 미만 (20점)</option><option value="22">10년 이상 ~ 11년 미만 (22점)</option><option value="24">11년 이상 ~ 12년 미만 (24점)</option><option value="26">12년 이상 ~ 13년 미만 (26점)</option><option value="28">13년 이상 ~ 14년 미만 (28점)</option><option value="30">14년 이상 ~ 15년 미만 (30점)</option><option value="32">15년 이상 (32점)</option></select></label>
<label class="ta-field" for="k-family"><span class="ta-label">부양가족 수 (본인 제외)</span><select class="ta-sel" id="k-family"><option value="5">0명 (5점)</option><option value="10" selected>1명 (10점)</option><option value="15">2명 (15점)</option><option value="20">3명 (20점)</option><option value="25">4명 (25점)</option><option value="30">5명 (30점)</option><option value="35">6명 이상 (35점)</option></select></label>
<label class="ta-field" for="k-account"><span class="ta-label">청약통장 가입기간 (본인)</span><select class="ta-sel" id="k-account"><option value="1">6개월 미만 (1점)</option><option value="2">6개월 이상 ~ 1년 미만 (2점)</option><option value="3">1년 이상 ~ 2년 미만 (3점)</option><option value="4">2년 이상 ~ 3년 미만 (4점)</option><option value="5" selected>3년 이상 ~ 4년 미만 (5점)</option><option value="6">4년 이상 ~ 5년 미만 (6점)</option><option value="7">5년 이상 ~ 6년 미만 (7점)</option><option value="8">6년 이상 ~ 7년 미만 (8점)</option><option value="9">7년 이상 ~ 8년 미만 (9점)</option><option value="10">8년 이상 ~ 9년 미만 (10점)</option><option value="11">9년 이상 ~ 10년 미만 (11점)</option><option value="12">10년 이상 ~ 11년 미만 (12점)</option><option value="13">11년 이상 ~ 12년 미만 (13점)</option><option value="14">12년 이상 ~ 13년 미만 (14점)</option><option value="15">13년 이상 ~ 14년 미만 (15점)</option><option value="16">14년 이상 ~ 15년 미만 (16점)</option><option value="17">15년 이상 (17점)</option></select></label>
<label class="ta-field" for="k-spouse"><span class="ta-label">배우자 통장 가점 (선택)</span><select class="ta-sel" id="k-spouse"><option value="0">배우자 없음 · 미가입 (0점)</option><option value="1">배우자 가입기간 1년 미만 (1점)</option><option value="2">1년 이상 ~ 2년 미만 (2점)</option><option value="3">2년 이상 (3점)</option></select></label>
</div>
<div class="ta-presets" aria-label="가점 예시">
<button type="button" class="ta-chip" data-gj="10,10,7,0">예시 · 30대 초반, 자녀 1명, 통장 5년</button>
<button type="button" class="ta-chip" data-gj="22,15,14,0">예시 · 40대, 자녀 2명, 통장 12년</button>
<button type="button" class="ta-chip" data-gj="32,20,17,3">예시 · 장기 무주택, 통장 15년 이상</button>
</div>
<div class="ta-res" id="k-out" aria-live="polite"></div>
<div class="ta-note" id="k-note"></div>
<div class="ta-links"><p class="ta-links-title">이어서 확인할 것</p><ul><li><a href="#tax" data-tab-link="tax">취득세·중개보수 계산기</a> — 당첨 뒤 매수 비용 따져 보기</li><li><a href="https://www.applyhome.co.kr" target="_blank" rel="noopener">청약홈</a> — 공식 가점계산기와 모집공고 확인</li></ul></div>
</section>
<section class="ta-panel" id="panel-yearend" role="tabpanel" aria-labelledby="tab-yearend">
<h3 class="ta-h3">연말정산 · 신용/체크카드 황금비율 시뮬레이터</h3>
<p class="ta-desc">카드 소득공제는 총급여의 25%를 넘게 쓴 금액부터 시작합니다. 그 문턱을 어떤 카드로 채우느냐에 따라 돌려받는 금액이 달라집니다.</p>
<div class="ta-grid">
<label class="ta-field" for="y-salary"><span class="ta-label">연간 총급여액</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="y-salary" type="text" inputmode="numeric" autocomplete="off" value="60,000,000"><span class="ta-unit">원</span></span></label>
<label class="ta-field" for="y-kids"><span class="ta-label">20세 이하 자녀 수 (선택)</span><select class="ta-sel" id="y-kids"><option value="0">없음 (기본한도)</option><option value="1">1명 (한도 +50만원)</option><option value="2">2명 이상 (한도 +100만원)</option></select></label>
<label class="ta-field" for="y-credit"><span class="ta-label">신용카드 사용액 (공제율 15%)</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="y-credit" type="text" inputmode="numeric" autocomplete="off" value="10,000,000"><span class="ta-unit">원</span></span></label>
<label class="ta-field" for="y-check"><span class="ta-label">체크카드·현금영수증 (공제율 30%)</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="y-check" type="text" inputmode="numeric" autocomplete="off" value="6,000,000"><span class="ta-unit">원</span></span></label>
<label class="ta-field" for="y-market"><span class="ta-label">전통시장·대중교통 사용액 (공제율 40%)</span><span class="ta-input-wrap"><input class="ta-in ta-money has-unit" id="y-market" type="text" inputmode="numeric" autocomplete="off" value="1,200,000"><span class="ta-unit">원</span></span><span class="ta-hint">선택 항목입니다. 없으면 0원으로 두세요.</span></label>
</div>
<div class="ta-presets" aria-label="총급여 예시">
<button type="button" class="ta-chip" data-fill="y-salary" data-val="30000000">3,000만</button>
<button type="button" class="ta-chip" data-fill="y-salary" data-val="40000000">4,000만</button>
<button type="button" class="ta-chip" data-fill="y-salary" data-val="50000000">5,000만</button>
<button type="button" class="ta-chip" data-fill="y-salary" data-val="60000000">6,000만</button>
<button type="button" class="ta-chip" data-fill="y-salary" data-val="80000000">8,000만</button>
<button type="button" class="ta-chip" data-fill="y-salary" data-val="100000000">1억</button>
</div>
<div class="ta-res" id="y-out" aria-live="polite"></div>
<div class="ta-note" id="y-note"></div>
<div class="ta-links"><p class="ta-links-title">함께 보면 좋은 글</p><ul><li><a href="/2026/12/05/finance/연말정산-미리보기-12월-18일-마감-2026년-달라진-공제-총정리/">2026년 연말정산 — 달라진 공제 총정리</a></li><li><a href="#card" data-tab-link="card">카드 피킹률 계산기</a> — 연회비 대비 혜택 먼저 따져 보기</li></ul></div>
</section>
<div class="ta-foot"><b>기준</b> 취득세는 지방세법 제11조·제13조의2·제151조와 농어촌특별세법 제4조·제5조(2026년 10월 시행분), 중개보수는 공인중개사법 시행규칙 별표1(2021.10.19. 시행), 청약 가점은 주택공급에 관한 규칙 별표1, 배당 세율은 소득세법 원천징수 세율(14% + 지방소득세 1.4%), 카드 소득공제는 조세특례제한법 제126조의2(2026년 사용분 기준)를 따랐습니다. 생애최초 감면, 법인·증여·상속, 지방자치단체 조례 차이는 반영하지 않았습니다.<p>계산 결과는 참고용 추정치입니다. 계약·신고·청약 전에 위택스, 청약홈, 카드사·증권사 안내로 최종 확인하세요.</p></div>
<script src="/tools/tools.js" defer></script>
</div>
