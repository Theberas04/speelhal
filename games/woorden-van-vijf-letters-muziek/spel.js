// Woorden van vijf letters: muziek. Tik de letters in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["PIANO", "ORGEL", "FLUIT", "BANJO", "CELLO", "TUBAS", "SOLIST", "TEMPO", "NOTEN"];
  var score = 0, goed = 0, ronde = 0, klaar = false, start = Date.now();
  var woord = "", tegels = [], gekozen = [];

  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var antwoordvak = document.createElement("div");
  antwoordvak.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;min-height:52px;margin:.5rem 0";
  vlak.appendChild(antwoordvak);
  var lettervak = document.createElement("div");
  lettervak.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(lettervak);
  var wis = document.createElement("button");
  wis.type = "button"; wis.className = "knopje klein"; wis.textContent = "Wis laatste letter";
  wis.style.cssText = "margin-top:.6rem"; vlak.appendChild(wis);

  function schud(s) { var a = s.split(""); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a.join(""); }
  function nieuwe() {
    woord = POOL[Math.floor(Math.random() * POOL.length)];
    tegels = schud(woord).split("").map(function (l) { return { letter: l, gebruikt: false }; });
    gekozen = []; teken();
  }
  function teken() {
    kop.textContent = "Woord " + (ronde + 1) + " -- de letters zijn door elkaar. Tik ze in de goede orde.";
    antwoordvak.innerHTML = ""; lettervak.innerHTML = "";
    gekozen.forEach(function (t, i) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:48px;height:48px;font-weight:700;font-size:1.1rem";
      k.textContent = t.letter;
      k.addEventListener("click", function () { gekozen.splice(i, 1); teken(); });
      antwoordvak.appendChild(k);
    });
    for (var i = gekozen.length; i < woord.length; i++) {
      var leeg = document.createElement("div");
      leeg.style.cssText = "width:48px;height:48px;border:2px dashed #c9cdd6;border-radius:10px";
      antwoordvak.appendChild(leeg);
    }
    tegels.forEach(function (t) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:50px;height:50px;font-weight:700;font-size:1.1rem;" + (t.gebruikt ? "opacity:.3" : "");
      k.textContent = t.letter;
      k.addEventListener("click", function () { kies(t); });
      lettervak.appendChild(k);
    });
  }
  function kies(t) {
    if (klaar || t.gebruikt || gekozen.length >= woord.length) return;
    t.gebruikt = true; gekozen.push(t);
    if (gekozen.length === woord.length) {
      var poging = gekozen.map(function (x) { return x.letter; }).join("");
      if (poging === woord) { goed++; score += 10; Speelhal.bezig(score); ronde++; nieuwe(); return; }
      gekozen = []; tegels.forEach(function (x) { x.gebruikt = false; });
    }
    teken();
  }
  function nieuw() {
    score = 0; goed = 0; ronde = 0; klaar = false; start = Date.now();
    Speelhal.bezig(0); nieuwe();
  }
  wis.addEventListener("click", function () {
    if (gekozen.length) { gekozen[gekozen.length - 1].gebruikt = false; gekozen.pop(); teken(); }
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
