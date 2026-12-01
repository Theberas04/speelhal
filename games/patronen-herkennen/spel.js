// Patronen herkennen: in het rooster wijkt een teken af. Klik het aan.
// Het bord is een rooster van gelijke tekens; precies één teken is de
// holle (omlijnde) variant. Elk goed antwoord levert punten op, en zolang je
// goed blijft klikken gaat het spel door met een nieuw rooster. Eén misklik
// betekent het einde van het potje.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GELIJK = ["\u25B2","\u25CF","\u25A0","\u25C6","\u2605"];
  var ANDERS = { "\u25B2": "\u25B3", "\u25CF": "\u25CB", "\u25A0": "\u25A1", "\u25C6": "\u25C7", "\u2605": "\u2606" };
  var ZIJDE = 5, score = 0, afgelopen = false, doel = -1;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + ZIJDE + ", 62px)";
  rooster.style.gap = "6px";
  vlak.appendChild(rooster);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  function nieuw() {
    score = 0; afgelopen = false;
    Speelhal.bezig(0);
    ronde();
  }

  function ronde() {
    var basis = GELIJK[Math.floor(Math.random() * GELIJK.length)];
    var afw = ANDERS[basis];
    doel = Math.floor(Math.random() * (ZIJDE * ZIJDE));
    rooster.innerHTML = "";
    for (var i = 0; i < ZIJDE * ZIJDE; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:62px;height:62px;font-size:1.8rem;border-radius:10px;";
      b.textContent = (i === doel) ? afw : basis;
      (function (index) { b.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(b);
    }
    regel.textContent = "Welk teken wijkt af? Score " + score + ".";
  }

  function klik(i) {
    if (afgelopen) return;
    if (i !== doel) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: null, gewonnen: false,
        detail: score + " patronen gevonden" });
      regel.textContent = "Mis! Je vond " + score + " patronen.";
      return;
    }
    score += 10;
    Speelhal.bezig(score);
    ronde();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
