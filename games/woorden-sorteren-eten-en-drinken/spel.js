// Woorden sorteren: tik een woord en dan de groep waar het bij hoort.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = [["Fruit", ["appel", "banaan", "peer", "sinaasappel"]], ["Groente", ["wortel", "tomaat", "broccoli", "komkommer"]], ["Drinken", ["melk", "sap", "thee", "koffie"]]];
  var woorden, score, totaal, klaar, begin, gekozen;
  var voorraad = document.createElement("div");
  voorraad.className = "grid";
  voorraad.style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
  voorraad.style.gap = "7px";
  voorraad.style.maxWidth = "420px";
  var zones = document.createElement("div");
  zones.className = "grid";
  zones.style.gridTemplateColumns = "repeat(" + GROEPEN.length + ", minmax(0, 1fr))";
  zones.style.gap = "8px";
  zones.style.maxWidth = "440px";
  zones.style.marginTop = "12px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(voorraad);
  vlak.appendChild(zones);
  vlak.appendChild(klad);

  function nieuw() {
    woorden = [];
    GROEPEN.forEach(function (g, gi) {
      g[1].forEach(function (w) { woorden.push({ w: w, g: gi, weg: false }); });
    });
    for (var i = woorden.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = woorden[i]; woorden[i] = woorden[j]; woorden[j] = t;
    }
    score = 0; totaal = woorden.length; klaar = false; begin = Date.now(); gekozen = null;
    klad.textContent = "Tik een woord en dan de juiste groep.";
    Speelhal.bezig(0);
    teken();
  }

  function kiesWoord(i) {
    if (klaar || woorden[i].weg) return;
    gekozen = i;
    teken();
  }

  function kiesGroep(gi) {
    if (klaar || gekozen === null) return;
    if (woorden[gekozen].g === gi) {
      woorden[gekozen].weg = true; score++;
      klad.textContent = score + " van " + totaal + " woorden goed gesorteerd.";
      Speelhal.bezig(score * 10);
      gekozen = null;
      teken();
      if (score === totaal) eindig();
    } else {
      klad.textContent = "Dat woord hoort ergens anders.";
      gekozen = null;
      teken();
    }
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: totaal * 10, tijdMs: Date.now() - begin, gewonnen: true,
      detail: "alle " + totaal + " woorden gesorteerd" });
  }

  function teken() {
    voorraad.innerHTML = "";
    woorden.forEach(function (k, i) {
      if (k.weg) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "aspect-ratio:auto;padding:.6rem 0;font-weight:600;font-size:.9rem;" +
        (gekozen === i ? "background:#dbeafe;border-color:#2563eb;" : "");
      b.textContent = k.w;
      b.addEventListener("click", function () { kiesWoord(i); });
      voorraad.appendChild(b);
    });
    zones.innerHTML = "";
    GROEPEN.forEach(function (g, gi) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "aspect-ratio:auto;padding:1.2rem .4rem;font-weight:700;font-size:.95rem;background:#f1f2f7;";
      b.textContent = g[0];
      b.addEventListener("click", function () { kiesGroep(gi); });
      zones.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
