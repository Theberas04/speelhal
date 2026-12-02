// Woorden aanvullen: vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["RAKET", "KOMEET", "PLANEET", "ASTRONAUT", "NEVEL", "KRATER", "MELKWEG", "TELESCOOP"];
  var kop = document.createElement("p"); kop.className = "klad";
  var toonvak = document.createElement("p"); toonvak.style.cssText = "font-size:1.5rem;font-weight:700;letter-spacing:.2rem;text-align:center;";
  var invoer = document.createElement("input"); invoer.type = "text"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.2rem;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:9px;text-align:center;text-transform:uppercase;";
  var ok = document.createElement("button"); ok.type = "button"; ok.className = "knopje klein"; ok.textContent = "Klaar";
  vlak.appendChild(kop); vlak.appendChild(toonvak); vlak.appendChild(invoer); vlak.appendChild(ok);
  var lijst, index, score, begin, klaar, huidig;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() { lijst = shuffle(WOORDEN).slice(0, 8); index = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); stap(); }
  function stap() {
    if (index >= lijst.length) return eindig();
    huidig = lijst[index];
    var n = huidig.length, gaten = {};
    var aantal = Math.min(2, Math.max(1, Math.floor(n / 4)));
    while (Object.keys(gaten).length < aantal) gaten[Math.floor(Math.random() * n)] = true;
    var zicht = "";
    for (var i = 0; i < n; i++) zicht += (gaten[i] ? "_" : huidig.charAt(i)) + " ";
    toonvak.textContent = zicht;
    kop.textContent = "Typ het hele woord. (" + (index + 1) + "/" + lijst.length + ")";
    invoer.value = "";
  }
  function check() {
    if (klaar) return;
    if (invoer.value.trim().toUpperCase() === huidig) { score += 10; Speelhal.bezig(score); index++; stap(); }
    else { invoer.value = ""; }
  }
  ok.addEventListener("click", check);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "woorden aangevuld" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
