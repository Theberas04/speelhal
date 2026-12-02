// Backgammon met verdubbelaar: breng je schijven thuis en zet zo nodig de inzet op het spel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var P = 24;
  var bord, dobbel, gekozen, doelen, klaar, beurt, begin, zetten, inzet = 1, verdubbeld = false;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(12, 46px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var verdubbelKnop = document.createElement("button");
  verdubbelKnop.type = "button"; verdubbelKnop.className = "knopje klein"; verdubbelKnop.textContent = "Verdubbel de inzet";
  verdubbelKnop.addEventListener("click", verdubbel);
  bediening.appendChild(verdubbelKnop);
  function verdubbel() {
    if (klaar || beurt !== 1 || verdubbeld) return;
    verdubbeld = true; inzet *= 2;
    klad.textContent = "Je verdubbelt! De inzet is nu " + inzet + "; de computer neemt aan.";
    teken();
  }

  function eigen(p, w) { return w ? bord[p] > 0 : bord[p] < 0; }
  function magLand(d, w) { return w ? bord[d] >= 0 : bord[d] <= 0; }
  function doelVan(p, die, w) { return w ? Math.max(0, p - die) : Math.min(23, p + die); }
  function heeftZet(w) {
    for (var p = 0; p < P; p++) if (eigen(p, w)) for (var k = 0; k < dobbel.length; k++) {
      var d = doelVan(p, dobbel[k], w);
      if (d !== p && magLand(d, w)) return true;
    }
    return false;
  }
  function nieuwDobbel() { dobbel = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; }

  function nieuw() {
    bord = new Array(P).fill(0);
    bord[23] = 6; bord[0] = -6; inzet = 1; verdubbeld = false;
    gekozen = -1; doelen = {}; klaar = false; beurt = 1; begin = Date.now(); zetten = 0;
    nieuwDobbel();
    klad.textContent = "Jij bent wit; schuif naar punt 0. Zwart moet naar punt 23.";
    Speelhal.bezig(0);
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? inzet * 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst + " (inzet " + inzet + ")" });
  }

  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (gekozen >= 0 && doelen[i] !== undefined) {
      bord[gekozen]--; bord[i]++;
      dobbel.splice(dobbel.indexOf(doelen[i]), 1);
      zetten++; gekozen = -1; doelen = {};
      Speelhal.bezig(zetten); teken();
      if (bord[0] === 6) return einde(true, "Alle schijven thuis in " + zetten + " zetten!");
      if (!dobbel.length || !heeftZet(true)) { beurt = 2; setTimeout(zwart, 320); }
      return;
    }
    if (eigen(i, 1)) {
      gekozen = i; doelen = {};
      dobbel.forEach(function (d) { var dest = doelVan(i, d, true); if (dest !== i && magLand(dest, true) && doelen[dest] === undefined) doelen[dest] = d; });
    } else { gekozen = -1; doelen = {}; }
    teken();
  }

  function zwart() {
    if (klaar || beurt !== 2) return;
    var worp = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
    var tel = 0;
    while (worp.length && tel++ < 8) {
      var beste = null, p, k;
      for (p = 0; p < P; p++) if (bord[p] < 0) for (k = 0; k < worp.length; k++) {
        var dest = Math.min(23, p + worp[k]);
        if (dest !== p && bord[dest] <= 0 && (!beste || p < beste.p)) beste = { p: p, dest: dest, d: worp[k] };
      }
      if (!beste) break;
      bord[beste.p]--; bord[beste.dest]++; worp.splice(worp.indexOf(beste.d), 1); zetten++;
    }
    teken();
    if (bord[23] === -6) return einde(false, "Zwart bracht alle schijven thuis.");
    beurt = 1; nieuwDobbel(); teken();
    if (!heeftZet(true)) { beurt = 2; setTimeout(zwart, 320); }
  }

  function teken() {
    rooster.innerHTML = "";
    for (var p = 0; p < P; p++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      var achter = "#eef1f8";
      if (bord[p] > 0) achter = bord[p] >= 2 ? "#2563eb" : "#9db8f4";
      if (bord[p] < 0) achter = bord[p] <= -2 ? "#1b1f2a" : "#9aa0b0";
      if (gekozen === p) achter = "#b8c9f7";
      if (doelen[p] !== undefined) achter = "#ffe7a3";
      knop.style.cssText = "width:46px;height:46px;border-radius:8px;background:" + achter + ";color:#fff;font-weight:700;font-size:.82rem;";
      knop.textContent = bord[p] ? Math.abs(bord[p]) + (p === 0 || p === 23 ? " \u2302" : "") : "";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(p);
      rooster.appendChild(knop);
    }
    klad.textContent = (beurt === 1 ? "Jouw worp: " : "Zwart aan zet, jouw vorige worp: ") + (dobbel || []).join(" + ") + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
