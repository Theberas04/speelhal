// Letters rapen: tik de letters van het woord in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["ZWEMBEN", "ROEIEN", "ZEILEN", "SURFEN", "DUIKEN", "VISSEN", "KANO", "SNORKEL", "ZWEMBAD", "ROEIBOOT", "ZEILBOOT", "WATERPOLO", "BRANDING", "MATROOS", "HAVEN", "SLOEP"];
  var score = 0, goed = 0, tijd = 60, klokLoop = null, klaar = false;
  var woord = "", tegels = [], gekozen = [];

  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var antwoordvak = document.createElement("div");
  antwoordvak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:52px;margin:.4rem 0";
  vlak.appendChild(antwoordvak);
  var lettervak = document.createElement("div");
  lettervak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(lettervak);
  var wis = document.createElement("button");
  wis.type = "button"; wis.className = "knopje klein"; wis.textContent = "Wis laatste letter";
  wis.style.cssText = "margin-top:.6rem"; vlak.appendChild(wis);

  function schud(s) { var a = s.split(""); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a.join(""); }

  function nieuwe() {
    woord = POOL[Math.floor(Math.random() * POOL.length)];
    tegels = schud(woord).split("").map(function (l) { return { letter: l, gebruikt: false }; });
    gekozen = [];
    teken();
  }

  function teken() {
    kop.textContent = "Nog " + tijd + " s -- " + goed + " goed. Tik de letters in de goede volgorde.";
    antwoordvak.innerHTML = ""; lettervak.innerHTML = "";
    gekozen.forEach(function (t, i) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:42px;height:42px;font-weight:700;font-size:1.05rem";
      k.textContent = t.letter;
      k.addEventListener("click", function () { gekozen.splice(i, 1); teken(); });
      antwoordvak.appendChild(k);
    });
    for (var i = gekozen.length; i < woord.length; i++) {
      var leeg = document.createElement("div");
      leeg.style.cssText = "width:42px;height:42px;border:2px dashed #c9cdd6;border-radius:10px";
      antwoordvak.appendChild(leeg);
    }
    tegels.forEach(function (t) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:44px;height:44px;font-weight:700;font-size:1.05rem;" + (t.gebruikt ? "opacity:.3" : "");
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
      if (poging === woord) { goed++; score += 10; Speelhal.bezig(score); nieuwe(); return; }
      gekozen = []; tegels.forEach(function (x) { x.gebruikt = false; });
    }
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    kop.textContent = "Klaar: " + score + " punten (" + goed + " watersport geraden).";
    Speelhal.klaar({ score: score, gewonnen: goed >= 3, detail: goed + " watersport geraden" });
  }

  function nieuw() {
    score = 0; goed = 0; tijd = 60; klaar = false;
    Speelhal.bezig(0);
    nieuwe();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--; teken();
      if (tijd <= 0) einde();
    }, 1000);
  }

  wis.addEventListener("click", function () {
    if (gekozen.length) { gekozen[gekozen.length - 1].gebruikt = false; gekozen.pop(); teken(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
