// Pim-pam-pet: bedenk snel een woord bij een letter en een onderwerp.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LETTERS = "ABCDEFGHIJKLMNOPRSTVW".split("");
  var ONDERWERPEN = ["een dier", "een land", "een beroep", "een kleur", "een meisjesnaam",
    "een jongensnaam", "een muziekinstrument", "een sport", "iets in de keuken", "een bloem"];
  var MAX = 8;
  var ronde, letter, onderwerp, score, klaar, log;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:240px";
  invoer.placeholder = "jouw woord";

  function nieuw() { ronde = 0; score = 0; klaar = false; log = []; Speelhal.bezig(0); volgende(); }
  function volgende() {
    if (ronde >= MAX) return einde();
    ronde++;
    letter = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    onderwerp = ONDERWERPEN[Math.floor(Math.random() * ONDERWERPEN.length)];
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Ronde " + ronde + " van " + MAX + ". Bedenk iets met de letter " + letter + ".";
    teken();
    setTimeout(function () { invoer.focus(); }, 40);
  }
  function woord() {
    if (klaar) return;
    var g = invoer.value.trim().toLowerCase();
    if (g.length < 3) { klad.textContent = "Typ minstens drie letters."; return; }
    if (g[0].toUpperCase() !== letter) { klad.textContent = "Het woord moet met de " + letter + " beginnen."; return; }
    score += g.length * 5;
    log.unshift(letter + " \u2013 " + onderwerp + " \u2013 " + g + " (+" + g.length * 5 + ")");
    Speelhal.bezig(score);
    volgende();
  }
  function einde() {
    klaar = true; invoer.disabled = true;
    teken();
    klad.textContent = "Klaar! Je scoorde " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: MAX, gewonnen: score > 0, detail: score + " punten in " + MAX + " rondes" });
  }
  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font:700 1.6rem system-ui;letter-spacing:.1rem";
    kop.textContent = letter + "  \u2013  " + onderwerp;
    scherm.appendChild(kop);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.type = "button"; knop.className = "knopje"; knop.textContent = "Klaar";
    knop.disabled = klaar; knop.addEventListener("click", woord);
    scherm.appendChild(knop);
    if (log.length) {
      var lijst = document.createElement("div");
      lijst.style.cssText = "font:600 .9rem system-ui;color:#6b7280;white-space:pre-line;text-align:left";
      lijst.textContent = log.slice(0, 6).join("\n");
      scherm.appendChild(lijst);
    }
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") woord(); });
  window.spelOpnieuw = nieuw; nieuw();
})();