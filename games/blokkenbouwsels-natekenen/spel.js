// Blokkenbouwsels natekenen: vul het vooraanzicht. Tik een kolom om hem hoger te maken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var HOOGTES = [[1, 3, 2], [2, 1, 1], [3, 2, 1]];   // rijen = diepte, kolommen = breedte
  var B = HOOGTES[0].length, D = HOOGTES.length, HMAX = 3;
  var pv = [], klaar = false, begin = Date.now();
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.05rem;text-align:center;";
  var bouw = document.createElement("div"); bouw.className = "grid"; bouw.style.cssText = "grid-template-columns:repeat(" + B + ",52px);gap:4px;justify-content:center;";
  var titel = document.createElement("p"); titel.className = "klad"; titel.textContent = "Het bouwsel van boven (getallen = hoogte):";
  var voor = document.createElement("div"); voor.style.cssText = "display:flex;gap:10px;justify-content:center;align-items:flex-end;height:170px;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(titel); vlak.appendChild(bouw); vlak.appendChild(voor); vlak.appendChild(melding);

  function doel(x) { var m = 0; for (var y = 0; y < D; y++) if (HOOGTES[y][x] > m) m = HOOGTES[y][x]; return m; }
  function tekenBouw() {
    bouw.innerHTML = "";
    for (var y = 0; y < D; y++) for (var x = 0; x < B; x++) {
      var t = document.createElement("div");
      t.style.cssText = "width:52px;height:52px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;background:#e8f0fe;border:1px solid #cfd6e6;";
      t.textContent = HOOGTES[y][x];
      bouw.appendChild(t);
    }
  }
  function tekenVoor() {
    voor.innerHTML = "";
    for (var x = 0; x < B; x++) {
      var kol = document.createElement("div");
      kol.style.cssText = "width:52px;display:flex;flex-direction:column-reverse;gap:3px;cursor:pointer;";
      for (var h = 0; h < pv[x]; h++) {
        var blok = document.createElement("div");
        blok.style.cssText = "height:44px;border-radius:6px;background:#2563eb;";
        kol.appendChild(blok);
      }
      (function (xx) { kol.addEventListener("click", function () { tik(xx); }); })(x);
      voor.appendChild(kol);
    }
  }
  function tik(x) {
    if (klaar) return;
    pv[x] = (pv[x] + 1) % (HMAX + 1);
    tekenVoor(); Speelhal.bezig(0);
    var goed = true;
    for (var i = 0; i < B; i++) if (pv[i] !== doel(i)) goed = false;
    if (goed) {
      klaar = true; melding.textContent = "Goed, precies het vooraanzicht!";
      Speelhal.klaar({ score: B, tijdMs: Date.now() - begin, zetten: B, gewonnen: true, detail: "vooraanzicht nagetekend" });
    } else { melding.textContent = "Nog niet, kijk naar de hoogste blokken per kolom."; }
  }
  function nieuw() {
    pv = []; for (var x = 0; x < B; x++) pv.push(0);
    klaar = false; begin = Date.now();
    vraag.textContent = "Teken het bouwsel na van voren.";
    Speelhal.bezig(0); melding.textContent = "";
    tekenBouw(); tekenVoor();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
