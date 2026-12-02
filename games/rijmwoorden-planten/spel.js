// Rijmwoorden: planten. Welk woord rijmt op het woord dat je ziet?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAAR = [["roos", "doos"], ["stam", "kwam"], ["blad", "rad"], ["tak", "dak"], ["zaad", "draad"], ["steel", "deel"], ["knop", "kop"], ["boom", "room"], ["tuin", "ruin"], ["varen", "baren"]];
  var nr = 0, goed = 0, klaar = false, bezig = false, begin = Date.now();
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.6rem;font-weight:700;text-align:center;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.cssText = "grid-template-columns:repeat(2,1fr);gap:12px;max-width:440px;width:100%;margin:0 auto;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(bord); vlak.appendChild(melding);

  function tussen(l, h) { return l + Math.floor(Math.random() * (h - l + 1)); }

  function volgende() {
    var i = tussen(0, PAAR.length - 1);
    var juist = PAAR[i][1];
    vraag.textContent = "Wat rijmt op \u201c" + PAAR[i][0] + "\u201d?";
    var opties = [juist];
    var poging = 0;
    while (opties.length < 4 && poging < 60) {
      poging++;
      var w = PAAR[tussen(0, PAAR.length - 1)][1];
      if (opties.indexOf(w) < 0) opties.push(w);
    }
    opties.sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:16px;font-size:1.2rem;font-weight:700;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, juist); });
      bord.appendChild(b);
    });
  }
  function antwoord(g, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (g === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het was " + juist + "."; }
    nr++; Speelhal.bezig(goed);
    setTimeout(function () { bezig = false; if (nr >= 8) { einde(); return; } volgende(); }, 600);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= 5, detail: goed + " van 8 goed" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = ""; volgende(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
