// Lettergrepen: muziek. Tik de woorden in de juiste lettergrepen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [
    ["gitaar", [1]], ["piano", [1, 2]], ["viool", [1]], ["trompet", [3]], ["trommel", [3]],
    ["fluit", []], ["harp", []], ["cello", [2]], ["dirigent", [1, 3]], ["noten", [1]]
  ];
  var idx, gekozen, klaar, beginTijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;max-width:560px";
  var klad = document.createElement("p");
  klad.className = "klad";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Klaar";
  var rijEl = document.createElement("div");
  vlak.appendChild(scherm); vlak.appendChild(knop); vlak.appendChild(klad); vlak.appendChild(rijEl);

  function nieuw() {
    idx = 0; gekozen = {}; klaar = false; beginTijd = Date.now();
    klad.textContent = "Zet streepjes tussen de lettergrepen.";
    Speelhal.bezig(0);
    teken();
  }

  function wissel(i) {
    if (klaar) return;
    gekozen[i] = !gekozen[i];
    teken();
  }

  function controleer() {
    if (klaar) return;
    var juist = WOORDEN[idx][1].slice().sort().join(",");
    var gekozenLijst = [];
    for (var k in gekozen) if (gekozen[k]) gekozenLijst.push(+k);
    var mijn = gekozenLijst.sort(function (a, b) { return a - b; }).join(",");
    if (mijn === juist) {
      idx += 1;
      gekozen = {};
      if (idx >= WOORDEN.length) {
        klaar = true;
        rijEl.innerHTML = "";
        klad.textContent = "Alle woorden goed!";
        Speelhal.klaar({ score: 0, tijdMs: Date.now() - beginTijd, gewonnen: true, detail: WOORDEN.length + " woorden" });
        return;
      }
      klad.textContent = "Goed! Volgende woord.";
      teken();
    } else {
      klad.textContent = "Nog niet goed. Zet de streepjes op de juiste plek.";
    }
  }

  function teken() {
    rijEl.innerHTML = "";
    var w = WOORDEN[idx][0];
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;align-items:center;gap:.15rem;font:700 2rem system-ui";
    for (var i = 0; i < w.length; i++) {
      var s = document.createElement("span");
      s.textContent = w.charAt(i);
      rij.appendChild(s);
      if (i < w.length - 1) {
        var g = document.createElement("button");
        g.type = "button"; g.className = "knopje klein";
        g.style.cssText = "min-width:16px;width:18px;height:46px;padding:0;border-radius:5px;background:" +
          (gekozen[i] ? "#2563eb" : "#eef1f9") + ";";
        g.textContent = "";
        (function (index) { g.addEventListener("click", function () { wissel(index); }); })(i);
        rij.appendChild(g);
      }
    }
    rijEl.appendChild(rij);
    klad.textContent = "Woord " + (idx + 1) + " van " + WOORDEN.length + " -- zet streepjes tussen de lettergrepen.";
  }

  knop.addEventListener("click", controleer);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
