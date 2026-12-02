// Quiz: tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [["Waarmee reis je door de lucht?", ["Vliegtuig", "Trein", "Fiets"], 0], ["Wat neem je mee als aandenken?", ["Souvenir", "Paspoort", "Kaartje"], 0], ["Waar slaap je op vakantie?", ["Hotel", "School", "Kantoor"], 0], ["Wat heb je nodig om een grens over te gaan?", ["Paspoort", "Koffer", "Tent"], 0], ["Waar lig je op een handdoek in het zand?", ["Strand", "Berg", "Station"], 0], ["Welk vervoer rijdt op rails?", ["Trein", "Boot", "Vliegtuig"], 0], ["Wat is een heel droog gebied?", ["Woestijn", "Haven", "Markt"], 0], ["Waar stijgt een vliegtuig op?", ["Luchthaven", "Museum", "Restaurant"], 0], ["Wat doe je met bagage?", ["Inpakken", "Opeten", "Verven"], 0], ["Waar eet je uit de kaart?", ["Restaurant", "Tent", "Taxi"], 0]];
  var score, idx, gekozen, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var kop = document.createElement("p");
  kop.style.cssText = "font:600 1.15rem system-ui;text-align:center;min-height:3rem";
  var opties = document.createElement("div"); opties.className = "grid"; opties.style.gap = "8px";
  var klad = document.createElement("p"); klad.className = "klad";
  scherm.appendChild(kop); scherm.appendChild(opties); scherm.appendChild(klad);

  function nieuw() {
    score = 0; idx = 0; gekozen = false; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function kies(i) {
    if (klaar || gekozen) return;
    gekozen = true;
    if (i === VRAGEN[idx][2]) score += 10;
    Speelhal.bezig(score);
    var knoppen = opties.querySelectorAll("button");
    Array.prototype.forEach.call(knoppen, function (b, k) {
      b.disabled = true;
      if (k === VRAGEN[idx][2]) b.style.background = "#d1fae5";
      else if (k === i) b.style.background = "#fde2e2";
    });
    setTimeout(function () {
      idx++;
      gekozen = false;
      if (idx >= VRAGEN.length) return einde();
      teken();
    }, 700);
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: VRAGEN.length,
      gewonnen: score >= VRAGEN.length * 5, detail: score + " punten van " + VRAGEN.length * 10 });
  }

  function teken() {
    kop.textContent = VRAGEN[idx][0];
    opties.innerHTML = "";
    opties.style.gridTemplateColumns = "1fr";
    VRAGEN[idx][1].forEach(function (o, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "text-align:left;font-size:1rem";
      b.textContent = o;
      b.addEventListener("click", function () { kies(i); });
      opties.appendChild(b);
    });
    klad.textContent = "Vraag " + (idx + 1) + " van " + VRAGEN.length + " — score " + score;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();