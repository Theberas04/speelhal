// Schaken 960: de stukken staan op een willekeurige achterste rij. Koning slaan wint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord, gekozen, doelen, klaar, beurt, begin;
  var SYM = { K: "\u2654", Q: "\u2655", R: "\u2656", B: "\u2657", N: "\u2658", P: "\u2659",
    k: "\u265A", q: "\u265B", r: "\u265C", b: "\u265D", n: "\u265E", p: "\u265F" };
  var WAARDE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(8, 52px)";
  rooster.style.gap = "2px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function isWit(c) { return !!c && c === c.toUpperCase(); }
  function xx(i) { return i % 8; }
  function yy(i) { return (i / 8) | 0; }
  function ix(a, b) { return b * 8 + a; }
  function binnen(a, b) { return a >= 0 && a < 8 && b >= 0 && b < 8; }

  function achterRij() {
    var plekken = [0, 1, 2, 3, 4, 5, 6, 7], rij = new Array(8).fill("");
    function pak() { return plekken.splice(Math.floor(Math.random() * plekken.length), 1)[0]; }
    function pakKleur(par) {
      var k = plekken.filter(function (p) { return p % 2 === par; });
      var i = k[Math.floor(Math.random() * k.length)];
      plekken.splice(plekken.indexOf(i), 1);
      return i;
    }
    rij[pakKleur(0)] = "B"; rij[pakKleur(1)] = "B";
    rij[pak()] = "Q";
    rij[pak()] = "N"; rij[pak()] = "N";
    plekken.sort(function (a, b) { return a - b; });
    rij[plekken[0]] = "R"; rij[plekken[1]] = "K"; rij[plekken[2]] = "R";
    return rij;
  }

  function nieuw() {
    bord = new Array(64).fill("");
    var wr = achterRij(), zr = achterRij();
    for (var i = 0; i < 8; i++) {
      bord[ix(i, 7)] = wr[i]; bord[ix(i, 6)] = "P";
      bord[ix(i, 0)] = zr[i].toLowerCase(); bord[ix(i, 1)] = "p";
    }
    gekozen = -1; doelen = []; klaar = false; beurt = "w"; begin = Date.now();
    klad.textContent = "Jij speelt wit. Klik een stuk en dan een groen vakje. Wie de koning slaat, wint.";
    Speelhal.bezig(0);
    teken();
  }

  function zettenVan(i, b) {
    var c = b[i], uit = [];
    if (!c) return uit;
    var wit = isWit(c), t = c.toUpperCase(), a = xx(i), d = yy(i);
    function vrij(v) { return !b[v] || isWit(b[v]) !== wit; }
    if (t === "P") {
      var stap = wit ? -1 : 1;
      if (binnen(a, d + stap) && !b[ix(a, d + stap)]) {
        uit.push(ix(a, d + stap));
        if (((wit && d === 6) || (!wit && d === 1)) && !b[ix(a, d + 2 * stap)]) uit.push(ix(a, d + 2 * stap));
      }
      [-1, 1].forEach(function (s) {
        if (binnen(a + s, d + stap) && b[ix(a + s, d + stap)] && isWit(b[ix(a + s, d + stap)]) !== wit) uit.push(ix(a + s, d + stap));
      });
      return uit;
    }
    if (t === "N" || t === "K") {
      var m = t === "N" ? [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]
        : [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
      m.forEach(function (v) {
        if (binnen(a + v[0], d + v[1]) && vrij(ix(a + v[0], d + v[1]))) uit.push(ix(a + v[0], d + v[1]));
      });
      return uit;
    }
    var richt = [];
    if (t === "B" || t === "Q") richt = richt.concat([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
    if (t === "R" || t === "Q") richt = richt.concat([[1, 0], [-1, 0], [0, 1], [0, -1]]);
    richt.forEach(function (v) {
      var nx = a + v[0], ny = d + v[1];
      while (binnen(nx, ny)) {
        if (!b[ix(nx, ny)]) uit.push(ix(nx, ny));
        else { if (isWit(b[ix(nx, ny)]) !== wit) uit.push(ix(nx, ny)); break; }
        nx += v[0]; ny += v[1];
      }
    });
    return uit;
  }

  function doe(b, van, naar) {
    var c = b[van];
    b[naar] = c; b[van] = "";
    if (c === "P" && yy(naar) === 0) b[naar] = "Q";
    if (c === "p" && yy(naar) === 7) b[naar] = "q";
  }

  function heeftKoning(wit) { return bord.indexOf(wit ? "K" : "k") >= 0; }

  function einde(gewonnen, verhaal) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, detail: verhaal });
  }

  function klik(i) {
    if (klaar || beurt !== "w") return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      doe(bord, gekozen, i);
      gekozen = -1; doelen = []; teken();
      if (!heeftKoning(false)) return einde(true, "Je sloeg de zwarte koning.");
      beurt = "z";
      setTimeout(zetZwart, 300);
      return;
    }
    if (bord[i] && isWit(bord[i])) { gekozen = i; doelen = zettenVan(i, bord); }
    else { gekozen = -1; doelen = []; }
    teken();
  }

  function zetZwart() {
    if (klaar || beurt !== "z") return;
    var alle = [], i;
    for (i = 0; i < 64; i++) if (bord[i] && !isWit(bord[i])) {
      zettenVan(i, bord).forEach(function (naar) { alle.push({ van: i, naar: naar }); });
    }
    if (!alle.length) return einde(true, "Zwart zit klem.");
    var beste = -1, kies = alle[0];
    alle.forEach(function (z) {
      var slag = bord[z.naar] ? WAARDE[bord[z.naar].toLowerCase()] : 0;
      var w = slag * 10 + Math.random();
      if (w > beste) { beste = w; kies = z; }
    });
    doe(bord, kies.van, kies.naar);
    teken();
    if (!heeftKoning(true)) return einde(false, "De computer sloeg jouw koning.");
    beurt = "w";
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 64; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var donker = (xx(i) + yy(i)) % 2 === 1;
      var achter = donker ? "#c9d2e8" : "#eef1f8";
      if (gekozen === i) achter = "#b8c9f7";
      if (doelen.indexOf(i) >= 0) achter = "#bfe8c4";
      knop.style.cssText = "width:52px;height:52px;font-size:2rem;line-height:1;border-radius:6px;" +
        "background:" + achter + ";color:" + (bord[i] && isWit(bord[i]) ? "#fff" : "#1b1f2a") + ";" +
        "text-shadow:" + (bord[i] && isWit(bord[i]) ? "0 0 1px #333" : "none") + ";";
      knop.textContent = bord[i] ? SYM[bord[i]] : "";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
