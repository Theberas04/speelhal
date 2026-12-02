// Onthoud de volgorde van de boodschappen: kijk en tik na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = ["brood", "melk", "kaas", "appel", "banaan", "ei", "boter", "suiker", "bloem", "tomaat"];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var toonEl, knopEl, seq, spelerIdx, niveau, score, klaar, start, bezig, timers;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    timers = []; for (var z = 0; z < 60; z++) clearTimeout(z);
    niveau = 3; score = 0; klaar = false; start = Date.now(); bezig = true;
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    toonEl = document.createElement("div");
    toonEl.style.cssText = "font:700 1.9rem system-ui;min-height:3rem;display:flex;align-items:center;justify-content:center;color:#2563eb;text-align:center;text-transform:capitalize";
    knopEl = document.createElement("div"); knopEl.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
    kader.appendChild(toonEl); kader.appendChild(knopEl);
    ronde();
  }
  function ronde() {
    seq = schud(ITEMS).slice(0, niveau); spelerIdx = 0; speelAf();
  }
  function speelAf() {
    bezig = true; knopEl.innerHTML = ""; toonEl.textContent = "Kijk goed..."; klad.textContent = "";
    var i = 0;
    function stap() {
      if (klaar) return;
      if (i >= seq.length) { toonEl.textContent = "Tik ze nu in dezelfde volgorde"; maakKnoppen(); bezig = false; return; }
      toonEl.textContent = seq[i]; i++;
      timers.push(setTimeout(function () { toonEl.textContent = "\u2022"; }, 450));
      timers.push(setTimeout(stap, 750));
    }
    timers.push(setTimeout(stap, 500));
  }
  function maakKnoppen() {
    knopEl.innerHTML = "";
    schud(seq).forEach(function (s) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = s;
      b.style.cssText += ";min-width:3.4rem;min-height:3rem;font-size:1.1rem;text-transform:capitalize";
      b.addEventListener("click", function () { tik(s, b); });
      knopEl.appendChild(b);
    });
  }
  function tik(s, b) {
    if (bezig || klaar || b.disabled) return;
    if (seq[spelerIdx] === s) {
      b.disabled = true; b.style.opacity = ".4"; spelerIdx++;
      if (spelerIdx >= seq.length) {
        niveau++; score = (niveau - 3) * 10; Speelhal.bezig(score); klad.textContent = "Goed!";
        if (niveau > 8) return einde(true);
        timers.push(setTimeout(ronde, 800));
      }
    } else { einde(false); }
  }
  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: niveau, gewonnen: gewonnen,
      detail: "reeks van " + niveau + " onthouden" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();