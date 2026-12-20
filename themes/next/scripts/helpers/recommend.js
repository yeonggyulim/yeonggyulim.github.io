/* global hexo */
'use strict';

/*
 * 글 하단 추천 모듈용 헬퍼
 *  - related_posts_for(post, limit): 태그·카테고리가 겹치는 글을 점수순으로 고른다.
 *  - related_tools_for(post): 글의 제목·태그·카테고리를 보고 어울리는 계산기를 고른다.
 *  - has_page_image(page): og:image / twitter:image 가 될 이미지가 있는지 판단한다.
 */

const TOOLS = [
  {
    id: 'card',
    name: '카드 피킹률 계산기',
    desc: '월 이용금액·혜택·연회비로 실제 피킹률 확인',
    href: '/tools/#card',
    icon: '💳',
    keys: ['카드', '신용카드', '체크카드', '피킹률', '연회비', '카드혜택', '카드실적', '캐시백', '트래블카드', '카드할인']
  },
  {
    id: 'yearend',
    name: '연말정산 카드 공제 계산기',
    desc: '신용·체크카드 황금비율과 예상 절세액',
    href: '/tools/#yearend',
    icon: '🧾',
    keys: ['연말정산', '소득공제', '연말정산미리보기', '혼인세액공제', '의료비', '월세액', '현금영수증', '신용카드소득공제']
  },
  {
    id: 'tax',
    name: '취득세·중개보수 계산기',
    desc: '주택·오피스텔 취득세와 법정 중개보수 한 번에',
    href: '/tools/#tax',
    icon: '🏠',
    keys: ['취득세', '중개보수', '오피스텔', '매수', '분양', '재개발', '재건축', '주택수', '아파트']
  },
  {
    id: 'dividend',
    name: '배당 세후 실수령 계산기',
    desc: '일반 배당과 비과세·분리과세 배당 비교',
    href: '/tools/#dividend',
    icon: '💰',
    keys: ['배당', '배당금', '배당소득', '배당주', '금융지주', '분리과세', 'ETF', '주식', 'ISA']
  },
  {
    id: 'cheongyak',
    name: '청약 가점 계산기',
    desc: '무주택 기간·부양가족·통장 가입기간 84점',
    href: '/tools/#cheongyak',
    icon: '🎯',
    keys: ['청약', '청약가점', '무주택', '청약통장', '청약소득공제', '재당첨']
  },
  {
    id: 'card-deduction',
    name: '부부 카드 소득공제 계산기',
    desc: '부부 연봉별 최저사용금액과 250만 공제 전략',
    href: 'https://card-deduction.netlify.app/',
    icon: '💑',
    keys: ['부부', '맞벌이', '부인', '남편', '신용카드소득공제', '카드소득공제', '부부공제']
  }
];

function tagNames(post) {
  if (!post || !post.tags) return [];
  try {
    const arr = typeof post.tags.toArray === 'function' ? post.tags.toArray() : post.tags;
    return arr.map(t => (typeof t === 'string' ? t : t.name)).filter(Boolean);
  } catch (e) {
    return [];
  }
}

function categoryNames(post) {
  if (!post || !post.categories) return [];
  try {
    const arr = typeof post.categories.toArray === 'function' ? post.categories.toArray() : post.categories;
    return arr.map(c => (typeof c === 'string' ? c : c.name)).filter(Boolean);
  } catch (e) {
    return [];
  }
}

function postSummary(post) {
  const cats = categoryNames(post);
  return {
    title: post.title,
    path: post.path,
    category: cats[0] || ''
  };
}

hexo.extend.helper.register('related_posts_for', function(post, limit) {
  const max = limit || 3;
  if (!post || !this.site || !this.site.posts) return [];
  const all = this.site.posts.sort('-date').toArray()
    .filter(p => p.path !== post.path && p._id !== post._id);
  if (!all.length) return [];

  const myTags = new Set(tagNames(post));
  const myCats = new Set(categoryNames(post));
  const myDate = new Date(post.date).getTime();

  const scored = all.map(p => {
    let score = 0;
    tagNames(p).forEach(t => { if (myTags.has(t)) score += 3; });
    categoryNames(p).forEach(c => { if (myCats.has(c)) score += 2; });
    const d = new Date(p.date).getTime();
    if (Math.abs(myDate - d) <= 21 * 24 * 3600 * 1000) score += 1; // 비슷한 시기 글에 약한 가점
    return { p, score };
  });

  scored.sort((a, b) => (b.score - a.score) || (new Date(b.p.date) - new Date(a.p.date)));

  const picked = [];
  const seen = new Set();
  scored.forEach(item => {
    if (picked.length >= max) return;
    if (item.score >= 2 && !seen.has(item.p._id)) {
      seen.add(item.p._id);
      picked.push(item.p);
    }
  });

  // 겹치는 태그가 적으면 같은 카테고리의 최신 글로 채운다.
  if (picked.length < max) {
    all.forEach(p => {
      if (picked.length >= max || seen.has(p._id)) return;
      if (categoryNames(p).some(c => myCats.has(c))) {
        seen.add(p._id);
        picked.push(p);
      }
    });
  }
  // 그래도 부족하면 최신 글로 채운다.
  if (picked.length < max) {
    all.forEach(p => {
      if (picked.length >= max || seen.has(p._id)) return;
      seen.add(p._id);
      picked.push(p);
    });
  }

  return picked.map(postSummary);
});

hexo.extend.helper.register('related_tools_for', function(post) {
  if (!post) return [];
  const haystackTitle = String(post.title || '');
  const tags = tagNames(post).join(' ');
  const cats = categoryNames(post).join(' ');
  const haystackTags = tags + ' ' + cats;

  const scored = TOOLS.map((tool, idx) => {
    let score = 0;
    tool.keys.forEach(k => {
      if (haystackTitle.indexOf(k) !== -1) score += 2;
      if (haystackTags.indexOf(k) !== -1) score += 1;
    });
    return { tool, score, idx };
  }).filter(x => x.score >= 2);

  scored.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
  return scored.slice(0, 3).map(x => ({
    id: x.tool.id,
    name: x.tool.name,
    desc: x.tool.desc,
    href: x.tool.href,
    icon: x.tool.icon
  }));
});

hexo.extend.helper.register('has_page_image', function(page) {
  if (!page) return false;
  if (page.photos && page.photos.length) return true;
  if (page.content && /<img\s/i.test(page.content)) return true;
  return false;
});
