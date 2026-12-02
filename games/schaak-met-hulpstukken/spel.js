// Schaak met hulpstukken: jij krijgt extra dames en torens; pak de zwarte koning.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var bord, gekozen, doelen, beurt, klaar, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 60px)";
  rooster.style.gap = "2px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function in_(a, b) { return a >= 0 && a < N && b >= 0 && b < N; }
  function idx(x, y) { return y * N + x; }
  function maak(k, t) { return { k: k, t: t }; }

  function nieuw() {
    bord = new Array(N * N).fill(null);
    bord[idx(4, 7)] = maak("w", "K");
    bord[idx(3, 7)] = maak("w", "Q");
    bord[idx(4, 6)] = maak("w", "Q");
    bord[idx(0, 7)] = maak("w", "R");
    bord[idx(7, 7)] = maak("w", "R");
    bord[idx(4, 0)] = maak("z", "K");
    bord[idx(3, 1)] = maak("z", "P");
    bord[idx(4, 1)] = maak("z", "P");
    bord[idx(5, 1)] = maak("z", "P");
    gekozen = -1; doelen = []; beurt = 1; klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Jij speelt wit met extra dames en torens. Pak de zwarte koning.";
    Speelhal.bezig(0); teken();
  }
  function zettenVan(i) {
    var p = bord[i]; if (!p) return [];
    var x = i % N, y = Math.floor(i / N), uit = [], dd;
    function vrij(a, b) { return in_(a, b) && (!bord[idx(a, b)] || bord[idx(a, b)].k !== p.k); }
    if (p.t === "P") {
      var dir = p.k === "w" ? -1 : 1;
      if (in_(x, y + dir) && !bord[idx(x, y + dir)]) uit.push(idx(x, y + dir));
      [[1, dir], [-1, dir]].forEach(function (d) { var a = x + d[0], b = y + d[1]; if (in_(a, b) && bord[idx(a, b)] && bord[idx(a, b)].k !== p.k) uit.push(idx(a, b)); });
      return uit;
    }
    if (p.t === "N") {
      [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]].forEach(function (d) { if (vrij(x + d[0], y + d[1])) uit.push(idx(x + d[0], y + d[1])); });
      return uit;
    }
    var richt = [];
    if (p.t === "R" || p.t === "Q") richt = richt.concat([[1, 0], [-1, 0], [0, 1], [0, -1]]);
    if (p.t === "B" || p.t === "Q") richt = richt.concat([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
    if (p.t === "K") richt = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    richt.forEach(function (d) {
      if (p.t === "K") { if (vrij(x + d[0], y + d[1])) uit.push(idx(x + d[0], y + d[1])); return; }
      var a = x + d[0], b = y + d[1];
      while (in_(a, b)) {
        var j = idx(a, b);
        if (!bord[j]) uit.push(j);
        else { if (bord[j].k !== p.k) uit.push(j); break; }
        a += d[0]; b += d[1];
      }
    });
    return uit;
  }
  function waarde(t) { return { K: 1000, Q: 9, R: 5, B: 3, N: 3, P: 1 }[t] || 0; }

  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      var geslagen = bord[i];
      bord[i] = bord[gekozen]; bord[gekozen] = null;
      gekozen = -1; doelen = []; zetten++; Speelhal.bezig(zetten); teken();
      if (geslagen && geslagen.t === "K") return einde(true, "Je pakte de zwarte koning!");
      beurt = 2; setTimeout(zwart, 320); return;
    }
    if (bord[i] && bord[i].k === "w") { gekozen = i; doelen = zettenVan(i); } else { gekozen = -1; doelen = []; }
    teken();
  }
  function zwart() {
    if (klaar || beurt !== 2) return;
    var opties = [], i;
    for (i = 0; i < bord.length; i++) if (bord[i] && bord[i].k === "z") zettenVan(i).forEach(function (n) { opties.push({ van: i, naar: n }); });
    if (!opties.length) return einde(true, "Zwart kan niet meer; jij wint!");
    var beste = null, bs = -1;
    opties.forEach(function (o) { var s = (bord[o.naar] ? waarde(bord[o.naar].t) * 10 : 0) + Math.random(); if (s > bs) { bs = s; beste = o; } });
    var geslagen = bord[beste.naar];
    bord[beste.naar] = bord[beste.van]; bord[beste.van] = null; zetten++; teken();
    if (geslagen && geslagen.t === "K") return einde(false, "Zwart pakte jouw koning.");
    beurt = 1;
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
    teken();
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      var x = i % N, y = Math.floor(i / N);
      var achter = ((x + y) % 2 === 0) ? "#efe7d2" : "#c9b48a";
      if (gekozen === i) achter = "#b8c9f7";
      if (doelen.indexOf(i) >= 0) achter = "#ffe7a3";
      knop.style.cssText = "width:60px;height:60px;border-radius:4px;background:" + achter +
        ";font:700 1.5rem system-ui;color:" + ((bord[i] && bord[i].k === "w") ? "#2563eb" : "#1b1f2a") + ";";
      knop.textContent = bord[i] ? bord[i].t : "";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }
  window.spelOpnieuw = nieuw; nieuw();
})();