/* Shared page chrome and the two story views (Today, Archive). */
(function () {
  var A = window.LSART, CATS = A.CATS, esc = A.esc, SITE = window.SITE || { paypal: 'https://paypal.me/NonofoGames', owner: 'Nonofo Productions', newsletter: {} };

  function $(id) { return document.getElementById(id); }
  function parse(d) { var p = d.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2], 12); }
  function fmtLong(d) { return parse(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function fmtShort(d) { return parse(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
  function todayStr() {
    var t = new Date();
    return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }
  function plural(n, w) { return n + ' ' + (n === 1 ? w : (w === 'story' ? 'stories' : w + 's')); }

  var LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#f5b800" stroke-width="3" stroke-linecap="round"><path d="M20 2v5M20 33v5M2 20h5M33 20h5M7.3 7.3l3.5 3.5M29.2 29.2l3.5 3.5M7.3 32.7l3.5-3.5M29.2 10.8l3.5-3.5"/></g><circle cx="20" cy="20" r="8.5" fill="#ffc83d"/></svg>';

  function newsletter() {
    var n = SITE.newsletter || {};
    var head = '<div class="news"><div><h2>Good news by email</h2><p>A short, sourced edition in your inbox. Free. Unsubscribe any time.</p></div>';
    if (!n.action) return head + '<p class="small">The email edition opens soon. Check back.</p></div>';
    var hid = '';
    Object.keys(n.hidden || {}).forEach(function (k) { hid += '<input type="hidden" name="' + esc(k) + '" value="' + esc(n.hidden[k]) + '">'; });
    return head + '<form class="news-form" action="' + esc(n.action) + '" method="' + esc(n.method || 'post') + '" target="_blank">' + hid +
      '<label class="sr" for="nl-email">Email address</label><input id="nl-email" type="email" name="' + esc(n.emailField || 'email') + '" placeholder="you@example.com" required autocomplete="email">' +
      '<button class="btn btn-solid" type="submit">Subscribe</button></form>' +
      '<p class="small">We use your email only to send Lightshift. Nobody else gets it.</p></div>';
  }

  function chrome() {
    var page = document.body.getAttribute('data-page');
    function cur(p) { return page === p ? ' aria-current="page"' : ''; }
    $('site-header').innerHTML =
      '<header class="site-header"><div class="wrap bar">' +
      '<a class="logo" href="index.html">' + LOGO + 'Lightshift</a>' +
      '<nav class="nav" aria-label="Main"><a href="index.html"' + cur('today') + '>Today</a><a href="archive.html"' + cur('archive') + '>Archive</a><a href="feel-better.html"' + cur('feel') + '>Feel better</a><a href="do-good.html"' + cur('good') + '>Do good</a><a href="about.html"' + cur('about') + '>About</a></nav>' +
      '<a class="btn btn-donate" href="' + SITE.paypal + '" target="_blank" rel="noopener">Donate</a>' +
      '</div></header>';
    $('site-footer').innerHTML =
      '<footer class="site-footer"><div class="wrap foot">' + newsletter() +
      '<p class="own">Lightshift is a website of Nonofo Productions. Nonofo Productions is not a news outlet and does not report these stories.</p>' +
      (SITE.contactEmail ? '<p class="own">Contact: <a href="mailto:' + esc(SITE.contactEmail) + '">' + esc(SITE.contactEmail) + '</a></p>' : '') +
      '<p>Every story is a short summary of reporting by the publisher named on its card. Lightshift does not claim the stories as its own. Illustrations are drawn for Lightshift and are not photos from the original reports unless a photo credit says so.</p>' +
      '<div class="foot-links"><a href="index.html">Today</a><a href="archive.html">Archive</a><a href="feel-better.html">Feel better</a><a href="do-good.html">Do good</a><a href="about.html">About</a><a href="' + SITE.paypal + '" target="_blank" rel="noopener">Donate</a></div>' +
      '<p>&copy; 2026 Nonofo Productions</p></div></footer>';
  }

  function sourceBlock(s) {
    var primary = s.src.url || (s.via && s.via.url);
    var label = s.generic ? 'Find it on ' + s.src.name : (s.src.url ? 'Read the original' : 'Open the roundup');
    var o = '<div class="source"><div class="src-label">Source</div><div class="src-name">' + esc(s.src.name) + '</div><div class="src-when">' + esc(s.when) + '</div><div class="src-links">';
    if (primary) o += '<a class="btn" href="' + esc(primary) + '" target="_blank" rel="noopener">' + esc(label) + ' &#8599;</a>';
    if (s.src.url && s.via) o += '<a class="small" href="' + esc(s.via.url) + '" target="_blank" rel="noopener">Found via ' + esc(s.via.name) + '</a>';
    else if (!s.src.url && s.via) o += '<span class="small">This opens ' + esc(s.via.name) + ', which links to the original.</span>';
    else if (s.generic) o += '<span class="small">Search the headline on that page.</span>';
    return o + '</div></div>';
  }

  function picture(s) {
    if (s.img) {
      return '<img src="' + esc(s.img.url) + '" alt="' + esc(s.alt) + '" loading="lazy">' +
        '<span class="credit">' + (s.img.creditUrl ? '<a href="' + esc(s.img.creditUrl) + '" target="_blank" rel="noopener">' + esc(s.img.credit) + '</a>' : esc(s.img.credit)) + '</span>';
    }
    return A.scene(s.n, s.cat, s.glyph, s.alt);
  }

  function card(s, lead, showDate) {
    var c = CATS[s.cat];
    return '<article class="card' + (lead ? ' lead' : '') + '"><div class="art">' + picture(s) + '</div><div class="body">' +
      '<span class="pill" style="background:' + c.pill + '">' + c.label + '</span>' +
      (showDate ? '<span class="note">Edition of ' + esc(fmtShort(s.edition)) + '</span>' : '') +
      '<h3>' + esc(s.title) + '</h3><p class="sum">' + esc(s.summary) + '</p>' +
      (s.note ? '<p class="note">' + esc(s.note) + '</p>' : '') + sourceBlock(s) + '</div></article>';
  }

  function editions() {
    return Array.from(new Set(window.STORIES.map(function (s) { return s.edition; }))).sort().reverse();
  }

  /* ---------- Today ---------- */
  function initToday() {
    chrome();
    $('heroArt').innerHTML = A.hero();
    var eds = editions(), t = todayStr();
    var ed = eds.filter(function (d) { return d <= t; })[0] || eds[eds.length - 1];
    var list = window.STORIES.filter(function (s) { return s.edition === ed; });
    $('edTitle').textContent = ed === t ? 'Today\u2019s good news' : 'Latest good news';
    $('edSub').textContent = fmtLong(ed) + ' \u00b7 ' + plural(list.length, 'story');
    $('seeAll').href = 'archive.html?date=' + ed;
    $('seeAll2').href = 'archive.html?date=' + ed;
    $('seeAll2').textContent = 'See all ' + list.length + ' stories from this edition';

    var chips = '';
    Object.keys(CATS).forEach(function (k) {
      chips += '<a class="chip" style="--c:' + CATS[k].pill + '" href="archive.html?date=' + ed + '&topic=' + k + '">' + CATS[k].label + '</a>';
    });
    $('chips').innerHTML = chips;

    var show = list.slice(0, 7), html = '';
    show.forEach(function (s, i) { html += card(s, i === 0, false); });
    $('grid').innerHTML = html;
  }

  /* ---------- Archive ---------- */
  function initArchive() {
    chrome();
    var eds = editions(), PAGE = 9;
    var q0 = new URLSearchParams(location.search);
    var st = { date: eds.indexOf(q0.get('date')) > -1 ? q0.get('date') : eds[0], topic: CATS[q0.get('topic')] ? q0.get('topic') : 'all', q: '', shown: PAGE };

    var chips = '<button type="button" class="chip" data-cat="all" aria-pressed="false">All topics</button>';
    Object.keys(CATS).forEach(function (k) {
      chips += '<button type="button" class="chip" data-cat="' + k + '" style="--c:' + CATS[k].pill + '" aria-pressed="false">' + CATS[k].label + '</button>';
    });
    $('chips').innerHTML = chips;

    var dates = '';
    eds.forEach(function (d) {
      var n = window.STORIES.filter(function (s) { return s.edition === d; }).length;
      dates += '<a href="archive.html?date=' + d + '" data-date="' + d + '">' + esc(fmtShort(d)) + ' ' + parse(d).getFullYear() + '<span>' + plural(n, 'story') + '</span></a>';
    });
    $('dates').innerHTML = dates;

    function render() {
      var words = st.q.split(/\s+/).filter(Boolean), list;
      if (words.length) {
        list = window.STORIES.filter(function (s) {
          var hay = (s.title + ' ' + s.summary + ' ' + s.src.name + ' ' + CATS[s.cat].label).toLowerCase();
          return words.every(function (w) { return hay.indexOf(w) !== -1; });
        });
      } else {
        list = window.STORIES.filter(function (s) { return s.edition === st.date; });
      }
      if (st.topic !== 'all') list = list.filter(function (s) { return s.cat === st.topic; });

      if (words.length) {
        $('edTitle').textContent = 'Search results';
        $('edSub').textContent = plural(list.length, 'story') + ' across all editions';
      } else {
        $('edTitle').textContent = 'Good news from ' + fmtLong(st.date);
        $('edSub').textContent = plural(list.length, 'story') + (st.topic !== 'all' ? ' in ' + CATS[st.topic].label : '');
      }

      var html = '';
      if (!list.length) html = '<p class="empty">No stories match. Try another word, topic or date.</p>';
      else list.slice(0, st.shown).forEach(function (s) { html += card(s, false, !!words.length); });
      $('grid').innerHTML = html;
      $('moreBtn').hidden = list.length <= st.shown;

      $('datepick').value = st.date;
      var older = eds.filter(function (d) { return d < st.date; });
      var newer = eds.filter(function (d) { return d > st.date; });
      $('older').disabled = !older.length; $('older').dataset.go = older[0] || '';
      $('newer').disabled = !newer.length; $('newer').dataset.go = newer.length ? newer[newer.length - 1] : '';
      Array.prototype.forEach.call(document.querySelectorAll('#chips .chip'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.cat === st.topic)); });
      Array.prototype.forEach.call(document.querySelectorAll('#dates a'), function (a) { a.setAttribute('aria-current', String(a.dataset.date === st.date)); });
      try {
        var p = new URLSearchParams(); p.set('date', st.date); if (st.topic !== 'all') p.set('topic', st.topic);
        history.replaceState(null, '', 'archive.html?' + p.toString());
      } catch (e) {}
    }

    function setDate(d) {
      if (eds.indexOf(d) === -1) { st.date = d; } else { st.date = d; }
      st.q = ''; $('q').value = ''; st.shown = PAGE; render();
    }
    $('older').addEventListener('click', function () { if (this.dataset.go) setDate(this.dataset.go); });
    $('newer').addEventListener('click', function () { if (this.dataset.go) setDate(this.dataset.go); });
    $('datepick').addEventListener('change', function () { if (this.value) setDate(this.value); });
    $('q').addEventListener('input', function () { st.q = this.value.trim().toLowerCase(); st.shown = PAGE; render(); });
    $('chips').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; st.topic = b.dataset.cat; st.shown = PAGE; render(); });
    $('moreBtn').addEventListener('click', function () { st.shown += PAGE; render(); });
    render();
  }

  window.LS = { initToday: initToday, initArchive: initArchive, initChrome: chrome };
})();