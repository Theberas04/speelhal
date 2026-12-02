// Woordzoeker groot: wintersport — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["skiën", "snowboarden", "schaatsen", "rodelen", "ijshockey", "langlaufen", "sleeën", "curling", "bobsleeën", "sneeuwpop"], "grootte": 14, "geheim": null};

  var G, gevonden, klaar, eerste, begin, geheimLetters;
  var kop = maak("p", "klein", "");
  var bord = maak("div", "grid", "");
  bord.style.gridTemplateColumns = "repeat(" + D.grootte + ", 30px)";
  bord.style.gap = "2px";
  var lijst = maak("p", "klein", "");
  var geheimEl = maak("p", "klein", "");
  vlak.appendChild(kop); vlak.appendChild(bord); vlak.appendChild(lijst); vlak.appendChild(geheimEl);
  var RICHT = [[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]];
  function nieuw() {
    klaar = false; eerste = null; begin = Date.now(); gevonden = []; geheimLetters = [];
    var n = D.grootte;
    G = [];
    for (var i = 0; i < n; i++) { G.push([]); for (var j = 0; j < n; j++) G[i].push(null); }
    D.woorden.forEach(function (w) {
      if (w.length > n) return;
      for (var poging = 0; poging < 80; poging++) {
        var r = Math.floor(Math.random() * n), c = Math.floor(Math.random() * n), d = RICHT[Math.floor(Math.random() * 8)];
        if (past(w, r, c, d)) { zet(w, r, c, d); return; }
      }
    });
    for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) if (!G[a][b]) G[a][b] = String.fromCharCode(97 + Math.floor(Math.random() * 26));
    teken(); Speelhal.bezig(0);
  }
  function past(w, r, c, d) {
    for (var i = 0; i < w.length; i++) {
      var rr = r + d[0] * i, cc = c + d[1] * i;
      if (rr < 0 || cc < 0 || rr >= D.grootte || cc >= D.grootte) return false;
      if (G[rr][cc] && G[rr][cc] !== w[i]) return false;
    }
    return true;
  }
  function zet(w, r, c, d) { for (var i = 0; i < w.length; i++) G[r + d[0] * i][c + d[1] * i] = w[i]; }
  function teken() {
    kop.textContent = "Zoek de woorden in het rooster (" + gevonden.length + " van " + D.woorden.length + ")";
    bord.innerHTML = "";
    for (var r = 0; r < D.grootte; r++) for (var c = 0; c < D.grootte; c++) {
      (function (r, c) {
        var b = maak("button", "knopje", G[r][c].toUpperCase()); b.type = "button";
        b.style.width = "30px"; b.style.height = "30px"; b.style.padding = "0"; b.style.fontSize = "0.8rem";
        if (eerste && eerste.r === r && eerste.c === c) b.style.background = "#c7d2fe";
        b.addEventListener("click", function () { klik(r, c); });
        bord.appendChild(b);
      })(r, c);
    }
    lijst.textContent = D.woorden.map(function (w) { return gevonden.indexOf(w) >= 0 ? "\u2713 " + w : w; }).join("   ");
    if (D.geheim) geheimEl.textContent = "Geheim: " + geheimLetters.join(" ") + (geheimLetters.length >= D.woorden.length ? "  \u2192  " + D.geheim : "");
  }
  function klik(r, c) {
    if (klaar) return;
    if (!eerste) { eerste = { r: r, c: c }; teken(); return; }
    var lijn = maakLijn(eerste, { r: r, c: c });
    eerste = null;
    if (lijn) {
      var s = lijn.map(function (p) { return G[p.r][p.c]; }).join("");
      var w = D.woorden.filter(function (x) { return x === s || x === s.split("").reverse().join(""); })[0];
      if (w && gevonden.indexOf(w) < 0) {
        gevonden.push(w);
        if (D.geheim) geheimLetters.push(D.geheim[gevonden.length - 1] || "?");
        Speelhal.bezig(gevonden.length);
        if (gevonden.length === D.woorden.length) { teken(); return einde(); }
      }
    }
    teken();
  }
  function maakLijn(a, b) {
    var dr = b.r - a.r, dc = b.c - a.c;
    if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
    var stappen = Math.max(Math.abs(dr), Math.abs(dc));
    if (stappen < 1) return null;
    var sr = dr === 0 ? 0 : dr / Math.abs(dr), sc = dc === 0 ? 0 : dc / Math.abs(dc), uit = [];
    for (var i = 0; i <= stappen; i++) uit.push({ r: a.r + sr * i, c: a.c + sc * i });
    return uit;
  }
  function einde() { klaar = true; Speelhal.klaar({ score: gevonden.length * 10, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle woorden gevonden" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
