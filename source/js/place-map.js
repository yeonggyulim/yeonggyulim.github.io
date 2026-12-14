/* ============================================================
   place-map.js : 블로그 글의 .js-place-map 요소를 실제 지도로 바꿔 준다.
   - Leaflet 은 그런 요소가 있을 때만 CDN에서 내려받는다.
   - 타일은 OpenStreetMap(FOSSGIS) 무료 타일 (키 필요 없음).
   - 좌표·이름·링크는 부모 .place-map 의 data-* 속성에서 읽는다.
   ============================================================ */
(function () {
  'use strict';

  var LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  var LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  var TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  var TILE_URL_FALLBACK = 'https://tile.openstreetmap.de/{z}/{x}/{y}.png';
  var TILE_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> 기여자';

  var leafletPromise = null;

  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (leafletPromise) return leafletPromise;

    leafletPromise = new Promise(function (resolve, reject) {
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = LEAFLET_CSS;
      document.head.appendChild(css);

      var script = document.createElement('script');
      script.src = LEAFLET_JS;
      script.async = true;
      script.onload = function () {
        if (window.L) resolve(window.L);
        else reject(new Error('Leaflet not available'));
      };
      script.onerror = function () { reject(new Error('Leaflet load failed')); };
      document.head.appendChild(script);
    });

    return leafletPromise;
  }

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function openLink(url) {
    if (!url) return;
    window.open(url, '_blank', 'noopener');
  }

  function buildMap(L, canvas) {
    var wrap = canvas.closest('.place-map') || canvas;
    var lat = parseFloat(wrap.getAttribute('data-lat'));
    var lng = parseFloat(wrap.getAttribute('data-lng'));
    var zoom = parseInt(wrap.getAttribute('data-zoom'), 10) || 16;
    var name = wrap.getAttribute('data-name') || '';
    var link = wrap.getAttribute('data-link') || '';

    if (isNaN(lat) || isNaN(lng)) return;

    var map = L.map(canvas, {
      center: [lat, lng],
      zoom: zoom,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      zoomControl: true,
      attributionControl: true
    });

    var tiles = L.tileLayer(TILE_URL, {
      maxZoom: 19,
      attribution: TILE_ATTR
    }).addTo(map);

    // 타일 서버가 막히면 다른 공개 타일 서버로 한 번 갈아탄다.
    var tileErrors = 0;
    tiles.on('tileerror', function () {
      tileErrors += 1;
      if (tileErrors !== 3) return;
      map.removeLayer(tiles);
      L.tileLayer(TILE_URL_FALLBACK, { maxZoom: 19, attribution: TILE_ATTR }).addTo(map);
    });

    var icon = L.divIcon({
      className: 'pm-marker',
      html: '<span class="pm-bubble">' + esc(name) + '</span><span class="pm-dot"></span>',
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });

    L.marker([lat, lng], {
      icon: icon,
      interactive: false,
      keyboard: false
    }).addTo(map);

    if (link) {
      canvas.style.cursor = 'pointer';
      // 확대·축소 버튼 클릭은 지도 클릭으로 번지지 않으므로 지도 클릭만 받는다.
      var lastClick = 0;
      map.on('click', function () {
        var now = Date.now();
        if (now - lastClick < 400) return;
        lastClick = now;
        openLink(link);
      });
    }

    // 지도 영역을 감싼 카드가 접혀 있다가 펼쳐지는 경우에도 타일이 맞도록
    setTimeout(function () { map.invalidateSize(); }, 250);
    window.addEventListener('resize', function () { map.invalidateSize(); });
  }

  function showFallback(canvas) {
    var wrap = canvas.closest('.place-map') || canvas;
    var link = wrap.getAttribute('data-link') || '';
    canvas.classList.add('place-map__canvas--error');
    canvas.innerHTML = '<a class="place-map__error-link" href="' + esc(link) + '" target="_blank" rel="noopener">'
      + '지도를 불러오지 못했어요. 네이버 지도에서 열기 ↗</a>';
  }

  function init() {
    var nodes = document.querySelectorAll('.js-place-map');
    if (!nodes.length) return;

    loadLeaflet().then(function (L) {
      Array.prototype.forEach.call(nodes, function (canvas) {
        if (canvas.getAttribute('data-map-ready') === '1') return;
        canvas.setAttribute('data-map-ready', '1');
        try {
          buildMap(L, canvas);
        } catch (e) {
          showFallback(canvas);
        }
      });
    }).catch(function () {
      Array.prototype.forEach.call(nodes, showFallback);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
