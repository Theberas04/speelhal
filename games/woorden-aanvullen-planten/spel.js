// Woorden aanvullen: planten. Welke letter ontbreekt?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["t_lp", "u"], ["r__s", "o"], ["nar_is", "c"], ["le_ie", "l"], ["dis_el", "t"], ["k_imop", "l"], ["zaa_", "d"], ["ste_l", "e"]];
  var ALFABET = "abcdefghijklmnopqrstuvwxyz";
  var nr = 0, goed = 0, klaar = false, bezig = false, begin = Date.now();
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.8rem;font-weight:700;text-align:center;letter-spacing:.3rem;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.cssText = "grid-template-columns:repeat(4,1fr);gap:10px;max-width:440px;width:100%;margin:0 auto;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(bord); vlak.appendChild(melding);

  function tussen(l, h) { return l + Math.floor(Math.random() * (h - l + 1)); }
  function volgende() {
    var w = WOORDEN[nr % WOORDEN.length];
    vraag.textContent = w[0];
    var opties = [w[1]], poging = 0;
    while (opties.length < 4 && poging < 60) { poging++; var l = ALFABET[tussen(0, 25)]; if (opties.indexOf(l) < 0) opties.push(l); }
    opties.sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (l) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:16px;font-size:1.3rem;font-weight:700;";
      b.textContent = l;
      b.addEventListener("click", function () { antwoord(l, w[1]); });
      bord.appendChild(b);
    });
  }
  function antwoord(g, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (g === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het is \u201c" + juist + "\u201d."; }
    nr++; Speelhal.bezig(goed);
    setTimeout(function () { bezig = false; if (nr >= WOORDEN.length) { einde(); return; } volgende(); }, 600);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= 5, detail: goed + " van " + WOORDEN.length + " goed" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = ""; volgende(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
