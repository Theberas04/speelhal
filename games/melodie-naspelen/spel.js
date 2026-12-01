
// Melodie naspelen -- Luister en speel het na.
// Soort: denken. De score telt als: punten.
// Besturing: muis.
// Melodie naspelen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
  var NOTEN = ["do", "re", "mi", "fa", "sol"], FREQ = [262, 294, 330, 349, 392];
  var knoppen = [], reeks = [], invoer = [], ronde, beurt, klaar, tijden = [];
  function toon(i) {
    try {
      if (!window.spelOor && (window.AudioContext || window.webkitAudioContext)) window.spelOor = new (window.AudioContext || window.webkitAudioContext)();
      var oor = window.spelOor; if (!oor) return;
      var o = oor.createOscillator(), g = oor.createGain();
      o.frequency.value = FREQ[i]; o.type = "sine"; g.gain.value = 0.09;
      o.connect(g); g.connect(oor.destination); o.start(); o.stop(oor.currentTime + 0.3);
    } catch (e) { /* stil */ }
  }
  function later(fn, ms) { var id = setTimeout(fn, ms); tijden.push(id); return id; }
  function stopTijden() { tijden.forEach(clearTimeout); tijden = []; }
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(5, 88px)"; rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  for (var i = 0; i < NOTEN.length; i++) (function (idx) {
    var k = document.createElement("button"); k.type = "button"; k.className = "knopje";
    k.style.cssText = "height:96px;background:#fff;font-size:1.1rem"; k.textContent = NOTEN[idx];
    k.addEventListener("click", function () { klik(idx); });
    knoppen.push(k); rooster.appendChild(k);
  })(i);
  function nieuw() {
    stopTijden(); reeks = []; invoer = []; ronde = 0; beurt = false; klaar = false; Speelhal.bezig(0);
    knoppen.forEach(function (k) { k.style.background = "#fff"; });
    klad.textContent = "Luister en speel de melodie na."; volgendeRonde();
  }
  function volgendeRonde() {
    ronde++; var n = Math.min(2 + ronde, 6); reeks = [];
    for (var i = 0; i < n; i++) reeks.push(Math.floor(Math.random() * NOTEN.length));
    invoer = []; klad.textContent = "Ronde " + ronde + " (" + n + " noten) -- luister."; speel(0);
  }
  function speel(i) {
    if (klaar) return;
    if (i >= reeks.length) { beurt = true; klad.textContent = "Nu jij."; return; }
    var idx = reeks[i]; knoppen[idx].style.background = "#2563eb"; toon(idx);
    later(function () { knoppen[idx].style.background = "#fff"; later(function () { speel(i + 1); }, 200); }, 400);
  }
  function klik(idx) {
    if (!beurt || klaar) return;
    toon(idx);
    invoer.push(idx);
    if (invoer[invoer.length - 1] !== reeks[invoer.length - 1]) {
      klaar = true; beurt = false; var sc = Math.max(0, (ronde - 1) * 15); Speelhal.bezig(sc);
      klad.textContent = "Mis. Je kwam tot ronde " + (ronde - 1) + ".";
      Speelhal.klaar({ score: sc, gewonnen: false, detail: "ronde " + (ronde - 1) }); return;
    }
    if (invoer.length === reeks.length) { beurt = false; Speelhal.bezig(ronde * 15); klad.textContent = "Goed!"; later(volgendeRonde, 700); }
  }
  window.spelOpnieuw = nieuw; nieuw();
