// Woorden aanvullen Woorden aanvullen: insecten: vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["MIER", "WESP", "VLINDER", "KEVER", "SPRINKHAAN", "KREKEL", "LIEVEHEERSBEESTJE", "LIBEL", "KAKKERLAK", "HONINGBIJ"];
  var idx, gaten, gatIndex, huidige, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var woordEl = document.createElement("p");
  woordEl.style.cssText = "font-size:2rem;font-weight:700;letter-spacing:.2rem;text-align:center";
  var opties = document.createElement("div"); opties.className = "grid";
  opties.style.cssText = "grid-template-columns:repeat(4, minmax(56px, 70px));gap:10px;";
  vlak.appendChild(kop); vlak.appendChild(woordEl); vlak.appendChild(opties);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function nieuw() { idx = 0; score = 0; klaar = false; beginTijd = Date.now(); Speelhal.bezig(0); volgendeWoord(); }
  function volgendeWoord() {
    if (idx >= WOORDEN.length) return einde();
    var w = WOORDEN[idx];
    var aantal = w.length > 6 ? 2 : 1;
    gaten = [];
    var budget = 0;
    while (gaten.length < aantal && budget++ < 200) { var p = Math.floor(Math.random() * w.length); if (gaten.indexOf(p) < 0) gaten.push(p); }
    gaten.sort(function (a, b) { return a - b; });
    gatIndex = 0;
    huidige = w[gaten[0]];
    kop.textContent = "Woord " + (idx + 1) + " van " + WOORDEN.length + ": welke letter ontbreekt?";
    toon();
  }
  function toon() {
    var w = WOORDEN[idx], uit = "";
    for (var i = 0; i < w.length; i++) {
      if (gaten.indexOf(i) >= 0) uit += (gaten.indexOf(i) < gatIndex ? w[i] : "_");
      else uit += w[i];
      uit += " ";
    }
    woordEl.textContent = uit.trim();
    opties.innerHTML = "";
    var set = [huidige];
    var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var budget = 0;
    while (set.length < 4 && budget++ < 200) {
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
    } else { kop.textContent = "Net niet. Welke letter ontbreekt?"; }
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: idx, gewonnen: true, detail: "alle woorden aangevuld" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();