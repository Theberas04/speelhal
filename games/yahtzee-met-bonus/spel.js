// Yahtzee met bonus: vijf dobbelstenen, drie worpen, dertien vakjes. Het
// bovenste blok moet 63 punten halen voor de bonus van 35 punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 5, MAX_WORPEN = 3, BONUS = 35, BOVEN_DREMPEL = 63;

  function som(d, o) { var t = 0, i; for (i = 0; i < d.length; i++) if (d[i] === o) t += o; return t; }
  function totaal(d) { var t = 0, i; for (i = 0; i < d.length; i++) t += d[i]; return t; }
  function telling(d) { var t = [0, 0, 0, 0, 0, 0, 0], i; for (i = 0; i < d.length; i++) t[d[i]]++; return t; }
  function heeft(d, n) { var t = telling(d), o; for (o = 1; o <= 6; o++) if (t[o] >= n) return true; return false; }
  function full(d) { var t = telling(d), o, paar = false, drie = false; for (o = 1; o <= 6; o++) { if (t[o] === 2) paar = true; if (t[o] === 3) drie = true; } return paar && drie; }
  function straat(d, n) { var uniek = {}, i, start, k, ok; for (i = 0; i < d.length; i++) uniek[d[i]] = true; for (start = 1; start + n - 1 <= 6; start++) { ok = true; for (k = 0; k < n; k++) if (!uniek[start + k]) ok = false; if (ok) return true; } return false; }

  var VAKKEN = [
    ["enen", true, function (d) { return som(d, 1); }],
    ["twee\u00ebn", true, function (d) { return som(d, 2); }],
    ["drie\u00ebn", true, function (d) { return som(d, 3); }],
    ["vieren", true, function (d) { return som(d, 4); }],
    ["vijven", true, function (d) { return som(d, 5); }],
    ["zessen", true, function (d) { return som(d, 6); }],
    ["drie gelijk", false, function (d) { return heeft(d, 3) ? totaal(d) : 0; }],
    ["vier gelijk", false, function (d) { return heeft(d, 4) ? totaal(d) : 0; }],
    ["full house", false, function (d) { return full(d) ? 25 : 0; }],
    ["kleine straat", false, function (d) { return straat(d, 4) ? 30 : 0; }],
    ["grote straat", false, function (d) { return straat(d, 5) ? 40 : 0; }],
    ["yahtzee", false, function (d) { return heeft(d, 5) ? 50 : 0; }],
    ["kans", false, function (d) { return totaal(d); }]
  ];
  function vakPunten(ci, d) { return VAKKEN[ci][2](d); }
  function bonusPunten(boven) { return boven >= BOVEN_DREMPEL ? BONUS : 0; }

  var dobbel, vast, worpen, gebruikt, scoren, score, boven, klaar, begin;
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;flex-wrap:wrap;";
  var bediening = document.createElement("p");
  bediening.className = "klad";
  var lijst = document.createElement("div");
  lijst.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:620px;margin:0 auto;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(rij); vlak.appendChild(bediening); vlak.appendChild(lijst);

  function nieuw() {
    dobbel = [1, 1, 1, 1, 1]; vast = [false, false, false, false, false]; worpen = 0;
    gebruikt = []; scoren = [];
    var i; for (i = 0; i < VAKKEN.length; i++) { gebruikt.push(false); scoren.push(0); }
    score = 0; boven = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    gooi();
  }

  function gooi() {
    var i; for (i = 0; i < AANTAL; i++) if (!vast[i]) dobbel[i] = 1 + Math.floor(Math.random() * 6);
    worpen++;
    teken();
  }

  function kiesVak(ci) {
    if (klaar || gebruikt[ci] || worpen === 0) return;
    var p = vakPunten(ci, dobbel);
    gebruikt[ci] = true; scoren[ci] = p; score += p;
    if (VAKKEN[ci][1]) boven += p;
    Speelhal.bezig(score);
    if (gebruikt.every(function (g) { return g; })) {
      var bonus = bonusPunten(boven);
      score += bonus; klaar = true; teken();
      Speelhal.klaar({ score: score, gewonnen: true, tijdMs: Date.now() - begin, zetten: VAKKEN.length,
        detail: "Bovenste blok " + boven + " van 63, bonus " + bonus + " punten." });
      return;
    }
    dobbel = [1, 1, 1, 1, 1]; vast = [false, false, false, false, false]; worpen = 0;
    gooi();
  }

  function teken() {
    rij.innerHTML = "";
    var i;
    for (i = 0; i < AANTAL; i++) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:60px;height:60px;font-size:1.8rem;border-radius:10px;background:" + (vast[i] ? "#dbe6ff" : "#fff") + ";";
      knop.textContent = dobbel[i];
      (function (index) { knop.addEventListener("click", function () { if (worpen < MAX_WORPEN && !klaar) { vast[index] = !vast[index]; teken(); } }); })(i);
      rij.appendChild(knop);
    }
    bediening.innerHTML = "";
    var g = document.createElement("button");
    g.type = "button"; g.className = "knopje klein";
    g.textContent = "Gooi opnieuw (" + Math.max(0, MAX_WORPEN - worpen) + ")";
    g.disabled = worpen >= MAX_WORPEN || klaar;
    g.addEventListener("click", function () { if (worpen < MAX_WORPEN && !klaar) gooi(); });
    bediening.appendChild(g);
    var info = document.createElement("span");
    info.className = "klein"; info.style.marginLeft = "8px";
    info.textContent = "Bonus bij 63+ : bovenste blok nu " + boven;
    bediening.appendChild(info);
    lijst.innerHTML = "";
    VAKKEN.forEach(function (vak, ci) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.disabled = gebruikt[ci] || worpen === 0 || klaar;
      b.style.cssText = "font-size:.78rem;padding:.35rem;" + (gebruikt[ci] ? "opacity:.5;" : "");
      b.textContent = vak[0] + (gebruikt[ci] ? " (" + scoren[ci] + ")" : worpen === 0 ? "" : " (" + vakPunten(ci, dobbel) + ")");
      (function (index) { b.addEventListener("click", function () { kiesVak(index); }); })(ci);
      lijst.appendChild(b);
    });
    klad.textContent = "Totaal " + score + " punten, bovenste blok " + boven + " van 63" + (klaar ? " -- klaar" : "") + ".";
  }

  window.spelOpnieuw = nieuw;
  window.spelReken = { VAKKEN: VAKKEN, vakPunten: vakPunten, bonusPunten: bonusPunten, som: som, full: full, straat: straat, BONUS: BONUS, BOVEN_DREMPEL: BOVEN_DREMPEL };
  nieuw();
})();
