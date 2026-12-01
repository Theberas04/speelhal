
// Drums tikken -- Houd het ritme vast.
// Soort: arcade. De score telt als: punten.
// Besturing: muis.
// Drums tikken hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
  var KLEUREN = ["#e03b3b", "#2563eb", "#0f9d58", "#e0a800"];
  var knoppen = [], reeks = [], invoer = [], ronde, beurt, klaar, tijden = [];
  function toon(i) {
    try {
      if (!window.spelOor && (window.AudioContext || window.webkitAudioContext)) window.spelOor = new (window.AudioContext || window.webkitAudioContext)();
      var oor = window.spelOor; if (!oor) return;
      var o = oor.createOscillator(), g = oor.createGain();
      o.frequency.value = 160 + i * 90; o.type = "triangle"; g.gain.value = 0.09;
      o.connect(g); g.connect(oor.destination); o.start(); o.stop(oor.currentTime + 0.14);
    } catch (e) { /* stil */ }
  }
  function later(fn, ms) { var id = setTimeout(fn, ms); tijden.push(id); return id; }
  function stopTijden() { tijden.forEach(clearTimeout); tijden = []; }
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 96px)"; rooster.style.gap = "12px";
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
    klad.textContent = "Onthoud het ritme en tik het na."; volgendeRonde();
  }
  function volgendeRonde() {
    ronde++;
    var n = 2 + Math.min(ronde, 4);
    reeks = []; for (var i = 0; i < n; i++) reeks.push(Math.floor(Math.random() * 4));
    invoer = []; klad.textContent = "Ronde " + ronde + " -- kijk goed."; speelReeks(0);
  }
  function speelReeks(i) {
    if (klaar) return;
    if (i >= reeks.length) { beurt = true; klad.textContent = "Jouw beurt (ronde " + ronde + ")."; return; }
    var idx = reeks[i]; knoppen[idx].style.opacity = "1"; toon(idx);
    later(function () { knoppen[idx].style.opacity = "0.55"; later(function () { speelReeks(i + 1); }, 170); }, 230);
  }
  function klik(idx) {
    if (!beurt || klaar) return;
    toon(idx); knoppen[idx].style.opacity = "1"; later(function () { knoppen[idx].style.opacity = "0.55"; }, 120);
    invoer.push(idx);
    if (invoer[invoer.length - 1] !== reeks[invoer.length - 1]) {
      klaar = true; beurt = false; var sc = Math.max(0, (ronde - 1) * 15); Speelhal.bezig(sc);
      klad.textContent = "Mis. Je kwam tot ronde " + (ronde - 1) + ".";
      Speelhal.klaar({ score: sc, gewonnen: false, detail: "ronde " + (ronde - 1) }); return;
    }
    if (invoer.length === reeks.length) { beurt = false; Speelhal.bezig(ronde * 15); klad.textContent = "Goed!"; later(volgendeRonde, 650); }
  }
  window.spelOpnieuw = nieuw; nieuw();
