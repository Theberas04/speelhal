// Woorden aanvullen: vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var WOORDEN = ["rekenen", "taal", "spelling", "lezen", "schrijven", "geschiedenis", "aardrijkskunde", "biologie", "muziek", "tekenen", "gym", "engels", "frans", "duits", "wiskunde", "natuurkunde", "scheikunde", "topografie", "dictee", "informatica"];
  var maskerEl, invoer, ronde, woord, score, goed, klaar, start;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function maakMasker(w) {
    var l = w.split(""), n = Math.max(1, Math.round(w.length * 0.4));
    var idx = schud(l.map(function (_, k) { return k; })).slice(0, n), ver = {};
    idx.forEach(function (k) { ver[k] = 1; });
    return l.map(function (c, k) { return ver[k] ? "_" : c; }).join(" ");
  }
  function nieuw() {
    score = 0; goed = 0; klaar = false; start = Date.now(); ronde = schud(WOORDEN).slice(0, 10);
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    maskerEl = document.createElement("div");
    maskerEl.style.cssText = "font:700 1.7rem system-ui;letter-spacing:.15rem;text-align:center;min-height:2.4rem";
    invoer = document.createElement("input"); invoer.type = "text"; invoer.autocapitalize = "off";
    invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:13rem";
    invoer.placeholder = "typ het hele woord";
    var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Klaar";
    knop.addEventListener("click", beoordeel);
    kader.appendChild(maskerEl); kader.appendChild(invoer); kader.appendChild(knop);
    volgend();
  }
  function volgend() {
    if (!ronde.length) return einde();
    woord = ronde.shift(); maskerEl.textContent = maakMasker(woord); invoer.value = "";
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }
  function beoordeel() {
    if (klaar || !woord) return;
    if (invoer.value.trim().toLowerCase() === woord) { score += 10; goed++; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else klad.textContent = "Helaas, het was " + woord + ".";
    volgend();
  }
  function einde() {
    klaar = true; kader.innerHTML = ""; klad.textContent = "Klaar: " + goed + " van 10 goed.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: goed, gewonnen: goed >= 6, detail: goed + " woorden goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
