// Rekenen met min (groep 8): tien sommen, zoveel mogelijk goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10, OP = "-";
  var score = 0, goed = 0, ronde = 0, a = 0, b = 0, klaar = false;

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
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
  var meld = document.createElement("p");
  meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  function maakSom() {
    a = 1000 + Math.floor(Math.random() * 9000); b = 100 + Math.floor(Math.random() * Math.floor(a * 1.4));
  }
  function juist() { return OP === "*" ? a * b : OP === "+" ? a + b : a - b; }
  function toon() {
    kop.textContent = "Som " + (ronde + 1) + " van " + AANTAL + " -- score " + score;
    som.textContent = a + " " + OP + " " + b + " = ?";
    invoer.value = ""; invoer.focus();
  }
  function keur() {
    if (klaar) return;
    var ant = parseInt(invoer.value, 10);
    if (ant === juist()) { score += 10; goed++; meld.textContent = "Goed!"; meld.style.color = "#0f9d58"; }
    else { meld.textContent = "Helaas, het antwoord is " + juist() + "."; meld.style.color = "#c0272d"; }
    Speelhal.bezig(score);
    ronde++;
    if (ronde >= AANTAL) return stop();
    maakSom(); toon();
  }
  function stop() {
    klaar = true;
    kop.textContent = "Klaar: " + goed + " van " + AANTAL + " goed.";
    Speelhal.klaar({ score: score, zetten: AANTAL, gewonnen: goed >= AANTAL / 2,
      detail: goed + " van " + AANTAL + " goed" });
  }
  function nieuw() {
    score = 0; goed = 0; ronde = 0; klaar = false;
    meld.textContent = "";
    Speelhal.bezig(0);
    maakSom(); toon();
  }
  knop.addEventListener("click", keur);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") keur(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
