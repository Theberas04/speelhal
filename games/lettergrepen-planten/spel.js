// Lettergrepen: planten. Tik de lettergrepen in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["tulp"], ["roos"], ["nar", "cis"], ["le", "lie"], ["dis", "tel"], ["bo", "ter", "bloem"], ["ma", "de", "lief"], ["zon", "ne", "bloem"]];
  var nr = 0, goed = 0, begin = Date.now(), klaar = false, doel = [], gebouwd = [];
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.4rem;font-weight:700;text-align:center;";
  var bouw = document.createElement("p"); bouw.style.cssText = "font-size:1.6rem;font-weight:700;text-align:center;min-height:2rem;color:#2563eb;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.cssText = "grid-template-columns:repeat(3,1fr);gap:10px;max-width:420px;width:100%;margin:0 auto;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(bouw); vlak.appendChild(bord); vlak.appendChild(melding);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function start() {
    doel = WOORDEN[nr].slice();
    gebouwd = [];
    vraag.textContent = "Maak het woord: " + doel.join("");
    bouw.textContent = "";
    bord.innerHTML = "";
    schud(doel.slice()).forEach(function (s) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:16px;font-size:1.2rem;font-weight:700;";
      b.textContent = s;
      b.addEventListener("click", function () { kies(s); });
      bord.appendChild(b);
    });
  }
  function kies(s) {
    if (klaar) return;
    if (s === doel[gebouwd.length]) {
      gebouwd.push(s);
      bouw.textContent = gebouwd.join("-");
      melding.textContent = "";
      if (gebouwd.length === doel.length) {
        goed++; Speelhal.bezig(goed); nr++;
        if (nr >= WOORDEN.length) { einde(); return; }
        melding.textContent = "Goed!";
        setTimeout(start, 550);
      }
    } else {
      melding.textContent = "Niet goed, begin opnieuw.";
      gebouwd = []; bouw.textContent = "";
    }
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: goed, gewonnen: true, detail: goed + " woorden gelegd" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = ""; start(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
