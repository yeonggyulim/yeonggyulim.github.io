/* global hexo */
'use strict';

/*
 * 본문 이미지에 decoding="async" 를 붙이고,
 * 첫 이미지(빠른 화면 표시가 필요한 LCP 후보)를 제외한 나머지는 loading="lazy" 로 지연 로드한다.
 * 이미 loading/decoding 속성이 있는 태그는 건드리지 않는다.
 */
hexo.extend.filter.register('after_post_render', function(data) {
  if (!data || !data.content) return data;
  let index = 0;
  data.content = data.content.replace(/<img\b[^>]*>/gi, tag => {
    index += 1;
    let out = tag;
    if (!/\bdecoding\s*=/i.test(out)) {
      out = out.replace(/^<img\b/i, '<img decoding="async"');
    }
    if (index > 1 && !/\bloading\s*=/i.test(out)) {
      out = out.replace(/^<img\b/i, '<img loading="lazy"');
    }
    return out;
  });
  return data;
}, 20);
