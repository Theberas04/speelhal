// Patronen afmaken: wat komt er in de reeks?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8, vraag = 0, score = 0, afgelopen = false;

  var opgave = document.createElement("div");
  opgave.style.cssText = "font-size:1.7rem;font-weight:700;text-align:center;min-height:2.4rem;";
  vlak.appendChild(opgave);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var opties = document.createElement("div");
  opties.className = "grid";
  opties.style.gridTemplateColumns = "repeat(4, 84px)";
  opties.style.gap = "8px";
  vlak.appendChild(opties);

  function maakVraag() {
    var soort = Math.floor(Math.random() * 3);
    var start = 1 + Math.floor(Math.random() * 6);
    var stap = 1 + Math.floor(Math.random() * 5);
    var rij = [start];
    var i;
    if (soort === 0) { for (i = 1; i < 4; i++) rij.push(rij[i - 1] + stap); }
    else if (soort === 1) { for (i = 1; i < 4; i++) rij.push(rij[i - 1] * 2); }
    else { for (i = 1; i < 4; i++) rij.push(rij[i - 1] * 3); }
    var antwoord;
    if (soort === 0) antwoord = rij[3] + stap;
    else if (soort === 1) antwoord = rij[3] * 2;
    else antwoord = rij[3] * 3;
    var optiesLijst = [antwoord];
    while (optiesLijst.length < 4) {
      var k1 = antwoord + (Math.floor(Math.random() * 9) - 4);
      if (k1 !== antwoord && optiesLijst.indexOf(k1) < 0 && k1 > 0) optiesLijst.push(k1);
    }
    return { reeks: rij, antwoord: antwoord, opties: optiesLijst };
  }

  function nieuw() {
    vraag = 0; score = 0; afgelopen = false;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    if (vraag >= AANTAL) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: null, gewonnen: true,
        detail: score + " van " + AANTAL + " goed" });
      opgave.textContent = "Klaar: " + score + " van " + AANTAL + ".";
      opties.innerHTML = "";
      return;
    }
    var v = maakVraag();
    opgave.textContent = v.reeks.join(", ") + ", ?";
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": wat komt er in de reeks?";
    var gemengd = v.opties.slice();
    for (var i = gemengd.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = gemengd[i]; gemengd[i] = gemengd[j]; gemengd[j] = t;
    }
    opties.innerHTML = "";
    gemengd.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.textContent = String(o);
      b.style.cssText = "width:84px;height:64px;font-size:1.4rem;border-radius:12px;";
      b.addEventListener("click", function () { kies(o, v.antwoord); });
      opties.appendChild(b);
    });
  }

  function kies(k, goed) {
    if (afgelopen) return;
    if (k === goed) { score += 10; Speelhal.bezig(score); }
    vraag += 1;
    volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
