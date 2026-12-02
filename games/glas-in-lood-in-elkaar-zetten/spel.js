// Glas-in-lood in elkaar zetten: schuif de stukjes op hun plek.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, vakken, leeg, zetten, klaar;
  var bordvak = document.createElement("div");
  bordvak.style.cssText = "display:grid;grid-template-columns:repeat(3,88px);grid-template-rows:repeat(3,88px);gap:6px;justify-content:center";
  vlak.appendChild(bordvak);
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var KLEUR = ["#2563eb", "#0f9d58", "#dc2626", "#d97706", "#7c3aed", "#0e7490", "#db2777", "#65a30d", "#111827"];

  function opgelost() { for (var i = 0; i < N * N - 1; i++) if (vakken[i] !== i) return false; return true; }
  function teken() {
    kop.textContent = "Zetten: " + zetten + " -- schuif de stukjes in de goede volgorde (1 t/m 8, leeg rechtsonder).";
    bordvak.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      var w = vakken[i];
      if (w === null) { b.style.cssText = "background:#eef1f9;border-radius:12px"; }
      else {
        b.style.cssText = "background:" + KLEUR[w] + ";color:#fff;border-radius:12px;font:700 1.5rem system-ui";
        b.textContent = String(w + 1);
      }
      (function (index) { b.addEventListener("click", function () { schuif(index); }); })(i);
      bordvak.appendChild(b);
    }
  }
  function buur(i, j) {
    var ri = Math.floor(i / N), ci = i % N, rj = Math.floor(j / N), cj = j % N;
    return Math.abs(ri - rj) + Math.abs(ci - cj) === 1;
  }
  function schuif(i) {
    if (klaar || !buur(i, leeg)) return;
    vakken[leeg] = vakken[i]; vakken[i] = null; leeg = i; zetten++;
    Speelhal.bezig(Math.max(0, 200 - zetten * 3));
    teken();
    if (opgelost()) einde();
  }
  function einde() {
    klaar = true;
    var score = Math.max(0, 200 - zetten * 3);
    kop.textContent = "Klaar! Alle stukjes op hun plek in " + zetten + " zetten.";
    Speelhal.klaar({ score: score, zetten: zetten, gewonnen: true, detail: "opgelost in " + zetten + " zetten" });
  }
  function nieuw() {
    vakken = []; for (var i = 0; i < N * N - 1; i++) vakken.push(i); vakken.push(null);
    leeg = N * N - 1; zetten = 0; klaar = false;
    // schud door geldige zetten (blijft oplosbaar)
    for (var s = 0; s < 60; s++) {
      var opties = [];
      for (var k = 0; k < N * N; k++) if (buur(k, leeg)) opties.push(k);
      var m = opties[Math.floor(Math.random() * opties.length)];
      vakken[leeg] = vakken[m]; vakken[m] = null; leeg = m;
    }
    if (opgelost()) { return nieuw(); }
    zetten = 0;
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
