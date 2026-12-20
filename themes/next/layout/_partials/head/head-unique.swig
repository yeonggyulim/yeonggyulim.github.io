{%- if has_page_image(page) %}
  {{ open_graph({ twitter_card: 'summary_large_image' }) }}
{%- else %}
  {{ open_graph() }}
{%- endif %}

{{ canonical() }}

{# Exports some front-matter variables to Front-End #}
<script id="page-configurations">
  // https://hexo.io/docs/variables.html
  CONFIG.page = {
    sidebar: {{ page.sidebar | json }},
    isHome : {{ is_home() }},
    isPost : {{ is_post() }}
  };
</script>
