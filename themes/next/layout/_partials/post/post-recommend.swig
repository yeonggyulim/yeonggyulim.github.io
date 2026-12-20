{%- set rec = related_posts_for(post, 3) %}
{%- set tools = related_tools_for(post) %}
<div class="post-recommend">
  {%- if rec and rec.length %}
  <section class="pr-box pr-related" aria-labelledby="pr-related-title">
    <h3 class="pr-title" id="pr-related-title">이어서 읽으면 좋은 글</h3>
    <ul class="pr-list">
      {%- for r in rec %}
      <li class="pr-item">
        <a class="pr-entry" href="{{ url_for(r.path) }}">
          {%- if r.category %}<span class="pr-cat">{{ r.category }}</span>{% endif %}
          <span class="pr-entry-title">{{ r.title }}</span>
        </a>
      </li>
      {%- endfor %}
    </ul>
  </section>
  {%- endif %}

  {%- if tools and tools.length %}
  <section class="pr-box pr-tools" aria-labelledby="pr-tools-title">
    <h3 class="pr-title" id="pr-tools-title">이 글에 어울리는 계산기</h3>
    <div class="pr-tool-grid">
      {%- for t in tools %}
      <a class="pr-tool" href="{{ t.href }}">
        <span class="pr-tool-ico" aria-hidden="true">{{ t.icon }}</span>
        <span class="pr-tool-body">
          <span class="pr-tool-name">{{ t.name }}</span>
          <span class="pr-tool-desc">{{ t.desc }}</span>
        </span>
      </a>
      {%- endfor %}
    </div>
    <p class="pr-all"><a href="/tools/">재테크 계산기 5종 한눈에 보기 →</a></p>
  </section>
  {%- else %}
  <section class="pr-box pr-tools pr-tools-mini" aria-labelledby="pr-tools-title">
    <h3 class="pr-title" id="pr-tools-title">재테크 계산기 5종</h3>
    <div class="pr-mini-links">
      <a href="/tools/#card">카드 피킹률</a>
      <a href="/tools/#tax">취득세·중개보수</a>
      <a href="/tools/#dividend">배당 실수령</a>
      <a href="/tools/#cheongyak">청약 가점</a>
      <a href="/tools/#yearend">연말정산</a>
    </div>
    <p class="pr-all"><a href="/tools/">계산기 허브에서 바로 계산해 보기 →</a></p>
  </section>
  {%- endif %}
</div>
