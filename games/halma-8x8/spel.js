// Halma 8x8: breng je leger van je eigen hoekpunt naar de overliggende hoek.
// Je schuift een vakje verder in elke richting of springt over een bezet vakje
// naar het lege vakje erachter; meerdere sprongen achter elkaar mogen. Wie het
// eerst al zijn stukken in de overhoek heeft, wint. Jij tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, MAAT = 52, MARGE = 14;
  var K = 2;                    // grootte van het hoekdriehoekje: x+y<=K
  var doek = document.createElement("canvas"), stift;
  doek.width = doek.height = MARGE * 2 + N * MAAT;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function idx(x, y) { return (x >= 0 && x < N && y >= 0 && y < N) ? y * N + x : -1; }
  function cx(i) { return i % N; } function cy(i) { return (i / N) | 0; }
  function driehoek(hoek) {
    var uit = [];
    for (var x = 0; x < N; x++) for (var y = 0; y < N; y++) {
      if (hoek === 1 && x + y <= K) uit.push(idx(x, y));
      if (hoek === 2 && (N - 1 - x) + (N - 1 - y) <= K) uit.push(idx(x, y));
    }
    return uit;
  }
  var START = { 1: driehoek(1), 2: driehoek(2) };   // blauw linksonder, rood rechtsboven
  var DOEL = { 1: driehoek(2), 2: driehoek(1) };
  var R = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

  function bereik(bord, i) {
    var gezien = {}, uit = [], wacht = [i];
    gezien[i] = 1;
    while (wacht.length) {
      var c = wacht.shift(), x = cx(c), y = cy(c);
      R.forEach(function (d) {
        var nx = x + d[0], ny = y + d[1], n = idx(nx, ny);
        if (n < 0) return;
        if (bord[n] === 0) { if (!gezien[n]) { gezien[n] = 1; uit.push(n); wacht.push(n); } }
        else {
          var jx = x + 2 * d[0], jy = y + 2 * d[1], j = idx(jx, jy);
          if (j >= 0 && bord[j] === 0 && !gezien[j]) { gezien[j] = 1; uit.push(j); wacht.push(j); }
        }
      });
    }
    return uit;
  }
  function buurVakken(bord, i) {
    var x = cx(i), y = cy(i), uit = [];
    R.forEach(function (d) { var n = idx(x + d[0], y + d[1]); if (n >= 0 && bord[n] === 0) uit.push(n); });
    return uit;
  }
  function thuis(bord, kleur) { return DOEL[kleur].every(function (i) { return bord[i] === kleur; }); }

  var bord, gekozen, doelen, klaar, begin, zetten, beurt;
  function nieuw() {
    bord = new Array(N * N).fill(0);
    START[1].forEach(function (i) { bord[i] = 1; });
    START[2].forEach(function (i) { bord[i] = 2; });
    gekozen = -1; doelen = []; klaar = false; begin = Date.now(); zetten = 0; beurt = 1;
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: gewonnen, tijdMs: Date.now() - begin, detail: tekst });
  }
  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      bord[i] = 1; bord[gekozen] = 0; zetten++; gekozen = -1; doelen = []; teken();
      if (thuis(bord, 1)) return einde(true, "Alle stukken over in " + zetten + " zetten!");
      beurt = 2; setTimeout(comp, 300); return;
    }
    if (bord[i] === 1) { gekozen = i; doelen = bereik(bord, i); } else { gekozen = -1; doelen = []; }
    teken();
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var doel = DOEL[2], cen = { x: 0, y: 0 };
    doel.forEach(function (i) { cen.x += cx(i); cen.y += cy(i); });
    cen.x /= doel.length; cen.y /= doel.length;
    var beste = null, score = 1e9;
    for (var i = 0; i < bord.length; i++) if (bord[i] === 2) {
      bereik(bord, i).forEach(function (j) {
        if (DOEL[2].indexOf(j) >= 0 && bord[j] !== 0) return;
        var d = Math.abs(cx(j) - cen.x) + Math.abs(cy(j) - cen.y);
        var inDoel = DOEL[2].indexOf(j) >= 0 ? -5 : 0;
        var s = d + inDoel + Math.abs(bord[i] === 2 && DOEL[2].indexOf(i) >= 0 ? 3 : 0) + Math.random();
        if (s < score) { score = s; beste = { van: i, naar: j }; }
      });
    }
    if (!beste) { beurt = 1; teken(); return; }
    bord[beste.naar] = 2; bord[beste.van] = 0; zetten++; teken();
    if (thuis(bord, 2)) return einde(false, "De computer bracht alles over.");
    beurt = 1;
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < N * N; i++) {
      var x = MARGE + cx(i) * MAAT + MAAT / 2, y = MARGE + cy(i) * MAAT + MAAT / 2;
      var inStart = START[1].indexOf(i) >= 0 || START[2].indexOf(i) >= 0;
      stift.beginPath(); stift.arc(x, y, MAAT * 0.4, 0, Math.PI * 2);
      stift.fillStyle = START[1].indexOf(i) >= 0 ? "#dbe6ff" : START[2].indexOf(i) >= 0 ? "#f4d9d9" : "#eef1f8";
      stift.fill(); stift.lineWidth = 1; stift.strokeStyle = "#cfd5e4"; stift.stroke();
      if (bord[i]) { stift.beginPath(); stift.arc(x, y, MAAT * 0.32, 0, Math.PI * 2); stift.fillStyle = bord[i] === 1 ? "#2563eb" : "#c0272d"; stift.fill(); }
      if (i === gekozen) { stift.beginPath(); stift.arc(x, y, MAAT * 0.4, 0, Math.PI * 2); stift.lineWidth = 3; stift.strokeStyle = "#f59e0b"; stift.stroke(); }
      if (doelen.indexOf(i) >= 0) { stift.beginPath(); stift.arc(x, y, MAAT * 0.14, 0, Math.PI * 2); stift.fillStyle = "#f59e0b"; stift.fill(); }
    }
    klad.textContent = "Jij blauw: breng al je stukken naar rechtsboven. Over: " + DOEL[1].reduce(function (n, i) { return n + (bord[i] === 1 ? 1 : 0); }, 0) + "/" + DOEL[1].length + ".";
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    var beste = -1, bd = 1e9;
    for (var i = 0; i < N * N; i++) { var x = MARGE + cx(i) * MAAT + MAAT / 2, y = MARGE + cy(i) * MAAT + MAAT / 2, d = Math.abs(x - px) + Math.abs(y - py); if (d < bd) { bd = d; beste = i; } }
    if (bd < MAAT * 0.7) klik(beste);
  });

  window.__regels = { N: N, K: K, buurVakken: buurVakken, bereik: bereik, thuis: thuis, START: START, DOEL: DOEL,
    leeg: function () { return new Array(N * N).fill(0); }, idx: idx };
  window.spelOpnieuw = nieuw;
  nieuw();
})();