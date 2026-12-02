// Blokus-lite: leg polyomino's volgens de echte regel -- elk nieuw stuk moet met een
// hoek een eigen stuk raken en mag met geen enkele zijde een eigen stuk raken
// (behalve het eerste stuk, dat op je eigen hoekvakje start). De meeste vakjes winnen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 10;
  var HOEK = { 1: [0, 0], 2: [N - 1, N - 1] };
  var BAS = [
    [[0, 0]],
    [[0, 0], [1, 0]],
    [[0, 0], [1, 0], [2, 0]], [[0, 0], [1, 0], [0, 1]],
    [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [0, 1], [1, 1]],
    [[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [1, 0], [2, 0], [0, 1]],
    [[0, 0], [1, 0], [1, 1], [2, 1]],
    [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]],
    [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]],
    [[0, 0], [0, 1], [0, 2], [0, 3], [1, 2]],
    [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]],
    [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]],
    [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
    [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]],
    [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
    [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]],
    [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]],
    [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]],
    [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1]]
  ];
  function norm(cellen) {
    var mx = Math.min.apply(null, cellen.map(function (c) { return c[0]; }));
    var my = Math.min.apply(null, cellen.map(function (c) { return c[1]; }));
    return cellen.map(function (c) { return [c[0] - mx, c[1] - my]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
  }
  function draai(c) { return c.map(function (p) { return [p[1], -p[0]]; }); }
  function spiegel(c) { return c.map(function (p) { return [-p[0], p[1]]; }); }
  function oriëntaties(cellen) {
    var set = {}, uit = [];
    for (var s = 0; s < 2; s++) {
      var cur = s === 0 ? cellen : spiegel(cellen);
      for (var r = 0; r < 4; r++) { var o = norm(cur), k = JSON.stringify(o); if (!set[k]) { set[k] = 1; uit.push(o); } cur = draai(cur); }
    }
    return uit;
  }
  var STUKKEN = BAS.map(function (v, i) { return { nr: i, basis: norm(v), standen: oriëntaties(v) }; });
  function grootte(nr) { return STUKKEN[nr].basis.length; }

  var bord, beurt, klaar, begin, zetten, hand, gekozen, stand, passen;
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 30px)"; rooster.style.gap = "1px";
  vlak.appendChild(rooster);
  var bediening = document.createElement("p"); bediening.className = "klad"; vlak.appendChild(bediening);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function idx(x, y) { return (x >= 0 && x < N && y >= 0 && y < N) ? y * N + x : -1; }
  function kanPlaatsen(b, kleur, cellen, eerste) {
    var ei = HOEK[kleur], dektHoek = false, hoekRaak = false, zijRaak = false;
    for (var i = 0; i < cellen.length; i++) {
      var x = cellen[i][0], y = cellen[i][1], p = idx(x, y);
      if (p < 0 || b[p]) return false;
      if (eerste && x === ei[0] && y === ei[1]) dektHoek = true;
      [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].forEach(function (o) { var q = idx(o[0], o[1]); if (q >= 0 && b[q] === kleur) zijRaak = true; });
      [[x + 1, y + 1], [x - 1, y + 1], [x + 1, y - 1], [x - 1, y - 1]].forEach(function (d) { var r = idx(d[0], d[1]); if (r >= 0 && b[r] === kleur) hoekRaak = true; });
    }
    if (eerste) return dektHoek;
    return hoekRaak && !zijRaak;
  }
  function legalePlaatsingen(b, kleur, stuk) {
    var eerste = !b.some(function (v) { return v === kleur; }), uit = [];
    stuk.standen.forEach(function (st, si) {
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var cellen = st.map(function (c) { return [x + c[0], y + c[1]]; });
        if (kanPlaatsen(b, kleur, cellen, eerste)) uit.push({ stand: si, x: x, y: y, cellen: cellen });
      }
    });
    return uit;
  }
  function heeftZet(b, kleur, h) { return h.some(function (nr) { return legalePlaatsingen(b, kleur, STUKKEN[nr]).length; }); }
  function scoreVan(b) { var s = { 1: 0, 2: 0 }; for (var i = 0; i < b.length; i++) if (b[i]) s[b[i]]++; return s; }

  function nieuw() {
    bord = new Array(N * N).fill(0); beurt = 1; klaar = false; begin = Date.now(); zetten = 0; passen = 0;
    hand = { 1: STUKKEN.filter(function (s) { return s.basis.length <= 4; }).map(function (s) { return s.nr; }), 2: STUKKEN.filter(function (s) { return s.basis.length <= 4; }).map(function (s) { return s.nr; }) };
    gekozen = 0; stand = 0;
    klad.textContent = "Jij blauw. Klein bord met de kleine stukken: raak met een hoek.";
    Speelhal.bezig(0); teken();
  }
  function einde() {
    klaar = true;
    var s = scoreVan(bord), gewonnen = s[1] > s[2];
    Speelhal.klaar({ score: s[1], zetten: zetten, gewonnen: gewonnen, tijdMs: Date.now() - begin,
      detail: "jij " + s[1] + " - computer " + s[2] + (hand[1].length === 0 ? " (alle stukken gelegd, +15 bonus)" : "") });
  }
  function geefBeurt() {
    beurt = beurt === 1 ? 2 : 1;
    if (!heeftZet(bord, beurt, hand[beurt])) {
      passen++;
      if (passen >= 2) return einde();
      return geefBeurt();
    }
    teken();
    if (beurt === 2) setTimeout(comp, 300);
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var beste = null;
    hand[2].forEach(function (nr) { legalePlaatsingen(bord, 2, STUKKEN[nr]).forEach(function (p) { if (!beste || grootte(nr) > grootte(beste.nr)) beste = { nr: nr, p: p }; }); });
    if (!beste) { passen++; if (passen >= 2) return einde(); return geefBeurt(); }
    beste.p.cellen.forEach(function (c) { bord[idx(c[0], c[1])] = 2; });
    hand[2].splice(hand[2].indexOf(beste.nr), 1); zetten++; passen = 0;
    geefBeurt();
  }
  function plaats(i, j) {
    if (klaar || beurt !== 1 || bord[idx(i, j)]) return;
    var vind = legalePlaatsingen(bord, 1, STUKKEN[gekozen]).filter(function (p) { return p.stand === stand && p.x === i && p.y === j; });
    if (!vind.length) { klad.textContent = "Daar past dit stuk niet: het moet met een hoek raken en mag geen zijde raken."; return; }
    vind[0].cellen.forEach(function (c) { bord[idx(c[0], c[1])] = 1; });
    hand[1].splice(hand[1].indexOf(gekozen), 1); zetten++; passen = 0;
    if (!hand[1].length && !heeftZet(bord, 1, hand[1])) { /* leeg */ }
    gekozen = hand[1].length ? hand[1][0] : -1; stand = 0;
    geefBeurt();
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      var kleur = bord[i] === 1 ? "#2563eb" : bord[i] === 2 ? "#e03b3b" : "#fff";
      cel.style.cssText = "width:30px;height:30px;border-radius:4px;background:" + kleur + ";border:1px solid #e2e6f0;";
      cel.addEventListener("click", function (ii) { return function () { plaats(ii % N, (ii / N) | 0); }; }(i));
      rooster.appendChild(cel);
    }
    klad.textContent = "Jij blauw, nog " + (hand[1] ? hand[1].length : 0) + " stukken. Kies hieronder een stuk.";
    bediening.innerHTML = "";
    voegKnop("Stuk kiezen (" + (gekozen >= 0 ? grootte(gekozen) + " vakjes" : "-") + ")", function () { if (hand[1].length) { gekozen = hand[1][(hand[1].indexOf(gekozen) + 1) % hand[1].length]; stand = 0; teken(); } });
    voegKnop("Draai", function () { if (gekozen >= 0) { stand = (stand + 1) % STUKKEN[gekozen].standen.length; teken(); } });
    voegKnop("Passen", function () { if (!klaar && beurt === 1) { passen++; if (passen >= 2) return einde(); geefBeurt(); } });
  }
  function voegKnop(t, fn) { var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = t; b.style.margin = ".15rem"; b.addEventListener("click", fn); bediening.appendChild(b); }

  window.__regels = { N: N, STUKKEN: STUKKEN, STUKKENaantal: STUKKEN.length, kanPlaatsen: kanPlaatsen,
    legalePlaatsingen: legalePlaatsingen, heeftZet: heeftZet, scoreVan: scoreVan,
    leeg: function () { return new Array(N * N).fill(0); }, HOEK: HOEK, idx: idx };
  window.spelOpnieuw = nieuw;
  nieuw();
})();