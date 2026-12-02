// Woorden aanvullen: provincies en steden. Vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["amsterdam", "rotterdam", "utrecht", "leiden", "delft", "haarlem", "alkmaar", "groningen", "friesland", "drenthe", "overijssel", "gelderland", "flevoland", "zeeland", "maastricht", "arnhem"];
  var ronde, woord, zicht, score, klaar, start;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var toonEl = document.createElement("div");
  toonEl.style.cssText = "font:700 1.8rem system-ui;letter-spacing:.25rem;text-transform:uppercase;text-align:center;word-break:break-all";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:min(340px,80vw);text-transform:lowercase";
  invoer.placeholder = "typ het hele woord";
  var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Klaar";

  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verstoppen(w) {
    var uit = w.split("");
    var aantal = Math.max(1, Math.floor(w.length / 2));
    var plekken = schud(uit.map(function (_, i) { return i; })).slice(0, aantal);
    plekken.forEach(function (i) { uit[i] = "_"; });
    return uit.join("");
  }
  function nieuw() {
    score = 0; klaar = false; start = Date.now();
    klad.textContent = ""; scherm.innerHTML = "";
    scherm.appendChild(toonEl); scherm.appendChild(invoer); scherm.appendChild(knop);
    ronde = schud(WOORDEN).slice(0, 8);
    Speelhal.bezig(0); volgend();
  }
  function volgend() {
    if (!ronde.length) return einde();
    woord = ronde.shift();
    zicht = verstoppen(woord);
    toonEl.textContent = zicht;
    invoer.value = "";
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }
  function keur() {
    if (klaar) return;
    if (invoer.value.trim().toLowerCase() === woord.toLowerCase()) {
      score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; volgend();
    } else { klad.textContent = "Nog niet, het was " + woord + "."; volgend(); }
  }
  function einde() {
    klaar = true; scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: score / 10, gewonnen: true, detail: (score / 10) + " woorden aangevuld" });
  }
  knop.addEventListener("click", keur);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") keur(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
