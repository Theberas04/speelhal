// Sneltypen: typ de woorden zo snel en netjes als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appel", "tafel", "fiets", "water", "brood", "tuin", "kaas", "fietsbel", "vrolijk", "sleutel",
    "kabouter", "windmolen", "papegaai", "sneeuwpop", "zeepaardje", "vogelhuisje", "speeltuin", "snoepje", "trommel", "verrassing"];
  var woord, invoer, score, goed, fout, tijd, klaar, loop, begin;

  var tonen = document.createElement("p");
  tonen.style.cssText = "font-size:1.6rem;font-weight:700;letter-spacing:1px;margin:.2rem;";
  vlak.appendChild(tonen);
  invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.2rem;padding:.5rem .7rem;border:1px solid #cbd2df;border-radius:10px;text-align:center;";
  vlak.appendChild(invoer);
  var stand = document.createElement("p");
  stand.className = "klad";
  vlak.appendChild(stand);

  function nieuw() {
    score = 0; goed = 0; fout = 0; tijd = 60000; klaar = false;
    kiesWoord();
    invoer.value = ""; invoer.disabled = false; invoer.focus();
    begin = performance.now();
    Speelhal.bezig(0);
    stand.textContent = "Typ het woord en druk op Enter.";
    clearInterval(loop);
    loop = setInterval(function () {
      if (klaar) return;
      tijd -= 100;
      if (tijd <= 0) { tijd = 0; einde(); return; }
      teken();
    }, 100);
    teken();
  }
  function kiesWoord() { woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)]; tonen.textContent = woord; }
  function teken() { stand.textContent = "Score " + score + "   Goed " + goed + "   Fout " + fout + "   Tijd " + Math.ceil(tijd / 1000) + "s"; }
  function einde() {
    klaar = true; clearInterval(loop); invoer.disabled = true;
    Speelhal.klaar({ score: score, tijdMs: 60000, gewonnen: score >= 100, detail: goed + " woorden goed" });
  }
  function keur() {
    if (klaar) return;
    if (invoer.value.trim().toLowerCase() === woord) { score += woord.length * 2 + 5; goed++; Speelhal.bezig(score); }
    else { fout++; score = Math.max(0, score - 5); }
    invoer.value = "";
    kiesWoord(); teken();
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); keur(); } });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
