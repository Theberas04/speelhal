// Woordentrap: klik de woorden van kort naar lang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["REIS", "STRAND", "KOFFER", "PASPOORT", "BESTEMMING"];
  var tegels, volg, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "Klik de woorden van kort naar lang (elk woord is een letter langer).";
  var doos = document.createElement("div"); doos.className = "grid"; doos.style.gap = "6px";
  var klad = document.createElement("p"); klad.className = "klad";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Elk volgend woord is precies één letter langer dan het vorige.";
  scherm.appendChild(kop); scherm.appendChild(uitleg); scherm.appendChild(doos); scherm.appendChild(klad);

  function nieuw() {
    tegels = WOORDEN.slice();
    for (var i = tegels.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = tegels[i]; tegels[i] = tegels[j]; tegels[j] = t; }
    volg = []; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function kies(i) {
    if (klaar || volg.indexOf(i) >= 0) return;
    var laatste = volg.length ? tegels[volg[volg.length - 1]].length : 0;
    if (tegels[i].length <= laatste) { klad.textContent = "Dat woord is te kort — kies een langer woord."; return; }
    volg.push(i); Speelhal.bezig(volg.length * 10); teken();
    if (volg.length === tegels.length) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: tegels.length * 10, tijdMs: ms, gewonnen: true,
      detail: "de trap staat in de goede volgorde" });
  }

  function teken() {
    doos.innerHTML = "";
    doos.style.gridTemplateColumns = "repeat(3, auto)";
    tegels.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = w;
      if (volg.indexOf(i) >= 0) { b.disabled = true; b.style.background = "#d1fae5"; }
      (function (k) { b.addEventListener("click", function () { kies(k); }); })(i);
      doos.appendChild(b);
    });
    klad.textContent = "Woord " + (volg.length + 1) + " van " + tegels.length;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();