// Zeeslag met radar: vind de vijandelijke vloot; de radar licht één plek op.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, SCHEPEN = 5;
  var vijand, eigen, geschoten, vijandSchoot, radarOver, beurt, klaar, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 46px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var bediening = document.createElement("p"); bediening.className = "klad"; vlak.appendChild(bediening);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function kiesPlekken(n) {
    var uit = [], i;
    while (uit.length < n) { var p = Math.floor(Math.random() * N * N); if (uit.indexOf(p) < 0) uit.push(p); }
    return uit;
  }
  function nieuw() {
    vijand = kiesPlekken(SCHEPEN); eigen = kiesPlekken(SCHEPEN);
    geschoten = new Array(N * N).fill(0); vijandSchoot = new Array(N * N).fill(0);
    radarOver = 3; beurt = 1; klaar = false; zetten = 0;
    klad.textContent = "Schiet op de vijandelijke vloot. De radar licht drie keer een plek op.";
    Speelhal.bezig(0); teken();
  }
  function geraakt(schoten, lijst) { var n = 0, i; for (i = 0; i < lijst.length; i++) if (schoten[lijst[i]] === 2) n++; return n; }
  function vuur(i) {
    if (klaar || beurt !== 1 || geschoten[i]) return;
    geschoten[i] = vijand.indexOf(i) >= 0 ? 2 : 1;
    zetten++; Speelhal.bezig(geraakt(geschoten, vijand) * 20);
    if (geraakt(geschoten, vijand) === SCHEPEN) { klaar = true; teken(); return einde(true, "Vloot vernietigd in " + zetten + " schoten!"); }
    beurt = 2; teken(); setTimeout(tegen, 350);
  }
  function radar() {
    if (klaar || beurt !== 1 || radarOver <= 0) return;
    var open = vijand.filter(function (p) { return geschoten[p] !== 2; });
    if (!open.length) return;
    var p = open[Math.floor(Math.random() * open.length)];
    geschoten[p] = 3; radarOver--; teken();
    klad.textContent = "Radar: daar ligt een schip!";
  }
  function tegen() {
    if (klaar || beurt !== 2) return;
    var beste = [], i;
    for (i = 0; i < N * N; i++) if (!vijandSchoot[i]) beste.push(i);
    if (!beste.length) return;
    var kies = beste[Math.floor(Math.random() * beste.length)];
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
      else if (v === 3) { achter = "#ffe7a3"; tekst = "\u25CE"; }
      knop.style.cssText = "width:46px;height:46px;border-radius:7px;background:" + achter + ";font:700 1rem system-ui;color:" + (v === 2 ? "#fff" : "#1b1f2a") + ";";
      knop.textContent = tekst;
      (function (index) { knop.addEventListener("click", function () { vuur(index); }); })(i);
      rooster.appendChild(knop);
    }
    bediening.innerHTML = "";
    var rk = document.createElement("button");
    rk.type = "button"; rk.className = "knopje klein"; rk.textContent = "Radar (" + radarOver + ")";
    rk.disabled = klaar || beurt !== 1 || radarOver <= 0;
    rk.addEventListener("click", radar);
    bediening.appendChild(rk);
    klad.textContent = "Geraakt " + geraakt(geschoten, vijand) + "/" + SCHEPEN + "  \u2013  tegenstander " + geraakt(vijandSchoot, eigen) + "/" + SCHEPEN + ".";
  }
  window.spelOpnieuw = nieuw; nieuw();
})();