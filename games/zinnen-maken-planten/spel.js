// Zinnen maken: planten. Tik de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [["De", "tulp", "groeit", "in", "de", "tuin"], ["Wij", "planten", "een", "boom", "in", "het", "park"], ["Het", "zaadje", "komt", "onder", "de", "grond"], ["De", "bijen", "houden", "van", "bloemen"], ["Mijn", "oma", "geeft", "de", "planten", "water"], ["In", "de", "lente", "komen", "de", "knoppen", "uit"]];
  var nr = 0, goed = 0, klaar = false, begin = Date.now(), doel = [], gebouwd = [];
  var bouw = document.createElement("p"); bouw.style.cssText = "font-size:1.2rem;font-weight:700;text-align:center;min-height:3rem;";
  var bord = document.createElement("div"); bord.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:520px;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(bouw); vlak.appendChild(bord); vlak.appendChild(melding);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function start() {
    doel = ZINNEN[nr].slice(); gebouwd = []; bouw.textContent = ""; bord.innerHTML = "";
    schud(doel.slice()).forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:12px 16px;font-size:1rem;";
      b.textContent = w;
      b.addEventListener("click", function () { kies(w, b); });
      bord.appendChild(b);
    });
  }
  function kies(w, b) {
    if (klaar) return;
    if (w === doel[gebouwd.length]) {
      gebouwd.push(w); bouw.textContent = gebouwd.join(" "); b.style.display = "none";
      melding.textContent = "";
      if (gebouwd.length === doel.length) {
        goed++; Speelhal.bezig(goed); nr++;
        if (nr >= ZINNEN.length) { einde(); return; }
        melding.textContent = "Goed!";
        setTimeout(start, 600);
      }
    } else { melding.textContent = "Niet goed, begin opnieuw."; gebouwd = []; bouw.textContent = ""; start(); }
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: goed, gewonnen: goed >= 4, detail: goed + " zinnen gemaakt" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = ""; start(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
