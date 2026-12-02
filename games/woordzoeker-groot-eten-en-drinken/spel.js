// Woordzoeker groot: eten en drinken -- een groot letterrooster met veel woorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 14;
  var WOORDEN = ["BROOD", "KAAS", "MELK", "APPEL", "SOEP", "KOEK", "RIJST", "WATER", "SUIKER", "BOTER"];
  var GEHEIM = null;            // letters van het geheime woord, of null
  var RICHTINGEN = [[0, 1], [1, 0], [1, 1], [-1, 1]];
  var grid, vindWoorden, cellen, gekozen, klaar, beginTijd;

  var kop = document.createElement("p");
  kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", minmax(22px, 30px))";
  rooster.style.gap = "2px";
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(meld);

  function leg(woord) {
    for (var t = 0; t < 250; t++) {
      var d = RICHTINGEN[Math.floor(Math.random() * RICHTINGEN.length)];
      var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
      var er = r + d[0] * (woord.length - 1), ec = c + d[1] * (woord.length - 1);
      if (er < 0 || ec < 0 || er >= N || ec >= N) continue;
      var ok = true;
      for (var k = 0; k < woord.length; k++) {
        var cel = (r + d[0] * k) * N + (c + d[1] * k);
        if (grid[cel] && grid[cel] !== woord[k]) { ok = false; break; }
      }
      if (!ok) continue;
      for (var k = 0; k < woord.length; k++) grid[(r + d[0] * k) * N + (c + d[1] * k)] = woord[k];
      return true;
    }
    return false;
  }

  function nieuw() {
    for (var poging = 0; poging < 200; poging++) {
      grid = new Array(N * N).fill("");
      var gelukt = true;
      for (var w = 0; w < WOORDEN.length; w++) if (!leg(WOORDEN[w])) { gelukt = false; break; }
      if (gelukt) break;
    }
    for (var i = 0; i < N * N; i++) if (!grid[i]) grid[i] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    vindWoorden = []; cellen = {}; gekozen = -1; klaar = false; beginTijd = Date.now();
    kop.textContent = "Tik de eerste en dan de laatste letter van een woord.";
    Speelhal.bezig(0);
    teken();
  }

  function lijn(a, b) {
    var ra = (a / N) | 0, ca = a % N, rb = (b / N) | 0, cb = b % N;
    var dr = Math.sign(rb - ra), dc = Math.sign(cb - ca);
    if (!(dr === 0 || dc === 0 || Math.abs(rb - ra) === Math.abs(cb - ca))) return null;
    var uit = [], r = ra, c = ca;
    while (true) {
      uit.push(r * N + c);
      if (r === rb && c === cb) break;
      r += dr; c += dc;
      if (uit.length > N + 1) return null;
    }
    return uit;
  }

  function kies(i) {
    if (klaar) return;
    if (gekozen < 0) { gekozen = i; teken(); return; }
    if (gekozen === i) { gekozen = -1; teken(); return; }
    var seq = lijn(gekozen, i);
    if (!seq) { gekozen = i; teken(); return; }
    var tekst = seq.map(function (x) { return grid[x]; }).join("");
    var idx = WOORDEN.indexOf(tekst);
    if (idx < 0) idx = WOORDEN.indexOf(tekst.split("").reverse().join(""));
    if (idx >= 0 && vindWoorden.indexOf(idx) < 0) {
      vindWoorden.push(idx);
      cellen[idx] = seq;
      Speelhal.bezig(vindWoorden.length);
      gekozen = -1;
      teken();
      if (vindWoorden.length === WOORDEN.length) einde();
    } else { gekozen = i; teken(); }
  }

  function gevondenCel(i) {
    for (var w in cellen) if (cellen[w].indexOf(i) >= 0) return true;
    return false;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      var g = gevondenCel(i);
      b.style.cssText = "min-width:22px;min-height:22px;font-size:.72rem;font-weight:700;padding:0;" +
        "background:" + (g ? "#bbf7d0" : i === gekozen ? "#dbeafe" : "#fff") + ";" +
        "border:1px solid #cbd2e0;";
      b.textContent = grid[i];
      (function (index) { b.addEventListener("click", function () { kies(index); }); })(i);
      rooster.appendChild(b);
    }
    var rest = [];
    WOORDEN.forEach(function (w, k) { if (vindWoorden.indexOf(k) < 0) rest.push(w); });
    meld.textContent = "Nog te zoeken: " + rest.join(", ");
    if (GEHEIM) {
      var geheim = GEHEIM.map(function (l, k) { return vindWoorden.indexOf(k) >= 0 ? l : "_"; }).join(" ");
      meld.textContent += "   Geheim: " + geheim;
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    Speelhal.klaar({
      score: Math.max(0, 1000 - Math.round(ms / 1000)),
      tijdMs: ms,
      zetten: WOORDEN.length,
      gewonnen: true,
      detail: GEHEIM ? "alle woorden gevonden, geheim woord: " + GEHEIM.join("") : "alle woorden gevonden"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
