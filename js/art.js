/* Illustrations drawn for Lightshift. Each story gets a coloured scene with a simple icon. */
(function () {
  var W = '#fff', S = 'rgba(0,0,0,.28)';
  var CATS = {
    health:  { label: 'Health',   c1: '#ff7a59', c2: '#c9184a', pill: '#b4123f' },
    nature:  { label: 'Nature',   c1: '#3ccf6b', c2: '#087f5b', pill: '#0b7a4b' },
    energy:  { label: 'Energy',   c1: '#ffb020', c2: '#e63946', pill: '#b4400a' },
    law:     { label: 'Law',      c1: '#38bdf8', c2: '#4338ca', pill: '#4338ca' },
    science: { label: 'Science',  c1: '#d17bff', c2: '#4c1d95', pill: '#6d28d9' },
    kind:    { label: 'Kindness', c1: '#22d3c5', c2: '#0e5f86', pill: '#0e7490' }
  };
  var G = {
    syringe: function () { return '<g transform="rotate(-35)"><rect x="-48" y="-13" width="70" height="26" rx="6" fill="' + W + '"/><rect x="-42" y="-6" width="38" height="12" rx="3" fill="' + S + '"/><rect x="22" y="-5" width="24" height="10" fill="' + W + '"/><rect x="46" y="-2" width="24" height="4" fill="' + W + '"/><rect x="-58" y="-18" width="9" height="36" rx="3" fill="' + W + '"/><rect x="-72" y="-4" width="16" height="8" rx="2" fill="' + W + '"/></g>'; },
    pill: function () { return '<g transform="rotate(-35)"><rect x="-54" y="-21" width="108" height="42" rx="21" fill="' + W + '"/><path d="M0 -21H33A21 21 0 0 1 33 21H0Z" fill="' + S + '"/><rect x="-44" y="-12" width="34" height="6" rx="3" fill="rgba(0,0,0,.12)"/></g>'; },
    laser: function () { return '<circle r="46" fill="none" stroke="' + W + '" stroke-width="6"/><circle r="27" fill="none" stroke="' + W + '" stroke-width="6"/><circle r="9" fill="' + W + '"/><path d="M-78 -58L-8 -8" stroke="' + W + '" stroke-width="7" stroke-linecap="round"/>'; },
    shield: function () { return '<path d="M0 -56L44 -40V6C44 32 18 48 0 58C-18 48 -44 32 -44 6V-40Z" fill="' + W + '"/><path d="M-18 2L-4 16L22 -14" stroke="' + S + '" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; },
    whale: function () { return '<path d="M-66 10C-66 -26 -32 -40 6 -36C38 -33 52 -14 62 -34C66 -24 70 -10 64 6C74 0 80 -6 86 -22C88 -4 80 20 58 24C30 46 -66 46 -66 10Z" fill="' + W + '"/><circle cx="-38" cy="-6" r="4.5" fill="rgba(0,0,0,.5)"/><path d="M-8 -38C-8 -56 -18 -62 -28 -58M-8 -38C-8 -56 2 -62 12 -58" stroke="' + W + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-60 56Q-40 46 -20 56T20 56T60 56" stroke="' + W + '" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/>'; },
    gazelle: function () { return '<ellipse cx="-4" cy="10" rx="42" ry="21" fill="' + W + '"/><path d="M26 0L44 -30" stroke="' + W + '" stroke-width="15" stroke-linecap="round"/><ellipse cx="54" cy="-38" rx="15" ry="9" transform="rotate(-20 54 -38)" fill="' + W + '"/><path d="M50 -46C44 -66 56 -72 62 -80M55 -46C58 -64 68 -70 76 -74" stroke="' + W + '" stroke-width="4" fill="none" stroke-linecap="round"/><g stroke="' + W + '" stroke-width="6" stroke-linecap="round"><path d="M-30 24V60M-16 26V60M14 26V60M30 24V60"/></g><circle cx="58" cy="-40" r="2.5" fill="rgba(0,0,0,.5)"/>'; },
    bridge: function () { return '<path d="M-84 30H84V44H-84Z" fill="' + W + '"/><path d="M-74 30C-44 -26 44 -26 74 30" stroke="' + W + '" stroke-width="11" fill="none"/><g stroke="' + W + '" stroke-width="4"><path d="M-42 4V30M-21 -6V30M0 -9V30M21 -6V30M42 4V30"/></g><g fill="' + W + '" fill-opacity=".85"><circle cx="-60" cy="-14" r="14"/><circle cx="62" cy="-14" r="14"/></g>'; },
    koala: function () { return '<circle cx="-36" cy="-34" r="21" fill="' + W + '"/><circle cx="36" cy="-34" r="21" fill="' + W + '"/><circle cx="-36" cy="-34" r="10" fill="rgba(0,0,0,.18)"/><circle cx="36" cy="-34" r="10" fill="rgba(0,0,0,.18)"/><circle cx="0" cy="-6" r="48" fill="' + W + '"/><ellipse cx="0" cy="4" rx="13" ry="18" fill="rgba(0,0,0,.45)"/><circle cx="-21" cy="-15" r="5" fill="rgba(0,0,0,.55)"/><circle cx="21" cy="-15" r="5" fill="rgba(0,0,0,.55)"/><path d="M-76 56H76" stroke="' + W + '" stroke-width="10" stroke-linecap="round"/>'; },
    bird: function () { return '<ellipse cx="0" cy="10" rx="42" ry="27" fill="' + W + '"/><circle cx="36" cy="-18" r="21" fill="' + W + '"/><path d="M54 -20L78 -13L54 -6Z" fill="' + W + '"/><circle cx="42" cy="-22" r="3.5" fill="rgba(0,0,0,.5)"/><path d="M-10 6C-30 -12 -50 -4 -60 8C-46 22 -24 24 -10 6Z" fill="' + S + '"/><path d="M-40 24L-74 46L-52 48L-30 36Z" fill="' + W + '"/><path d="M-8 36V56M10 36V56" stroke="' + W + '" stroke-width="5"/>'; },
    fish: function () { return '<ellipse cx="-6" cy="0" rx="48" ry="28" fill="' + W + '"/><path d="M38 0L76 -28V28Z" fill="' + W + '"/><circle cx="-32" cy="-6" r="5" fill="rgba(0,0,0,.5)"/><path d="M0 -10Q10 0 0 10M14 -12Q24 0 14 12" stroke="' + S + '" stroke-width="4" fill="none"/><path d="M-70 52Q-50 42 -30 52T10 52T50 52" stroke="' + W + '" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/>'; },
    turbines: function () {
      function t(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0V74" stroke="' + W + '" stroke-width="7" stroke-linecap="round"/><g stroke="' + W + '" stroke-width="8" stroke-linecap="round"><path d="M0 0L0 -58"/><path d="M0 0L50 29"/><path d="M0 0L-50 29"/></g><circle r="9" fill="' + W + '"/></g>'; }
      return t(0, -8, 1) + t(-64, 20, .6) + t(64, 22, .6);
    },
    solar: function () { return '<g transform="skewX(-16)"><rect x="-58" y="-34" width="116" height="66" rx="4" fill="' + W + '"/><g stroke="rgba(0,0,0,.3)" stroke-width="3"><path d="M-19 -34V32M19 -34V32M-58 -12H58M-58 10H58"/></g></g><path d="M-22 32L-30 62M22 32L30 62" stroke="' + W + '" stroke-width="6" stroke-linecap="round"/>'; },
    bulb: function () { return '<path d="M0 -58C-35 -58 -50 -30 -42 -6C-38 6 -28 14 -28 28H28C28 14 38 6 42 -6C50 -30 35 -58 0 -58Z" fill="' + W + '"/><rect x="-21" y="34" width="42" height="10" rx="4" fill="' + W + '"/><rect x="-15" y="48" width="30" height="9" rx="4" fill="' + W + '"/><path d="M-12 -4L0 14L12 -4" stroke="' + S + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; },
    car: function () { return '<path d="M-72 22V6C-72 -3 -64 -8 -56 -10L-38 -36H30L52 -10C64 -8 72 -2 72 8V22Z" fill="' + W + '"/><path d="M-32 -29H-3V-11H-46ZM6 -29H25L42 -11H6Z" fill="' + S + '"/><circle cx="-40" cy="24" r="14" fill="rgba(0,0,0,.35)" stroke="' + W + '" stroke-width="6"/><circle cx="40" cy="24" r="14" fill="rgba(0,0,0,.35)" stroke="' + W + '" stroke-width="6"/><path d="M4 -6L-8 12H2L-2 28L12 6H2Z" fill="#ffd23f"/>'; },
    ship: function () { return '<path d="M-78 8H78L56 38H-56Z" fill="' + W + '"/><rect x="-34" y="-22" width="48" height="30" fill="' + W + '"/><rect x="-26" y="-14" width="9" height="9" fill="' + S + '"/><rect x="-10" y="-14" width="9" height="9" fill="' + S + '"/><rect x="40" y="-58" width="13" height="66" rx="4" fill="' + W + '"/><rect x="-60" y="-4" width="20" height="12" fill="' + W + '"/><path d="M-78 54Q-58 44 -38 54T2 54T42 54T82 54" stroke="' + W + '" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/>'; },
    paw: function () { return '<ellipse cx="0" cy="22" rx="32" ry="27" fill="' + W + '"/><ellipse cx="-40" cy="-10" rx="11" ry="16" fill="' + W + '" transform="rotate(-20 -40 -10)"/><ellipse cx="-14" cy="-34" rx="11" ry="17" fill="' + W + '"/><ellipse cx="14" cy="-34" rx="11" ry="17" fill="' + W + '"/><ellipse cx="40" cy="-10" rx="11" ry="16" fill="' + W + '" transform="rotate(20 40 -10)"/><path d="M0 38C-16 26 -14 14 0 20C14 14 16 26 0 38Z" fill="' + S + '"/>'; },
    scale: function () { return '<path d="M0 -58V50M-28 50H28" stroke="' + W + '" stroke-width="7" stroke-linecap="round"/><path d="M-58 -38H58" stroke="' + W + '" stroke-width="7" stroke-linecap="round"/><path d="M-58 -38L-78 0H-38ZM58 -38L38 0H78Z" fill="none" stroke="' + W + '" stroke-width="4" stroke-linejoin="round"/><path d="M-80 0Q-58 24 -36 0ZM36 0Q58 24 80 0Z" fill="' + W + '"/><circle cy="-60" r="7" fill="' + W + '"/>'; },
    burst: function () { return '<circle r="62" fill="none" stroke="' + W + '" stroke-width="7"/><path d="M-44 -44L44 44" stroke="' + W + '" stroke-width="7" stroke-linecap="round"/><g stroke="' + W + '" stroke-width="6" stroke-linecap="round"><path d="M0 -14V-38M0 14V38M-14 0H-38M14 0H38"/></g><circle r="7" fill="' + W + '"/>'; },
    coin: function () { return '<circle r="54" fill="' + W + '"/><circle r="41" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="5"/><path d="M-18 10C-18 24 18 24 18 4C18 -16 -18 -6 -18 -22C-18 -36 18 -36 18 -22M0 -46V48" stroke="rgba(0,0,0,.38)" stroke-width="7" fill="none" stroke-linecap="round"/>'; },
    wheat: function () {
      var o = '';
      [-38, 0, 38].forEach(function (x) {
        o += '<path d="M' + x + ' 62V-24" stroke="' + W + '" stroke-width="5" stroke-linecap="round"/>';
        [-44, -24, -4].forEach(function (y) {
          o += '<ellipse cx="' + (x - 9) + '" cy="' + y + '" rx="6" ry="12" transform="rotate(-28 ' + (x - 9) + ' ' + y + ')" fill="' + W + '"/><ellipse cx="' + (x + 9) + '" cy="' + y + '" rx="6" ry="12" transform="rotate(28 ' + (x + 9) + ' ' + y + ')" fill="' + W + '"/>';
        });
        o += '<ellipse cx="' + x + '" cy="-58" rx="6" ry="13" fill="' + W + '"/>';
      });
      return o;
    },
    palm: function () { return '<circle cx="0" cy="28" r="32" fill="' + W + '"/><circle cx="-9" cy="16" r="4.5" fill="rgba(0,0,0,.35)"/><circle cx="9" cy="16" r="4.5" fill="rgba(0,0,0,.35)"/><circle cx="0" cy="28" r="4.5" fill="rgba(0,0,0,.35)"/><path d="M0 -2C-22 -40 -62 -40 -80 -20C-52 -30 -28 -22 0 -2ZM0 -2C22 -40 62 -40 80 -20C52 -30 28 -22 0 -2ZM0 -2C-6 -40 6 -58 0 -68C14 -54 12 -30 0 -2Z" fill="' + W + '"/>'; },
    tomb: function () { return '<path d="M0 -62L76 54H-76Z" fill="' + W + '"/><path d="M-15 54V20Q0 2 15 20V54Z" fill="rgba(0,0,0,.38)"/><path d="M-40 14H-10M22 -14H46M-14 -22H8" stroke="rgba(0,0,0,.2)" stroke-width="5"/>'; },
    snake: function () { return '<path d="M-66 44C-66 0 -22 22 0 -4C22 -30 -4 -52 24 -54C52 -56 70 -34 58 -8" stroke="' + W + '" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="58" cy="-8" r="15" fill="' + W + '"/><circle cx="63" cy="-13" r="3.5" fill="rgba(0,0,0,.5)"/><path d="M70 0L86 8M86 8L92 2M86 8L92 14" stroke="' + W + '" stroke-width="4" stroke-linecap="round" fill="none"/>'; },
    brain: function () { return '<path d="M-6 -52C-36 -56 -58 -36 -52 -10C-66 2 -58 30 -38 32C-36 50 -10 56 -6 42ZM6 -52C36 -56 58 -36 52 -10C66 2 58 30 38 32C36 50 10 56 6 42Z" fill="' + W + '"/><path d="M0 -50V44" stroke="rgba(0,0,0,.25)" stroke-width="4"/><path d="M-38 -22C-26 -18 -22 -8 -30 0M-36 12C-24 10 -18 18 -24 28M38 -22C26 -18 22 -8 30 0M36 12C24 10 18 18 24 28" stroke="rgba(0,0,0,.25)" stroke-width="4" fill="none" stroke-linecap="round"/>'; },
    bone: function () { return '<g transform="rotate(-35)"><rect x="-54" y="-11" width="108" height="22" rx="9" fill="' + W + '"/><circle cx="-58" cy="-13" r="14" fill="' + W + '"/><circle cx="-58" cy="13" r="14" fill="' + W + '"/><circle cx="58" cy="-13" r="14" fill="' + W + '"/><circle cx="58" cy="13" r="14" fill="' + W + '"/></g>'; },
    croc: function () { return '<path d="M-84 8C-60 -6 -30 -8 -8 -6C14 -4 40 -12 62 -4L88 -2C90 4 86 8 78 10L62 12C44 20 14 14 -10 16C-38 18 -64 22 -84 8Z" fill="' + W + '"/><circle cx="52" cy="-8" r="4.5" fill="rgba(0,0,0,.5)"/><path d="M-30 -6L-24 -16L-18 -6M-6 -6L0 -16L6 -6M18 -6L24 -16L30 -6" fill="' + W + '"/><path d="M-70 16L-84 34M-30 18L-36 38M20 16L28 36" stroke="' + W + '" stroke-width="7" stroke-linecap="round"/>'; },
    telescope: function () { return '<g transform="rotate(-28)"><rect x="-70" y="-14" width="86" height="28" rx="5" fill="' + W + '"/><rect x="14" y="-19" width="48" height="38" rx="5" fill="' + W + '"/><rect x="-82" y="-9" width="14" height="18" rx="3" fill="' + W + '"/><rect x="-40" y="-14" width="8" height="28" fill="rgba(0,0,0,.2)"/></g><path d="M-6 8L-30 62M-6 8L22 62M-6 8V30" stroke="' + W + '" stroke-width="6" stroke-linecap="round"/>'; },
    ear: function () { return '<path d="M-6 -56C-40 -56 -52 -28 -46 -2C-42 16 -30 22 -30 40C-30 56 -14 62 -2 56C10 50 8 36 18 28C38 14 50 -2 50 -22C50 -44 32 -56 -6 -56Z" fill="' + W + '"/><path d="M-4 -36C-24 -36 -30 -20 -26 -6M0 -22C-10 -22 -12 -10 -8 0" stroke="rgba(0,0,0,.3)" stroke-width="5" fill="none" stroke-linecap="round"/>'; },
    nut: function () { return '<ellipse cx="0" cy="6" rx="54" ry="48" fill="' + W + '"/><path d="M0 -40V52M-30 -30C-12 -10 -12 24 -30 46M30 -30C12 -10 12 24 30 46" stroke="rgba(0,0,0,.28)" stroke-width="5" fill="none" stroke-linecap="round"/>'; },
    tree: function () { return '<circle cx="0" cy="-24" r="40" fill="' + W + '"/><circle cx="-30" cy="0" r="28" fill="' + W + '"/><circle cx="30" cy="0" r="28" fill="' + W + '"/><rect x="-8" y="10" width="16" height="52" rx="4" fill="' + W + '"/><path d="M-66 62H66" stroke="' + W + '" stroke-width="6" stroke-linecap="round"/>'; },
    drop: function () { return '<path d="M0 -62C-6 -34 -44 -12 -44 16C-44 44 -24 60 0 60C24 60 44 44 44 16C44 -12 6 -34 0 -62Z" fill="' + W + '"/><path d="M-22 22C-22 34 -14 42 -2 44" stroke="rgba(0,0,0,.28)" stroke-width="6" fill="none" stroke-linecap="round"/>'; },
    heart: function () { return '<path d="M0 56C-70 6 -66 -40 -34 -48C-16 -52 -4 -40 0 -28C4 -40 16 -52 34 -48C66 -40 70 6 0 56Z" fill="' + W + '"/>'; },
    dna: function () {
      var a = '', b = '', r = '', y, x;
      for (y = -64; y <= 64; y += 4) { x = 28 * Math.sin(y / 11); a += (y === -64 ? 'M' : 'L') + x.toFixed(1) + ' ' + y; b += (y === -64 ? 'M' : 'L') + (-x).toFixed(1) + ' ' + y; }
      for (y = -58; y <= 58; y += 14) { x = 28 * Math.sin(y / 11); r += 'M' + x.toFixed(1) + ' ' + y + 'L' + (-x).toFixed(1) + ' ' + y; }
      return '<path d="' + a + '" stroke="' + W + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="' + b + '" stroke="' + W + '" stroke-opacity=".75" stroke-width="8" fill="none" stroke-linecap="round"/><path d="' + r + '" stroke="' + W + '" stroke-opacity=".6" stroke-width="4"/>';
    }
  };

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function scene(n, cat, glyph, alt) {
    var c = CATS[cat], h = (n * 53) % 100, id = 'g' + n;
    return '<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(alt) + '">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c.c1 + '"/><stop offset="1" stop-color="' + c.c2 + '"/></linearGradient></defs>' +
      '<rect width="400" height="250" fill="url(#' + id + ')"/>' +
      '<circle cx="' + (320 - h * 0.6) + '" cy="' + (50 + h * 0.3) + '" r="40" fill="rgba(255,255,255,.22)"/>' +
      '<circle cx="' + (50 + h) + '" cy="' + (190 - h * 0.5) + '" r="70" fill="rgba(255,255,255,.10)"/>' +
      '<path d="M0 214Q90 176 190 208T400 194V250H0Z" fill="rgba(255,255,255,.16)"/>' +
      '<path d="M0 232Q110 206 220 230T400 224V250H0Z" fill="rgba(0,0,0,.14)"/>' +
      '<g transform="translate(200 116) scale(1.2)">' + (G[glyph] ? G[glyph]() : '') + '</g></svg>';
  }

  function hero() {
    var rays = '', i, a;
    for (i = 0; i < 16; i++) {
      a = i * Math.PI / 8;
      rays += '<line x1="' + (250 + Math.cos(a) * 62).toFixed(1) + '" y1="' + (118 + Math.sin(a) * 62).toFixed(1) + '" x2="' + (250 + Math.cos(a) * 88).toFixed(1) + '" y2="' + (118 + Math.sin(a) * 88).toFixed(1) + '"/>';
    }
    return '<svg viewBox="0 0 360 230" role="img" aria-label="The sun breaking out from behind a dark cloud"><g stroke="#e5503a" stroke-width="7" stroke-linecap="round">' + rays + '</g>' +
      '<circle cx="250" cy="118" r="50" fill="#e5503a"/><g fill="#1b1a3a"><circle cx="76" cy="132" r="42"/><circle cx="128" cy="108" r="54"/><circle cx="188" cy="130" r="40"/><rect x="34" y="132" width="196" height="42" rx="21"/></g>' +
      '<path d="M20 198H340" stroke="#1b1a3a" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/></svg>';
  }

  window.LSART = { CATS: CATS, scene: scene, hero: hero, esc: esc };
})();