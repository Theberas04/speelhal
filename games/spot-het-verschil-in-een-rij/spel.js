// Spot het verschil in een rij: één teken wijkt af. Klik het aan.
// In een rij staan tientallen keer hetzelfde teken. Eén teken is de holle
// of omgekeerde variant en wijkt dus af. Klik dat teken aan voor punten.
// De rij wordt langer naarmate je hoger scoort, dus het wordt vanzelf
// lastiger om het afwijkende teken te vinden. Wie misklikt, is af.
// Er wordt geen gebruik gemaakt van netwerk of opslag: alles gebeurt in het
// geheugen en de vormen worden als leestekens op de knoppen getekend.
// De tekens komen uit paren zoals gevuld/open of gevuld/leeg; per ronde kiest
// het spel willekeurig een paar en een lengte voor de rij. Zo blijft elke
// ronde net even anders en moet je echt goed kijken naar elk teken.
// Het scorevak van de schil toont de tussenstand via Speelhal.bezig.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["\u25CF", "\u25CB"], ["\u25A0", "\u25A1"], ["\u25B2", "\u25B3"], ["\u25C6", "\u25C7"], ["\u2605", "\u2606"], ["\u25BC", "\u25BD"]];
  var score = 0, afgelopen = false, doel = -1;

  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:640px;";
  vlak.appendChild(rij);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  function nieuw() { score = 0; afgelopen = false; Speelhal.bezig(0); ronde(); }

  function ronde() {
    var paar = PAREN[Math.floor(Math.random() * PAREN.length)];
    var lengte = 12 + Math.min(20, Math.floor(score / 10) * 2);
    doel = Math.floor(Math.random() * lengte);
    rij.innerHTML = "";
    for (var i = 0; i < lengte; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:44px;height:44px;font-size:1.3rem;border-radius:8px;padding:0;";
      b.textContent = (i === doel) ? paar[1] : paar[0];
      (function (index) { b.addEventListener("click", function () { klik(index); }); })(i);
      rij.appendChild(b);
    }
    regel.textContent = "Eén teken wijkt af. Score " + score + ".";
  }

  function klik(i) {
    if (afgelopen) return;
    if (i !== doel) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: null, gewonnen: false, detail: score + " punten" });
      regel.textContent = "Mis! Score " + score + ".";
      return;
    }
    score += 10;
    Speelhal.bezig(score);
    ronde();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
