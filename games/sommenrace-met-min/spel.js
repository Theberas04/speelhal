// Sommenrace met min: tien minsommen zo snel als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var score = 0, goed = 0, ronde = 0, a = 0, b = 0, klaar = false, start = Date.now(), klokLoop = null;

  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var som = document.createElement("div");
  som.style.cssText = "font:700 2.2rem system-ui;text-align:center;margin:.7rem 0;min-height:3rem";
  vlak.appendChild(som);
  var invoer = document.createElement("input");
  invoer.type = "number"; invoer.inputMode = "numeric"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.5rem;text-align:center;padding:.6rem;width:min(240px,70vw);" +
    "border:2px solid #c9cdd6;border-radius:12px";
  vlak.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje"; knop.textContent = "Klaar";
  knop.style.cssText = "margin-top:.6rem";
  vlak.appendChild(knop);
  var meld = document.createElement("p"); meld.className = "klad"; vlak.appendChild(meld);

  function maakSom() {
    a = 10 + Math.floor(Math.random() * 90); b = 1 + Math.floor(Math.random() * a);
  }
  function toon() {
    som.textContent = a + " - " + b + " = ?";
    invoer.value = ""; invoer.focus();
  }
  function tel() {
    var s = Math.round((Date.now() - start) / 1000);
    kop.textContent = "Som " + (ronde + 1) + " van " + AANTAL + " -- klok " + s + " s" + (goed ? " -- " + goed + " goed" : "");
  }
  function keur() {
    if (klaar) return;
    var ant = parseInt(invoer.value, 10);
    var juist = a - b;
    if (ant === juist) { goed++; score += 10; meld.textContent = "Goed!"; meld.style.color = "#0f9d58"; }
    else { meld.textContent = "Helaas, het antwoord is " + juist + "."; meld.style.color = "#c0272d"; }
    Speelhal.bezig(goed);
    ronde++;
    if (ronde >= AANTAL) return stop();
    maakSom(); toon(); tel();
  }
  function stop() {
    klaar = true;
    clearInterval(klokLoop);
    var ms = Date.now() - start;
    kop.textContent = "Klaar in " + Math.round(ms / 1000) + " s (" + goed + " van " + AANTAL + " goed).";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: AANTAL,
      gewonnen: goed >= AANTAL / 2, detail: goed + " van " + AANTAL + " goed in " + Math.round(ms / 1000) + " s" });
  }
  function nieuw() {
    score = 0; goed = 0; ronde = 0; klaar = false; start = Date.now();
    meld.textContent = "";
    Speelhal.bezig(0);
    maakSom(); toon(); tel();
    clearInterval(klokLoop);
    klokLoop = setInterval(tel, 500);
  }
  knop.addEventListener("click", keur);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") keur(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
