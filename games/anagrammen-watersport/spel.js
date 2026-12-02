// Anagrammen: tik de letters in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["ZWEMBEN", "ROEIEN", "ZEILEN", "SURFEN", "DUIKEN", "VISSEN", "KANO", "SNORKEL", "ZWEMBAD", "ROEIBOOT", "ZEILBOOT", "WATERPOLO", "BRANDING", "MATROOS", "HAVEN", "SLOEP"];

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var antwoordvak = document.createElement("div");
  antwoordvak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:52px;margin:.4rem 0";
  vlak.appendChild(antwoordvak);
  var lettervak = document.createElement("div");
  lettervak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(lettervak);
  var wis = document.createElement("button");
  wis.type = "button"; wis.className = "knopje klein";
  wis.textContent = "Wis laatste letter";
  wis.style.cssText = "margin-top:.6rem;text-align:center";
  vlak.appendChild(wis);

  var RONDEN = 5;
  var woorden, ronde, tegels, gekozen, start, klaar;

  function schud(s) {
    var a = s.split("");
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a.join("");
  }

  function teken() {
    kop.textContent = "Woord " + (ronde + 1) + " van " + RONDEN + " -- tik de letters in de juiste volgorde.";
    antwoordvak.innerHTML = ""; lettervak.innerHTML = "";
    var doel = woorden[ronde];
    gekozen.forEach(function (t, i) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:44px;height:44px;font-weight:700;font-size:1.1rem";
      k.textContent = t.letter;
      k.addEventListener("click", function () { gekozen.splice(i, 1); teken(); });
      antwoordvak.appendChild(k);
    });
    for (var i = gekozen.length; i < doel.length; i++) {
      var leeg = document.createElement("div");
      leeg.style.cssText = "width:44px;height:44px;border:2px dashed #c9cdd6;border-radius:10px";
      antwoordvak.appendChild(leeg);
    }
    tegels.forEach(function (t) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:46px;height:46px;font-weight:700;font-size:1.1rem;" +
        (t.gebruikt ? "opacity:.3" : "");
      k.textContent = t.letter;
      k.addEventListener("click", function () { kies(t); });
      lettervak.appendChild(k);
    });
  }

  function kies(t) {
    if (klaar || t.gebruikt || gekozen.length >= woorden[ronde].length) return;
    t.gebruikt = true; gekozen.push(t);
    if (gekozen.length === woorden[ronde].length) {
      var poging = gekozen.map(function (x) { return x.letter; }).join("");
      if (poging === woorden[ronde]) {
        ronde++;
        if (ronde >= RONDEN) return stop(true);
        gekozen = []; tegels = maaktegels(woorden[ronde]);
      } else {
        gekozen = []; tegels.forEach(function (x) { x.gebruikt = false; });
      }
    }
    Speelhal.bezig(ronde);
    teken();
  }

  function maaktegels(w) {
    return schud(w).split("").map(function (l) { return { letter: l, gebruikt: false }; });
  }

  function stop(gewonnen) {
    klaar = true;
    var ms = Date.now() - start;
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: RONDEN,
      gewonnen: gewonnen, detail: RONDEN + " watersport ontward in " + Math.round(ms / 1000) + " s" });
  }

  function nieuw() {
    var geschud = POOL.slice();
    for (var i = geschud.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = geschud[i]; geschud[i] = geschud[j]; geschud[j] = t; }
    woorden = geschud.slice(0, RONDEN);
    ronde = 0; gekozen = []; tegels = maaktegels(woorden[0]);
    klaar = false; start = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  wis.addEventListener("click", function () {
    if (gekozen.length) { gekozen[gekozen.length - 1].gebruikt = false; gekozen.pop(); teken(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
