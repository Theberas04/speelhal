// woorden aanvullen: vervoer: vul de ontbrekende letter aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["AUTO", "FIETS", "TREIN", "BUS", "BOOT", "VLIEGTUIG", "TRAM", "SCOOTER", "MOTOR", "HELM"];
  var idx = 0, score = 0, klaar = false, beginTijd = 0, juist = "", gaten = [], gatIndex = 0, bezig = false;
  var kop = document.createElement("p"); kop.className = "klad";
  var woord = document.createElement("p"); woord.style.cssText = "font-size:2rem;font-weight:700;letter-spacing:.2rem;text-align:center;";
  var opties = document.createElement("div"); opties.className = "grid";
  opties.style.cssText = "grid-template-columns:repeat(4,minmax(52px,68px));gap:10px;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(woord); vlak.appendChild(opties); vlak.appendChild(melding);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function nieuw() { idx = 0; score = 0; klaar = false; bezig = false; beginTijd = Date.now(); Speelhal.bezig(0); volgendeWoord(); }

  function volgendeWoord() {
    if (idx >= WOORDEN.length) return einde();
    var w = WOORDEN[idx];
    var aantal = w.length > 5 ? 2 : 1;
    gaten = [];
    while (gaten.length < aantal) { var p = Math.floor(Math.random() * w.length); if (gaten.indexOf(p) < 0) gaten.push(p); }
    gaten.sort(function (a, b) { return a - b; });
    gatIndex = 0; juist = w[gaten[0]];
    kop.textContent = "Woord " + (idx + 1) + " van " + WOORDEN.length + ": welke letters ontbreken?";
    melding.textContent = "";
    toon();
  }

  function toon() {
    var w = WOORDEN[idx], uit = "";
    for (var i = 0; i < w.length; i++) {
      if (gaten.indexOf(i) >= 0) uit += (gaten.indexOf(i) < gatIndex ? w[i] : "_");
      else uit += w[i];
    }
    woord.textContent = uit.split("").join(" ");
    opties.innerHTML = "";
    var bak = [juist];
    var poging = 0;
    while (bak.length < 4 && poging++ < 40) {
      var ch = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      if (bak.indexOf(ch) < 0) bak.push(ch);
    }
    schud(bak).forEach(function (ch) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "min-height:52px;font-size:1.3rem;font-weight:700;";
      b.textContent = ch;
      b.addEventListener("click", function () { kies(ch); });
      opties.appendChild(b);
    });
  }

  function kies(ch) {
    if (klaar || bezig) return;
    if (ch === juist) {
      gatIndex += 1;
      score += 5;
      Speelhal.bezig(score);
      if (gatIndex >= gaten.length) {
        idx += 1;
        if (idx >= WOORDEN.length) return einde();
        volgendeWoord();
      } else {
        juist = WOORDEN[idx][gaten[gatIndex]];
        toon();
      }
    } else {
      bezig = true;
      melding.textContent = "Nee, kies een andere letter.";
      setTimeout(function () { bezig = false; melding.textContent = ""; }, 400);
    }
  }

  function einde() {
    klaar = true;
    woord.textContent = "Klaar!";
    opties.innerHTML = "";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: WOORDEN.length, gewonnen: true, detail: WOORDEN.length + " woorden aangevuld" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
