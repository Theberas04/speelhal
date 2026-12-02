// Quiz: tien meerkeuzevragen over het thema.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [["Rond welke ster draait de aarde?", ["zon", "maan", "mars"], 0], ["Wat is de aarde?", ["een planeet", "een ster", "een maan"], 0], ["Waar gaat een raket naartoe?", ["de ruimte", "de zee", "het bos"], 0], ["Hoe noem je iemand in de ruimte?", ["astronaut", "piloot", "duiker"], 0], ["Wat zie je 's nachts aan de hemel?", ["sterren", "boten", "bomen"], 0], ["Waardoor kijk je naar de sterren?", ["telescoop", "microscoop", "loep"], 0], ["Welke planeet is rood?", ["mars", "venus", "jupiter"], 0], ["Wat is ons sterrenstelsel?", ["melkweg", "heelal", "zonnestelsel"], 0], ["Wat zweeft rond de aarde?", ["satelliet", "molen", "vlieger"], 0], ["Wat is een ijsbal met een staart?", ["komeet", "planeet", "ster"], 0]];
  var kop = document.createElement("p"); kop.style.cssText = "font-weight:600;text-align:center;max-width:520px;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.gap = ".5rem"; bord.style.justifyItems = "center";
  vlak.appendChild(kop); vlak.appendChild(bord);
  var lijst, index, score, begin, klaar;
  function nieuw() { lijst = VRAGEN.slice(); index = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); toon(); }
  function toon() {
    if (index >= lijst.length) return eindig();
    bord.innerHTML = "";
    var q = lijst[index];
    kop.textContent = "Vraag " + (index + 1) + " van " + lijst.length + "  -  " + q[0];
    q[1].forEach(function (optie, oi) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.minWidth = "180px"; b.textContent = optie;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (oi === q[2]) { b.style.background = "#d8f5e3"; score += 10; Speelhal.bezig(score); index++; setTimeout(toon, 300); }
        else { b.style.background = "#f8d7da"; b.disabled = true; }
      });
      bord.appendChild(b);
    });
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "quiz klaar" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
