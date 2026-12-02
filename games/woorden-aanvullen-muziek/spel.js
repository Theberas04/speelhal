// Woorden aanvullen: muziek. Vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["VIOLEN", "PIANO", "GITAAR", "TROMPET", "KLARINET", "SAXOFOON",
    "TRIANGEL", "DIRIGENT", "CYMBALEN", "NOTENBALK"];
  var RONDEN = 6;
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var patroon = document.createElement("p");
  patroon.style.cssText = "font:700 2rem system-ui;letter-spacing:.25em;text-align:center;min-height:2.4rem";
  vlak.appendChild(patroon);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.3rem;text-align:center;padding:.5rem;width:min(320px,80vw);" +
    "border:2px solid #c9cdd6;border-radius:10px;text-transform:uppercase";
  vlak.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje"; knop.textContent = "Klaar";
  knop.style.cssText = "margin-top:.5rem"; vlak.appendChild(knop);
  var meld = document.createElement("p"); meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  var woorden, ronde, goed, klaar, start, klokLoop, huidig;

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function maakPatroon(w) {
    var letters = w.split(""), toon = letters.slice();
    var aantal = Math.max(1, Math.floor(w.length / 2));
    var plekken = [];
    for (var i = 0; i < w.length; i++) plekken.push(i);
    plekken = schud(plekken).slice(0, aantal);
    plekken.forEach(function (p) { toon[p] = "_"; });
    return toon.join(" ");
  }
  function volgende() {
    if (ronde >= RONDEN) return stop();
    huidig = woorden[ronde];
    patroon.textContent = maakPatroon(huidig);
    invoer.value = ""; invoer.focus();
    tel();
  }
  function tel() {
    var s = Math.round((Date.now() - start) / 1000);
    kop.textContent = "Woord " + (ronde + 1) + " van " + RONDEN + " -- tijd " + s + " s";
  }
  function keur() {
    if (klaar) return;
    var ant = invoer.value.toUpperCase().replace(/[^A-Z]/g, "");
    if (ant === huidig) { goed++; meld.textContent = "Goed!"; meld.style.color = "#0f9d58"; }
    else { meld.textContent = "Helaas, het was " + huidig + "."; meld.style.color = "#c0272d"; }
    Speelhal.bezig(goed);
    ronde++; volgende();
  }
  function stop() {
    klaar = true; clearInterval(klokLoop);
    var ms = Date.now() - start;
    kop.textContent = "Klaar in " + Math.round(ms / 1000) + " s (" + goed + " van " + RONDEN + " goed).";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: RONDEN,
      gewonnen: goed >= RONDEN / 2, detail: goed + " van " + RONDEN + " goed in " + Math.round(ms / 1000) + " s" });
  }
  function nieuw() {
    woorden = schud(WOORDEN.slice()).slice(0, RONDEN);
    ronde = 0; goed = 0; klaar = false; start = Date.now(); meld.textContent = "";
    Speelhal.bezig(0); volgende();
    clearInterval(klokLoop); klokLoop = setInterval(function () { if (!klaar) tel(); }, 1000);
  }
  knop.addEventListener("click", keur);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") keur(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
