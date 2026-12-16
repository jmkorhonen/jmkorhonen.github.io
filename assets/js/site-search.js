/* Site search, all in the browser: loads /search.json once and matches word
   beginnings (helps with Finnish inflection). No third-party code or services. */
(function () {
  var input = document.getElementById('site-search-q');
  if (!input) return;
  var statusEl = document.querySelector('.site-search__status');
  var out = document.querySelector('.site-search__results');
  var base = (document.querySelector('link[rel="canonical"]') ? '' : '');
  var docs = null, loading = null;
  var fold = function (s) { return (s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, ''); };
  function load() {
    if (loading) return loading;
    statusEl.textContent = 'Loading index…';
    loading = fetch((window.__siteBase || '') + '/search.json').then(function (r) { return r.json(); }).then(function (j) {
      docs = j.filter(function (d) { return d.u; }).map(function (d) {
        d._t = ' ' + fold(d.t) + ' '; d._s = ' ' + fold(d.s) + ' '; d._g = ' ' + fold(d.g) + ' '; d._x = ' ' + fold(d.x) + ' ';
        return d;
      });
      statusEl.textContent = '';
    });
    return loading;
  }
  function parse(q) {
    var terms = [], m, re = /"([^"]+)"|(\S+)/g;
    while ((m = re.exec(q))) {
      var t = fold(m[1] || m[2]).replace(/\*$/, '').replace(/[^\p{L}\p{N}\s'-]/gu, ' ').trim();
      if (t.length >= 2) terms.push({ t: t, phrase: !!m[1] });
    }
    return terms;
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rx(t) { return new RegExp('[^\\p{L}\\p{N}]' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u'); }
  function count(hay, r) { var n = 0, g = new RegExp(r.source, 'gu'); while (g.exec(hay) && n < 50) n++; return n; }
  function snippet(d, terms) {
    var x = d.x || '', fx = fold(x), best = -1;
    for (var i = 0; i < terms.length && best < 0; i++) { var m = rx(terms[i].t).exec(' ' + fx); if (m) best = m.index; }
    if (best < 0) return '';
    var a = Math.max(0, best - 80), b = Math.min(x.length, best + 180);
    var s = esc((a > 0 ? '…' : '') + x.slice(a, b) + (b < x.length ? '…' : ''));
    terms.forEach(function (t) {
      s = s.replace(new RegExp('(^|[^\\p{L}\\p{N}])(' + t.t.split('').map(function (c) { return c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('') + '[\\p{L}\\p{N}]*)', 'giu'), '$1<mark>$2</mark>');
    });
    return s;
  }
  function run() {
    var q = input.value.trim();
    var u = new URL(window.location.href);
    if (q) u.searchParams.set('q', q); else u.searchParams.delete('q');
    history.replaceState(null, '', u);
    out.innerHTML = '';
    if (!q) { statusEl.textContent = ''; return; }
    load().then(function () {
      var terms = parse(q);
      if (!terms.length) return;
      var res = [];
      docs.forEach(function (d) {
        var score = 0;
        for (var i = 0; i < terms.length; i++) {
          var r = rx(terms[i].t);
          var st = count(d._t, r), ss = count(d._s, r), sg = count(d._g, r), sx = count(d._x, r);
          if (!(st + ss + sg + sx)) return;
          score += st * 12 + ss * 6 + sg * 5 + Math.min(sx, 20);
        }
        res.push({ d: d, s: score });
      });
      res.sort(function (a, b) { return b.s - a.s || (b.d.d > a.d.d ? 1 : -1); });
      statusEl.textContent = res.length + (res.length === 1 ? ' result / tulos' : ' results / tulosta');
      out.innerHTML = res.slice(0, 100).map(function (r) {
        var d = r.d, meta = [d.d, (d.l || '').toUpperCase(), d.c === 'posts' ? '' : d.c].filter(Boolean).join(' · ');
        return '<li class="site-search__item"><a class="site-search__title" href="' + d.u + '">' + esc(d.t) + '</a>' +
          '<p class="site-search__meta">' + esc(meta) + '</p>' +
          (d.s ? '<p class="site-search__desc">' + esc(d.s) + '</p>' : '') +
          '<p class="site-search__snip">' + snippet(d, terms) + '</p></li>';
      }).join('');
    });
  }
  var timer;
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 200); });
  var q0 = new URL(window.location.href).searchParams.get('q');
  if (q0) { input.value = q0; run(); }
  input.addEventListener('focus', load, { once: true });
})();
