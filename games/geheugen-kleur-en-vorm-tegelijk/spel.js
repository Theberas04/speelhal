// Geheugen: kleur en vorm tegelijk: onthoud de reeks.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SYMBOLEN = ["<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><rect x=\"6\" y=\"6\" width=\"28\" height=\"28\" rx=\"3\" fill=\"#e11d48\"/></svg>","<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><circle cx=\"20\" cy=\"20\" r=\"15\" fill=\"#2563eb\"/></svg>","<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><polygon points=\"20,6 35,34 5,34\" fill=\"#0f9d58\"/></svg>","<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><polygon points=\"20,4 36,20 20,36 4,20\" fill=\"#f59e0b\"/></svg>","<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><polygon points=\"20.0,4.0 24.1,14.3 35.2,15.1 26.7,22.2 29.4,32.9 20.0,27.0 10.6,32.9 13.3,22.2 4.8,15.1 15.9,14.3\" fill=\"#7c3aed\"/></svg>","<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><path d=\"M20 34 C6 24 4 14 11 10 C16 7 20 11 20 15 C20 11 24 7 29 10 C36 14 34 24 20 34 Z\" fill=\"#0e7490\"/></svg>"];
  var LENGTE = 5;
  var toonVak = document.createElement("div");
  toonVak.style.cssText = "display:flex;justify-content:center;align-items:center;gap:8px;min-height:80px;";
  vlak.appendChild(toonVak);
  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);
  var kiesVak = document.createElement("div");
  kiesVak.style.cssText = "display:grid;grid-template-columns:repeat(5,68px);gap:8px;justify-content:center;margin-top:10px;";
  vlak.appendChild(kiesVak);
  var reeks, stand, score, klaarV;

  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = l[i]; l[i] = l[j]; l[j] = t;
    }
    return l;
  }
  function blok(tekst, kleur) {
    var d = document.createElement("div");
    d.style.cssText = "width:64px;height:64px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;" +
      "border-radius:12px;background:" + (kleur || "#eef1f9") + ";";
    d.innerHTML = tekst;
    return d;
  }
  function nieuw() {
    klaarV = false; stand = 0; score = 0;
    var pool = schud(SYMBOLEN.slice());
    reeks = [];
    for (var i = 0; i < LENGTE; i++) reeks.push(pool[i % pool.length]);
    kiesVak.innerHTML = ""; toonVak.innerHTML = "";
    regel.textContent = "Kijk goed...";
    Speelhal.bezig(0);
    toonReeks();
  }
  function toonReeks() {
    var i = 0;
    (function stap() {
      if (klaarV) return;
      toonVak.innerHTML = "";
      if (i >= reeks.length) { setTimeout(kies, 350); return; }
      toonVak.appendChild(blok(reeks[i], "#fff"));
      i++;
      setTimeout(stap, 550);
    })();
  }
  function uniekeSym() {
    var uit = [];
    reeks.forEach(function (s) { if (uit.indexOf(s) < 0) uit.push(s); });
    return uit;
  }
  function kies() {
    if (klaarV) return;
    stand = 0;
    regel.textContent = "Klik de reeks in de juiste volgorde. Goed: " + score;
    var opts = uniekeSym();
    var overige = SYMBOLEN.filter(function (s) { return opts.indexOf(s) < 0; });
    overige = schud(overige).slice(0, Math.max(0, 9 - opts.length));
    opts = schud(opts.concat(overige));
    kiesVak.innerHTML = "";
    opts.forEach(function (s) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:68px;height:68px;font-size:1.9rem;border-radius:12px;";
      knop.innerHTML = s;
      knop.addEventListener("click", function () { klik(s, knop); });
      kiesVak.appendChild(knop);
    });
  }
  function klik(s, knop) {
    if (klaarV) return;
    if (s === reeks[stand]) {
      stand++; score += 1; Speelhal.bezig(score);
      knop.style.background = "#cdebd6";
      if (stand >= reeks.length) { klaarV = true; einde(true); }
    } else {
      knop.style.background = "#f6c9c9";
      klaarV = true;
      einde(false);
    }
  }
  function einde(win) {
    regel.textContent = win ? "Hele reeks goed! " + score + " van " + reeks.length + "." :
      "Mis. Je had " + score + " van " + reeks.length + " goed.";
    Speelhal.klaar({ score: score, tijdMs: null, gewonnen: win,
      detail: score + " van " + reeks.length + " goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
