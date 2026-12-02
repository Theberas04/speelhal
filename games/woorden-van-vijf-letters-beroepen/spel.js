// Woorden van vijf letters: beroepen. Tik de vijf letters in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["HAMER", "TAART", "BROOD", "KASSA", "PLANT", "GROND", "WAGEN", "KRAAN", "KOLEN", "ZAGEN", "LADEN", "BOREN"];
  var score = 0, goed = 0, tijd = 60, klokLoop = null, klaar = false;
  var woord = "", tegels = [], gekozen = [];

  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var antwoordvak = document.createElement("div");
  antwoordvak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:52px;margin:.4rem 0";
  vlak.appendChild(antwoordvak);
  var lettervak = document.createElement("div");
  lettervak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(lettervak);

  function schud(s) { var a = s.split(""); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a.join(""); }

  function nieuwe() {
    woord = POOL[Math.floor(Math.random() * POOL.length)];
    tegels = schud(woord).split("").map(function (l) { return { letter: l, gebruikt: false }; });
    gekozen = [];
    teken();
  }

  function teken() {
    kop.textContent = "Nog " + tijd + " s -- " + goed + " goed. Eerste letter: " + woord.charAt(0) + ".";
    antwoordvak.innerHTML = ""; lettervak.innerHTML = "";
    gekozen.forEach(function (t, i) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:46px;height:46px;font-weight:700;font-size:1.15rem";
      k.textContent = t.letter;
      k.addEventListener("click", function () { gekozen.splice(i, 1); teken(); });
      antwoordvak.appendChild(k);
    });
    for (var i = gekozen.length; i < 5; i++) {
      var leeg = document.createElement("div");
      leeg.style.cssText = "width:46px;height:46px;border:2px dashed #c9cdd6;border-radius:10px";
      antwoordvak.appendChild(leeg);
    }
    tegels.forEach(function (t) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:48px;height:48px;font-weight:700;font-size:1.15rem;" + (t.gebruikt ? "opacity:.3" : "");
      k.textContent = t.letter;
      k.addEventListener("click", function () { kies(t); });
      lettervak.appendChild(k);
    });
  }

  function kies(t) {
    if (klaar || t.gebruikt || gekozen.length >= 5) return;
    t.gebruikt = true; gekozen.push(t);
    if (gekozen.length === 5) {
      var poging = gekozen.map(function (x) { return x.letter; }).join("");
      if (poging === woord) { goed++; score += 15; Speelhal.bezig(score); nieuwe(); return; }
      gekozen = []; tegels.forEach(function (x) { x.gebruikt = false; });
    }
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    kop.textContent = "Klaar: " + score + " punten (" + goed + " woorden).";
    Speelhal.klaar({ score: score, gewonnen: goed >= 3, detail: goed + " woorden van vijf letters" });
  }

  function nieuw() {
    score = 0; goed = 0; tijd = 60; klaar = false;
    Speelhal.bezig(0);
    nieuwe();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () { tijd--; teken(); if (tijd <= 0) einde(); }, 1000);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
