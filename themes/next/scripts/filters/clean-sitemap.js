/* global hexo */
'use strict';

/*
 * 구글 서치콘솔·네이버 서치어드바이저 호환 클린 사이트맵 생성
 * - XSL 스타일시트 참조 제거(일부 크롤러 오류 방지)
 * - noindex / sitemap: false 글·목록 페이지(/tags/, /categories/, /404/) 제외
 * - 모든 URL canonical(후행 슬래시 포함)과 일치
 * - lastmod는 실제 updated 또는 date 사용(빌드 시각 오염 방지)
 */

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function encodeCanonicalUrl(base, rawPath) {
  const cleanPath = String(rawPath || '')
    .replace(/^\/+/, '')
    .replace(/index\.html$/, '');
  const full = cleanPath ? `${base}/${cleanPath}` : `${base}/`;
  return escapeXml(encodeURI(full));
}

function toIsoDate(val) {
  if (!val) return null;
  try {
    if (typeof val.toISOString === 'function') return val.toISOString();
    const d = new Date(val);
    return isNaN(d.getTime()) ? null : d.toISOString();
  } catch (e) {
    return null;
  }
}

function buildUrlEntry(loc, lastmod, changefreq, priority) {
  const lines = ['  <url>', `    <loc>${loc}</loc>`];
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
  if (changefreq) lines.push(`    <changefreq>${changefreq}</changefreq>`);
  if (priority) lines.push(`    <priority>${priority}</priority>`);
  lines.push('  </url>');
  return lines.join('\n');
}

function wrapUrlset(entries) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries.join('\n'),
    '</urlset>',
    ''
  ].join('\n');
}

hexo.extend.filter.register('after_generate', function() {
  const base = String(hexo.config.url || '').replace(/\/+$/, '');
  const locals = hexo.locals;

  const isIndexablePost = post =>
    post.published !== false &&
    post.sitemap !== false &&
    post.noindex !== true;

  const isIndexablePage = page => {
    if (page.sitemap === false || page.noindex === true) return false;
    if (page.type === 'tags' || page.type === 'categories') return false;
    if (page.path === '404.html' || page.path === '404/') return false;
    if (!page.layout || page.layout === 'false') return false;
    return true;
  };

  const posts = locals.get('posts').toArray()
    .filter(isIndexablePost)
    .sort((a, b) => (b.date ? b.date.valueOf() : 0) - (a.date ? a.date.valueOf() : 0));

  const pages = locals.get('pages').toArray()
    .filter(isIndexablePage);

  const latestPostIso = posts.length
    ? toIsoDate(posts[0].updated || posts[0].date)
    : null;

  const homeEntry = buildUrlEntry(encodeCanonicalUrl(base, ''), latestPostIso, 'daily', '1.0');

  const postEntries = posts.map(post => {
    const loc = encodeCanonicalUrl(base, post.path);
    const lastmod = toIsoDate(post.updated || post.date);
    return buildUrlEntry(loc, lastmod, 'weekly', '0.7');
  });

  const pageEntries = pages.map(page => {
    const loc = encodeCanonicalUrl(base, page.path);
    const lastmod = toIsoDate(page.updated || page.date);
    const prio = page.path === 'tools/index.html' ? '0.9' : '0.6';
    return buildUrlEntry(loc, lastmod, 'monthly', prio);
  });

  hexo.route.set('post-sitemap.xml', wrapUrlset([homeEntry, ...postEntries]));
  hexo.route.set('page-sitemap.xml', wrapUrlset([homeEntry, ...pageEntries]));
  hexo.route.set('sitemap.xml', wrapUrlset([homeEntry, ...pageEntries, ...postEntries]));
});
