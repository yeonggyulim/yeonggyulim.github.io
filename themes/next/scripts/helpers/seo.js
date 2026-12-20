/* global hexo */
'use strict';

/*
 * 구조화 데이터(JSON-LD) — 글: BlogPosting + BreadcrumbList, 홈: WebSite, 페이지: WebPage
 * /tools/ 에는 계산기 5종 ItemList 를 붙인다.
 */

function escJson(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function stripHtml(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function toIso(d) {
  if (!d) return undefined;
  try {
    if (typeof d.toISOString === 'function') return d.toISOString();
    const t = new Date(d);
    return isNaN(t.getTime()) ? undefined : t.toISOString();
  } catch (e) {
    return undefined;
  }
}

function firstImage(page, base) {
  const abs = p => {
    if (!p) return null;
    if (/^https?:\/\//.test(p)) return p;
    return base + (p.charAt(0) === '/' ? p : '/' + p);
  };
  if (page.photos && page.photos.length) return abs(page.photos[0]);
  if (page.content) {
    const m = page.content.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (m) return abs(m[1]);
  }
  return null;
}

hexo.extend.helper.register('json_ld_for', function(page) {
  if (!page) return '';
  const config = this.config || {};
  const base = String(config.url || '').replace(/\/+$/, '');
  const siteUrl = base + '/';
  const authorName = config.author || config.title;
  const logo = base + '/images/apple-touch-icon-loyog.png';

  const rawPath = String(page.path || '');
  const url = page.__post || page.__page
    ? base + '/' + rawPath.replace(/^\/+/, '')
    : (/^https?:\/\//.test(page.permalink || '') ? page.permalink : siteUrl);

  const org = {
    '@type': 'Organization',
    '@id': siteUrl + '#organization',
    name: authorName,
    url: siteUrl + 'about/',
    logo: { '@type': 'ImageObject', url: logo }
  };
  const website = {
    '@type': 'WebSite',
    '@id': siteUrl + '#website',
    url: siteUrl,
    name: config.title,
    description: config.description,
    inLanguage: 'ko-KR',
    publisher: { '@id': siteUrl + '#organization' }
  };

  const graph = [];

  if (page.__post) {
    const cats = page.categories && typeof page.categories.toArray === 'function'
      ? page.categories.toArray() : [];
    const tags = page.tags && typeof page.tags.toArray === 'function'
      ? page.tags.toArray() : [];
    const descSource = page.description || page.content;
    const description = stripHtml(descSource).slice(0, 200);
    const image = firstImage(page, base) || logo;
    const published = toIso(page.date);
    const modified = toIso(page.updated || page.date);

    const article = {
      '@type': 'BlogPosting',
      '@id': url + '#article',
      headline: page.title,
      description: description,
      url: url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Person', name: authorName, url: siteUrl + 'about/' },
      publisher: {
        '@type': 'Organization',
        name: authorName,
        url: siteUrl,
        logo: { '@type': 'ImageObject', url: logo }
      },
      image: [image],
      inLanguage: 'ko-KR',
      isPartOf: { '@id': siteUrl + '#website' }
    };
    if (published) article.datePublished = published;
    if (modified) article.dateModified = modified;
    if (cats.length) article.articleSection = cats[0].name;
    if (tags.length) article.keywords = tags.map(t => t.name).join(', ');
    graph.push(article);

    const crumbs = [{ '@type': 'ListItem', position: 1, name: '홈', item: siteUrl }];
    if (cats.length && cats[0].path) {
      const catUrl = base + '/' + String(cats[0].path).replace(/^\/+/, '');
      crumbs.push({ '@type': 'ListItem', position: 2, name: cats[0].name, item: catUrl });
    }
    crumbs.push({
      '@type': 'ListItem',
      position: crumbs.length + 1,
      name: page.title,
      item: url
    });
    graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: crumbs });
  } else if (page.__index) {
    graph.push(website, org);
  } else {
    graph.push(website, org);
    const wp = {
      '@type': 'WebPage',
      '@id': url + '#webpage',
      url: url,
      name: page.title || config.title,
      description: stripHtml(page.description || page.content || config.description).slice(0, 200),
      inLanguage: 'ko-KR',
      isPartOf: { '@id': siteUrl + '#website' }
    };
    graph.push(wp);
  }

  /* /tools/ 계산기 5종 */
  if (rawPath === 'tools/index.html' || rawPath === 'tools/') {
    const tools = [
      { name: '카드 피킹률·전월실적 계산기', href: '#card' },
      { name: '취득세·중개보수 계산기', href: '#tax' },
      { name: '배당 세후 실수령 계산기', href: '#dividend' },
      { name: '주택청약 가점 계산기', href: '#cheongyak' },
      { name: '연말정산 카드 공제 계산기', href: '#yearend' }
    ];
    graph.push({
      '@type': 'ItemList',
      name: config.title + ' 재테크 계산기 5종',
      itemListElement: tools.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.name,
        url: siteUrl + 'tools/' + t.href
      }))
    });
  }

  return '<script type="application/ld+json">' + escJson({
    '@context': 'https://schema.org',
    '@graph': graph
  }) + '</script>';
});
