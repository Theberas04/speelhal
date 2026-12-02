// Zinnen maken: tik de woorden in de goede volgorde tot een kloppende zin.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [["De", "hond", "rent", "door", "de", "tuin"], ["Papa", "maait", "het", "gras"], ["De", "bloem", "staat", "in", "een", "vaas"], ["Wij", "zitten", "op", "de", "bank"], ["Het", "dak", "van", "het", "huis", "is", "rood"], ["Oma", "veegt", "de", "vloer", "met", "de", "bezem"]];
  var volgorde = [], nr = 0, gekozen = [], fout = 0, klaar = false;
  var kop = document.createElement("p"); kop.className = "vraag";
  var zinEl = document.createElement("p"); zinEl.className = "vraag"; zinEl.style.cssText = "font-size:1.3rem;min-height:2rem;";
  var box = document.createElement("div"); box.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:560px;margin:0 auto;";
  vlak.appendChild(kop); vlak.appendChild(zinEl); vlak.appendChild(box);

  function schud(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function nieuw() { volgorde = schud(ZINNEN); nr = 0; fout = 0; klaar = false; Speelhal.bezig(0); ronde(); }
  function ronde() {
    if (nr >= volgorde.length) return einde();
    gekozen = [];
    kop.textContent = "Maak een goede zin (" + (nr + 1) + " van " + volgorde.length + ").";
    zinEl.textContent = "";
    box.innerHTML = "";
    schud(volgorde[nr]).forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "12px 16px"; b.textContent = w;
      b.addEventListener("click", function () {
        if (klaar) return;
        gekozen.push(w);
        zinEl.textContent = gekozen.join(" ");
        if (gekozen.length === volgorde[nr].length) {
          if (gekozen.join(" ") === volgorde[nr].join(" ")) { nr++; Speelhal.bezig(nr); setTimeout(function () { if (!klaar) ronde(); }, 400); }
          else { fout++; kop.textContent = "Die zin klopt nog niet. Probeer opnieuw."; gekozen = []; zinEl.textContent = ""; }
        }
      });
      box.appendChild(b);
    });
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, volgorde.length * 10 - fout * 3), zetten: fout, gewonnen: fout <= 1,
      detail: volgorde.length + " zinnen, " + fout + " keer opnieuw" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
