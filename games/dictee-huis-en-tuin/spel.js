// Dictee: hoor het woord en typ het goed over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["gordijn", "schutting", "tuinhek", "bloempot", "dakgoot", "bezem", "grasmaaier", "deurmat", "schommel", "vensterbank"];
  var volgorde = [], nr = 0, goed = 0, klaar = false;
  var kop = document.createElement("p"); kop.className = "vraag";
  var hint = document.createElement("p"); hint.className = "klad";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:center;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.3rem;padding:12px 14px;width:200px;border:1px solid #cbd2e0;border-radius:10px;text-align:center;";
  var herhaal = document.createElement("button"); herhaal.type = "button"; herhaal.className = "knopje"; herhaal.textContent = "Herhaal";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje"; knop.textContent = "Klaar";
  rij.appendChild(herhaal); rij.appendChild(invoer); rij.appendChild(knop);
  vlak.appendChild(kop); vlak.appendChild(hint); vlak.appendChild(rij);

  function spreek(w) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(w);
      u.lang = "nl-NL"; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* stil blijven als spreken niet lukt */ }
  }
  function schud(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function nieuw() { volgorde = schud(WOORDEN); nr = 0; goed = 0; klaar = false; Speelhal.bezig(0); ronde(); }
  function ronde() {
    if (nr >= volgorde.length) return einde();
    kop.textContent = "Typ het woord dat je hoort (" + (nr + 1) + " van " + volgorde.length + ").";
    hint.textContent = "Tip: het eerste woord begint met de letter " + volgorde[nr][0] + ".";
    invoer.value = ""; invoer.focus();
    spreek(volgorde[nr]);
  }
  function check() {
    if (klaar) return;
    var w = String(invoer.value).trim().toLowerCase();
    if (w === volgorde[nr]) goed++;
    else hint.textContent = "Het was: " + volgorde[nr] + ".";
    nr++; Speelhal.bezig(goed * 10);
    ronde();
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  herhaal.addEventListener("click", function () { if (nr < volgorde.length) spreek(volgorde[nr]); });
  knop.addEventListener("click", check);
  function einde() { klaar = true; Speelhal.klaar({ score: goed * 10, zetten: volgorde.length, gewonnen: goed >= 7,
    detail: goed + " van " + volgorde.length + " woorden goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
