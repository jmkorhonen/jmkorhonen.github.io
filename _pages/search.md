---
title: "Search / Haku"
permalink: /search/
description: "Search the essays, notes and logs on this site, in Finnish or English."
layout: single
author_profile: false
search: false
sitemap: false
---
<form class="site-search" role="search" onsubmit="return false">
  <label for="site-search-q" class="sr-only">Search / Hae</label>
  <input id="site-search-q" type="search" placeholder="Search / Hae… e.g. ydinvoima*, nuclear, Rawls" autocomplete="off">
  <p class="site-search__hint">Words match from their beginning, so <code>ydinvoim</code> also finds <em>ydinvoimasta</em> and <em>ydinvoimalle</em>. All words must appear. Put a phrase in quotes. <span lang="fi">Sanat haetaan alusta: <code>ydinvoim</code> löytää myös taivutetut muodot. Kaikkien sanojen täytyy löytyä.</span></p>
</form>
<p class="site-search__status" aria-live="polite"></p>
<ol class="site-search__results"></ol>

<script src="{{ '/assets/js/site-search.js' | relative_url }}" defer></script>
