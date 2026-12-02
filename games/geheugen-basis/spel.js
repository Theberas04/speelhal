// Geheugen: acht paren, zo min mogelijk zetten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TEKENS = ["\U0001F34E", "\U0001F355", "\U0001F3B8", "\U0001F680", "\U0001F338", "\U0001F431", "\U0001F3B2", "\U0001F352"];
  var kaarten, open, zetten, klaar, wacht, paar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 78px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Acht paren: vind ze allemaal.";
  vlak.appendChild(klad);

  function nieuw() {
    kaarten = TEKENS.concat(TEKENS).sort(function () { return Math.random() - 0.5; });
    open = new Array(16).fill(false);
    zetten = 0; klaar = false; wacht = false; paar = 0;
    Speelhal.bezig(0);
    teken();
  }

  function draai(i) {
    if (klaar || wacht || open[i]) return;
    open[i] = true;
    teken();
    var omgedraaid = [];
    open.forEach(function (o, j) { if (o && !vast[j]) omgedraaid.push(j); });
    if (omgedraaid.length < 2) return;
    zetten++;
    Speelhal.bezig(zetten);
    var [a, b] = omgedraaid;
    if (kaarten[a] === kaarten[b]) {
      vast[a] = vast[b] = true;
      paar++;
      omgedraaid.length = 0;
      if (paar === 8) {
        klaar = true;
        Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
      }
      return;
    }
    wacht = true;
    setTimeout(function () {
      open[a] = open[b] = false;
      wacht = false;
      teken();
    }, 700);
  }

  var vast = new Array(16).fill(false);

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 16; i++) {
      var kaart = document.createElement("button");
      kaart.type = "button";
      kaart.className = "knopje";
      kaart.style.cssText = "width:78px;height:78px;font-size:1.9rem;border-radius:12px;" +
        "background:" + (open[i] ? "#fff" : "#e8efff") + ";";
      kaart.textContent = open[i] ? kaarten[i] : "";
      (function (index) { kaart.addEventListener("click", function () { draai(index); }); })(i);
      rooster.appendChild(kaart);
    }
  }

  window.spelOpnieuw = function () { vast = new Array(16).fill(false); nieuw(); };
  nieuw();
})();
