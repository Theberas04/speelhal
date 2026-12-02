// Yahtzee met bonus: streef naar 63 punten voor het bovenste blok.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var dobbel, vast, worpen, gebruikt, score, klaar, begin, boven;
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var bediening = document.createElement("p"); bediening.style.cssText = "display:flex;gap:8px;justify-content:center;";
  var lijst = document.createElement("div");
  lijst.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:560px;margin:0 auto;";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(rij); vlak.appendChild(bediening); vlak.appendChild(lijst);

  var CATS = [
    ["enen", function (d) { return som(d, 1); }], ["tween", function (d) { return som(d, 2); }],
    ["drien", function (d) { return som(d, 3); }], ["vieren", function (d) { return som(d, 4); }],
    ["vijven", function (d) { return som(d, 5); }], ["zessen", function (d) { return som(d, 6); }],
    ["drie gelijk", function (d) { return heeft(d, 3) ? totaal(d) : 0; }], ["vier gelijk", function (d) { return heeft(d, 4) ? totaal(d) : 0; }],
    ["full house", function (d) { return full(d) ? 25 : 0; }], ["kleine straat", function (d) { return straat(d, 4) ? 30 : 0; }],
    ["grote straat", function (d) { return straat(d, 5) ? 40 : 0; }], ["yahtzee", function (d) { return heeft(d, 5) ? 50 : 0; }],
    ["kans", function (d) { return totaal(d); }]];

  function som(d, o) { var t = 0; for (var i = 0; i < d.length; i++) if (d[i] === o) t += o; return t; }
  function totaal(d) { return d.reduce(function (a, b) { return a + b; }, 0); }
  function heeft(d, n) { for (var o = 1; o <= 6; o++) if (d.filter(function (x) { return x === o; }).length >= n) return true; return false; }
  function full(d) { var t = [0, 0, 0, 0, 0, 0, 0]; for (var i = 0; i < d.length; i++) t[d[i]]++; return t.some(function (c) { return c === 3; }) && t.some(function (c) { return c === 2; }); }
  function straat(d, n) { for (var start = 1; start + n - 1 <= 6; start++) { var ok = true; for (var k = 0; k < n; k++) if (d.indexOf(start + k) < 0) ok = false; if (ok) return true; } return false; }
  function gooi() { for (var i = 0; i < 5; i++) if (!vast[i]) dobbel[i] = 1 + Math.floor(Math.random() * 6); worpen++; teken(); }

  function nieuw() {
    dobbel = [1, 1, 1, 1, 1]; vast = [false, false, false, false, false]; worpen = 0;
    gebruikt = []; for (var i = 0; i < CATS.length; i++) gebruikt.push(false);
    score = 0; klaar = false; begin = Date.now(); boven = 0;
    Speelhal.bezig(0);
    gooi();
  }

  function kiesVak(ci) {
    if (klaar || gebruikt[ci] || worpen === 0) return;
    gebruikt[ci] = true; score += CATS[ci][1](dobbel);
    if (ci < 6) boven += CATS[ci][1](dobbel);
    Speelhal.bezig(score);
    if (gebruikt.every(function (g) { return g; })) {
      if (boven >= 63) score += 35;
      klaar = true; teken();
      Speelhal.klaar({ score: score, gewonnen: true, tijdMs: Date.now() - begin, detail: "bovenste blok " + boven + " punten" + (boven >= 63 ? " met bonus" : "") });
      return;
    }
    dobbel = [1, 1, 1, 1, 1]; vast = [false, false, false, false, false]; worpen = 0; gooi();
  }

  function teken() {
    rij.innerHTML = "";
    for (var i = 0; i < 5; i++) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:60px;height:60px;font-size:1.8rem;border-radius:10px;background:" + (vast[i] ? "#dbe6ff" : "#fff") + ";";
      knop.textContent = dobbel[i];
      (function (index) { knop.addEventListener("click", function () { if (worpen < 3 && !klaar) { vast[index] = !vast[index]; teken(); } }); })(i);
      rij.appendChild(knop);
    }
    bediening.innerHTML = "";
    var g = document.createElement("button");
    g.type = "button"; g.className = "knopje klein"; g.textContent = "Gooi opnieuw (" + Math.max(0, 3 - worpen) + ")";
    g.addEventListener("click", function () { if (worpen < 3 && !klaar) gooi(); });
    bediening.appendChild(g);
    lijst.innerHTML = "";
    CATS.forEach(function (cat, ci) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.disabled = gebruikt[ci] || worpen === 0;
      b.style.cssText = "font-size:.76rem;padding:.35rem;" + (gebruikt[ci] ? "opacity:.5;" : "");
      b.textContent = cat[0] + (gebruikt[ci] ? "" : " (" + cat[1](dobbel) + ")");
      (function (index) { b.addEventListener("click", function () { kiesVak(index); }); })(ci);
      lijst.appendChild(b);
    });
    klad.textContent = "Totaal: " + score + " punten - bovenste blok: " + boven + " van 63 (bonus 35 bij 63).";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
