// Galgje met hints: raad het woord letter voor letter; bij elke fout krijg je een hint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["brood", "van meel gebakken", "je smeert er iets op", "het rijst in de oven"], ["kaas", "van melk gemaakt, vaak geel", "op een boterham", "er zitten gaten in"], ["soep", "warm en vloeibaar", "je eet het met een lepel", "met groente of balletjes"], ["appel", "rond fruit met een steel", "het groeit aan een boom", "je kunt er sap van maken"], ["melk", "wit drankje van de koe", "je drinkt het bij het ontbijt", "er zit calcium in"], ["aardappel", "groeit onder de grond", "je maakt er puree van", "je schilt hem eerst"], ["wortel", "oranje groente", "konijnen zijn er dol op", "hij groeit in de grond"], ["tomaat", "rood en rond", "je doet hem in de sla", "je maakt er saus van"]];
  var MAX = 6;
  var woord, hints, geraden, fout, klaar, begin;
  var letters = "abcdefghijklmnopqrstuvwxyz".split("");
  var woordVak = document.createElement("p");
  woordVak.style.cssText = "text-align:center;font-size:2rem;font-weight:700;letter-spacing:.4rem;margin:10px 0;text-transform:uppercase;";
  var hintVak = document.createElement("p");
  hintVak.style.cssText = "text-align:center;font-size:.9rem;color:#6b7280;min-height:1.3rem;margin:2px 0;";
  var galg = document.createElement("div");
  galg.style.cssText = "text-align:center;font-size:1.1rem;font-weight:600;color:#c0272d;min-height:1.4rem;";
  var letterVak = document.createElement("div");
  letterVak.className = "grid";
  letterVak.style.gridTemplateColumns = "repeat(7, minmax(0, 1fr))";
  letterVak.style.gap = "6px";
  letterVak.style.maxWidth = "360px";
  letterVak.style.marginTop = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(woordVak);
  vlak.appendChild(hintVak);
  vlak.appendChild(galg);
  vlak.appendChild(letterVak);
  vlak.appendChild(klad);

  function nieuw() {
    var kies = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    woord = kies[0];
    hints = kies.slice(1);
    geraden = {}; fout = 0; klaar = false; begin = Date.now();
    hintVak.textContent = "";
    galg.textContent = "";
    klad.textContent = "Raad het woord. Je mag 6 keer fout raden.";
    Speelhal.bezig(0);
    teken();
  }

  function raad(l) {
    if (klaar || geraden[l]) return;
    geraden[l] = true;
    if (woord.indexOf(l) < 0) {
      fout++;
      hintVak.textContent = "Hint " + fout + ": " + (hints[fout - 1] || hints[hints.length - 1] || "");
    }
    teken();
    var alle = true;
    for (var i = 0; i < woord.length; i++) if (!geraden[woord[i]]) { alle = false; break; }
    if (alle) eindig(true);
    else if (fout >= MAX) eindig(false);
  }

  function eindig(gewonnen) {
    if (klaar) return;
    klaar = true;
    if (!gewonnen) {
      for (var i = 0; i < woord.length; i++) geraden[woord[i]] = true;
      teken();
    }
    Speelhal.klaar({ score: gewonnen ? Math.max(0, 100 - fout * 10) : 0, tijdMs: Date.now() - begin,
      gewonnen: gewonnen, detail: gewonnen ? "geraden met " + fout + " fouten" : "het woord was " + woord });
  }

  function teken() {
    var s = "";
    for (var i = 0; i < woord.length; i++) s += (geraden[woord[i]] ? woord[i] : "_") + " ";
    woordVak.textContent = s;
    letterVak.innerHTML = "";
    letters.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "aspect-ratio:auto;padding:.5rem 0;font-weight:700;text-transform:uppercase;";
      if (geraden[l]) {
        b.disabled = true;
        b.style.background = woord.indexOf(l) >= 0 ? "#d1fae5" : "#f3d6d8";
      }
      b.textContent = l;
      b.addEventListener("click", function () { raad(l); });
      letterVak.appendChild(b);
    });
  }

  document.addEventListener("keydown", function (e) {
    var l = (e.key || "").toLowerCase();
    if (l.length === 1 && l >= "a" && l <= "z") raad(l);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
