// Zeeslag met mijnen: sommige vakken mag je niet raken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, SCHEPEN = 5, MIJNEN = 5;
  var vijand, eigen, mijnen, geschoten, vijandSchoot, stoten, beurt, klaar, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 46px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function kiesPlekken(n) {
    var uit = [];
    while (uit.length < n) { var p = Math.floor(Math.random() * N * N); if (uit.indexOf(p) < 0) uit.push(p); }
    return uit;
  }
  function nieuw() {
    vijand = kiesPlekken(SCHEPEN); eigen = kiesPlekken(SCHEPEN);
    var vrij = []; for (var i = 0; i < N * N; i++) if (vijand.indexOf(i) < 0) vrij.push(i);
    vrij.sort(function () { return Math.random() - 0.5; });
    mijnen = vrij.slice(0, MIJNEN);
    geschoten = new Array(N * N).fill(0); vijandSchoot = new Array(N * N).fill(0);
    stoten = 0; beurt = 1; klaar = false; zetten = 0;
    klad.textContent = "Schiet op de vloot, maar raak geen mijnen (max 3 stoten).";
    Speelhal.bezig(0); teken();
  }
  function geraakt(s, l) { var n = 0, i; for (i = 0; i < l.length; i++) if (s[l[i]] === 2) n++; return n; }
  function vuur(i) {
    if (klaar || beurt !== 1 || geschoten[i]) return;
    if (mijnen.indexOf(i) >= 0) { geschoten[i] = 4; stoten++; Speelhal.bezig(geraakt(geschoten, vijand) * 20); teken(); if (stoten >= 3) { klaar = true; return einde(false, "Drie mijnen geraakt."); } return; }
    geschoten[i] = vijand.indexOf(i) >= 0 ? 2 : 1;
    zetten++; Speelhal.bezig(geraakt(geschoten, vijand) * 20); teken();
    if (geraakt(geschoten, vijand) === SCHEPEN) { klaar = true; return einde(true, "Vloot vernietigd in " + zetten + " schoten!"); }
    beurt = 2; setTimeout(tegen, 350);
  }
  function tegen() {
    if (klaar || beurt !== 2) return;
    var open = [], i;
    for (i = 0; i < N * N; i++) if (!vijandSchoot[i]) open.push(i);
    if (!open.length) return;
    var kies = open[Math.floor(Math.random() * open.length)];
    vijandSchoot[kies] = eigen.indexOf(kies) >= 0 ? 2 : 1;
    if (geraakt(vijandSchoot, eigen) === SCHEPEN) { klaar = true; teken(); return einde(false, "De vijand vernietigde jouw vloot."); }
    beurt = 1; teken();
  }
  function einde(g, t) { klaar = true; Speelhal.klaar({ score: g ? 100 : 0, gewonnen: g, zetten: zetten, detail: t }); teken(); }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      var v = geschoten[i], achter = "#eef1f8", tekst = "";
      if (v === 1) { achter = "#cfe3ff"; tekst = "\u00b7"; }
      else if (v === 2) { achter = "#c0272d"; tekst = "\u25A0"; }
      else if (v === 4) { achter = "#1b1f2a"; tekst = "\u26A0"; }
      knop.style.cssText = "width:46px;height:46px;border-radius:7px;background:" + achter + ";font:700 1rem system-ui;color:" + (v === 2 || v === 4 ? "#fff" : "#1b1f2a") + ";";
      knop.textContent = tekst;
      (function (index) { knop.addEventListener("click", function () { vuur(index); }); })(i);
      rooster.appendChild(knop);
    }
    klad.textContent = "Geraakt " + geraakt(geschoten, vijand) + "/" + SCHEPEN + "  \u2013  mijnen " + stoten + "/3  \u2013  tegenstander " + geraakt(vijandSchoot, eigen) + "/" + SCHEPEN + ".";
  }
  window.spelOpnieuw = nieuw; nieuw();
})();