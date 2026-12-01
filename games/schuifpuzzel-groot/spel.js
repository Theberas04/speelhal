
// Schuifpuzzel groot: vijf bij vijf tegels op hun plaats schuiven.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, TOT = N * N;
  var bord, zetten, klaarVlag;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 62px)";
  rooster.style.gap = "4px";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(rooster);

  function opgelost() {
    for (var i = 0; i < TOT - 1; i++) if (bord[i] !== i + 1) return false;
    return bord[TOT - 1] === 0;
  }

  function buur(leeg, i) {
    var lx = leeg % N, ly = Math.floor(leeg / N), ix = i % N, iy = Math.floor(i / N);
    return Math.abs(lx - ix) + Math.abs(ly - iy) === 1;
  }

  function schud() {
    bord = [];
    for (var i = 0; i < TOT - 1; i++) bord.push(i + 1);
    bord.push(0);
    var leeg = TOT - 1;
    for (var m = 0; m < 300; m++) {
      var opties = [];
      for (var j = 0; j < TOT; j++) if (buur(leeg, j)) opties.push(j);
      var kies = opties[Math.floor(Math.random() * opties.length)];
      bord[leeg] = bord[kies]; bord[kies] = 0; leeg = kies;
    }
  }

  function nieuw() {
    schud(); zetten = 0; klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaarVlag) return;
    var leeg = bord.indexOf(0);
    if (!buur(leeg, i)) return;
    bord[leeg] = bord[i]; bord[i] = 0;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (opgelost()) {
      klaarVlag = true;
      Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: "opgelost in " + zetten + " zetten" });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < TOT; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:62px;height:62px;font-size:1.3rem;border-radius:8px;";
      b.textContent = bord[i] ? String(bord[i]) : "";
      if (!bord[i]) b.style.background = "#d7deee";
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      rooster.appendChild(b);
    }
    klad.textContent = "Schuif de tegels op volgorde (1 t/m 24). Zetten: " + zetten;
  }

  document.addEventListener("keydown", function (e) {
    if (klaarVlag) return;
    var leeg = bord.indexOf(0);
    var lx = leeg % N, ly = Math.floor(leeg / N);
    var k = e.key.toLowerCase(), doel = -1;
    if (k === "arrowup" || k === "w") doel = (ly + 1) * N + lx;
    else if (k === "arrowdown" || k === "s") doel = (ly - 1) * N + lx;
    else if (k === "arrowleft" || k === "a") doel = ly * N + lx + 1;
    else if (k === "arrowright" || k === "d") doel = ly * N + lx - 1;
    if (doel >= 0 && doel < TOT) klik(doel);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
