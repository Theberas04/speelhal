
// Simon met tonen -- Onthoud de melodie.
// Soort: denken. De score telt als: punten.
// Besturing: muis.
// Simon met tonen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
  var KLEUREN = ["#e03b3b", "#2563eb", "#0f9d58", "#e0a800"], FREQ = [262, 330, 392, 523];
  var knoppen = [], reeks = [], invoer = [], ronde, beurt, klaar, oor = null, tijden = [];
  function toon(i) {
    try {
      if (!oor) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; oor = new AC(); }
      var o = oor.createOscillator(), g = oor.createGain();
      o.frequency.value = FREQ[i]; o.type = "sine"; g.gain.value = 0.08;
      o.connect(g); g.connect(oor.destination); o.start(); o.stop(oor.currentTime + 0.28);
    } catch (e) { /* stil als geluid niet mag */ }
  }
  function later(fn, ms) { var id = setTimeout(fn, ms); tijden.push(id); return id; }
  function stopTijden() { tijden.forEach(clearTimeout); tijden = []; }
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, 110px)"; rooster.style.gap = "12px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  for (var i = 0; i < 4; i++) (function (idx) {
    var k = document.createElement("button"); k.type = "button"; k.className = "knopje";
    k.style.background = KLEUREN[idx]; k.style.opacity = "0.55";
    k.addEventListener("click", function () { klik(idx); });
    knoppen.push(k); rooster.appendChild(k);
  })(i);
  function nieuw() {
    stopTijden(); reeks = []; invoer = []; ronde = 0; beurt = false; klaar = false; Speelhal.bezig(0);
    knoppen.forEach(function (k) { k.style.opacity = "0.55"; });
    klad.textContent = "Onthoud de reeks en speel hem na."; volgendeRonde();
  }
  function volgendeRonde() {
    ronde++; reeks.push(Math.floor(Math.random() * 4)); invoer = [];
    klad.textContent = "Ronde " + ronde + " -- kijk goed."; toonReeks(0);
  }
  function toonReeks(i) {
    if (klaar) return;
    if (i >= reeks.length) { beurt = true; klad.textContent = "Jouw beurt (ronde " + ronde + ")."; return; }
    var idx = reeks[i]; knoppen[idx].style.opacity = "1"; toon(idx);
    later(function () { knoppen[idx].style.opacity = "0.55"; later(function () { toonReeks(i + 1); }, 200); }, 320);
  }
  function klik(idx) {
    if (!beurt || klaar) return;
    toon(idx); knoppen[idx].style.opacity = "1"; later(function () { knoppen[idx].style.opacity = "0.55"; }, 140);
    invoer.push(idx);
    if (invoer[invoer.length - 1] !== reeks[invoer.length - 1]) {
      klaar = true; beurt = false; var sc = Math.max(0, (ronde - 1) * 20); Speelhal.bezig(sc);
      klad.textContent = "Mis. Je kwam tot ronde " + (ronde - 1) + ".";
      Speelhal.klaar({ score: sc, gewonnen: false, detail: "ronde " + (ronde - 1) }); return;
    }
    if (invoer.length === reeks.length) {
      beurt = false; Speelhal.bezig(ronde * 20); klad.textContent = "Goed!"; later(volgendeRonde, 650);
    }
  }
  window.spelOpnieuw = nieuw; nieuw();
