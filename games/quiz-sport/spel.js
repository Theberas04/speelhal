// Quiz: tien meerkeuzevragen over sport.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [["Hoeveel spelers staan er van één ploeg op het veld bij voetbal?", "11", "9", "13"], ["Wat slaat een tennisser over het net?", "een bal", "een puck", "een shuttle"], ["Hoeveel ringen heeft de olympische vlag?", "5", "4", "6"], ["Welke sport doe je op ijs met een stick?", "ijshockey", "handbal", "volleybal"], ["Hoe heet de man of vrouw die de wedstrijd leidt?", "de scheidsrechter", "de keeper", "de coach"], ["Met welk materiaal roei je?", "riemen", "sticks", "rackets"], ["Hoeveel punten is een basket vanaf de vrije worplijn?", "1", "2", "3"], ["Wat draagt een bokser aan de handen?", "handschoenen", "schoenen", "een helm"], ["Waar zwem je in tijdens een wedstrijd?", "een bad", "een baan", "een veld"], ["Hoe heet een doelpunt maken in het Nederlands ook wel?", "scoren", "putten", "werpen"]];
  var volgorde, score, goed, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:620px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    volgorde = 0; score = 0; goed = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
  }
  function kies(juist) {
    if (klaar) return;
    if (juist) { goed++; score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else klad.textContent = "Helaas, dat is niet juist.";
    volgorde++;
    if (volgorde >= VRAGEN.length) { einde(); return; }
    teken();
  }
  function einde() {
    klaar = true;
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " van " + VRAGEN.length + " goed (" + score + " punten).";
    Speelhal.klaar({ score: score, gewonnen: goed >= VRAGEN.length / 2, detail: goed + " van " + VRAGEN.length + " goed" });
  }
  function teken() {
    scherm.innerHTML = "";
    var v = VRAGEN[volgorde];
    var kop = document.createElement("div");
    kop.style.cssText = "font:700 1.25rem system-ui;text-align:center";
    kop.textContent = v[0];
    scherm.appendChild(kop);
    var opts = [[v[1], true], [v[2], false], [v[3], false]];
    for (var i = opts.length - 1; i > 0; i--) {
      var r = Math.floor(Math.random() * (i + 1));
      var t = opts[i]; opts[i] = opts[r]; opts[r] = t;
    }
    opts.forEach(function (o) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.cssText = "font-size:1.05rem;min-width:220px";
      k.textContent = o[0];
      k.addEventListener("click", function () { kies(o[1]); });
      scherm.appendChild(k);
    });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();