// Woorden aanvullen: weer en seizoenen -- vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["REGEN", "SNEEUW", "WOLK", "STORM", "HAGEL", "MIST", "VORST", "DONDER", "LENTE", "ZOMER"];
  var idx, gaten, gatIndex, huidige, score, klaar, beginTijd;

  var kop = document.createElement("p");
  kop.className = "klad";
  var woord = document.createElement("p");
  woord.style.cssText = "font-size:2rem;font-weight:700;letter-spacing:.2rem;text-align:center";
  var opties = document.createElement("div");
  opties.className = "grid";
  opties.style.gridTemplateColumns = "repeat(4, minmax(56px, 70px))";
  opties.style.gap = "10px";
  vlak.appendChild(kop); vlak.appendChild(woord); vlak.appendChild(opties);

  function schud(a) {
    for (var j = a.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t;
    }
    return a;
  }

  function nieuw() {
    idx = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    volgendeWoord();
  }

  function volgendeWoord() {
    if (idx >= WOORDEN.length) return einde();
    var w = WOORDEN[idx];
    var aantal = w.length > 5 ? 2 : 1;
    gaten = [];
    while (gaten.length < aantal) { var p = Math.floor(Math.random() * w.length); if (gaten.indexOf(p) < 0) gaten.push(p); }
    gaten.sort(function (a, b) { return a - b; });
    gatIndex = 0;
    huidige = w[gaten[0]];
    kop.textContent = "Woord " + (idx + 1) + " van " + WOORDEN.length + ": welk letter ontbreekt?";
    toon();
  }

  function toon() {
    var w = WOORDEN[idx], uit = "";
    for (var i = 0; i < w.length; i++) {
      if (gaten.indexOf(i) >= 0) uit += (gaten.indexOf(i) < gatIndex ? w[i] : "_");
      else uit += w[i];
      uit += " ";
    }
    woord.textContent = uit.trim();
    opties.innerHTML = "";
    var set = [huidige];
    var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    while (set.length < 4) {
      var l = letters[Math.floor(Math.random() * 26)];
      if (set.indexOf(l) < 0) set.push(l);
    }
    schud(set).forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.3rem;padding:.7rem;font-weight:700";
      b.textContent = l;
      b.addEventListener("click", function () { kies(l); });
      opties.appendChild(b);
    });
  }

  function kies(l) {
    if (klaar) return;
    if (l === huidige) {
      score += 10; Speelhal.bezig(score);
      gatIndex++;
      if (gatIndex >= gaten.length) { idx++; return volgendeWoord(); }
      huidige = WOORDEN[idx][gaten[gatIndex]];
      toon();
    } else {
      kop.textContent = "Net niet. Welke letter ontbreekt?";
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: idx, gewonnen: true, detail: "alle woorden aangevuld" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
