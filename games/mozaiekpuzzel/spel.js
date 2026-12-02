// Mozaïekpuzzel: leg de tegels precies zoals op het voorbeeld.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, M = 54;
  var doel, bord, klaar, zetten, begin;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(scherm);
  var kop = document.createElement("p");
  kop.className = "klad";
  kop.textContent = "Maak het onderste rooster gelijk aan het voorbeeld.";
  var voorbeeld = document.createElement("div");
  voorbeeld.className = "grid";
  voorbeeld.style.cssText = "grid-template-columns:repeat(" + N + ", 26px);gap:3px;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(" + N + ", " + M + "px);gap:4px;";
  scherm.appendChild(kop); scherm.appendChild(voorbeeld); scherm.appendChild(rooster);

  function nieuw() {
    doel = [];
    for (var i = 0; i < N * N; i++) doel.push(Math.random() < 0.45 ? 1 : 0);
    if (doel.every(function (d) { return !d; })) doel[0] = 1;
    bord = new Array(N * N).fill(0);
    klaar = false; zetten = 0; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar) return;
    bord[i] = bord[i] ? 0 : 1;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (bord.every(function (v, k) { return v === doel[k]; })) {
      klaar = true;
      Speelhal.klaar({ score: Math.max(1, 200 - zetten), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "mozaïek nagemaakt in " + zetten + " tikken" });
    }
  }

  function teken() {
    voorbeeld.innerHTML = "";
    for (var v = 0; v < N * N; v++) {
      var c = document.createElement("div");
      c.style.cssText = "width:26px;height:26px;border-radius:5px;background:" + (doel[v] ? "#7c3aed" : "#eef1f8") + ";";
      voorbeeld.appendChild(c);
    }
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:" + M + "px;height:" + M + "px;border-radius:10px;border:1px solid #e6e8f0;background:" + (bord[i] ? "#7c3aed" : "#f7f8fc") + ";";
      (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(b);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
