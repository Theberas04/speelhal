// Anagramrace -- zoveel mogelijk anagrammen in één minuut.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["fietspad", "tuinhek", "bloempot", "waterkan", "schuurdeur", "zonnebloem", "kerststal", "wandelschoen", "molensteen", "vogelkooi", "paraplu", "schelpen", "kustlijn", "dijkhuis", "klompen", "stoeptegel", "regenjas", "theepot", "broodmes", "sleutelgat", "nachtlamp", "beukenlaan", "zeilboot", "windmolen", "speeltuin", "boekenkast", "regenboog", "kiezelsteen", "zandkasteel", "avontuur"];
  var TIJD = 60;
  var woord, gehusseld, score, klaar, tijd, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  invoer.placeholder = "typ het woord";

  function hussel(w) {
    var letters = w.split(""), uit;
    do { uit = letters.sort(function () { return Math.random() - 0.5; }).join(""); } while (uit === w);
    return uit;
  }

  function nieuw() {
    score = 0; tijd = TIJD; klaar = false;
    invoer.value = ""; invoer.disabled = false;
    volgend();
    teken();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      if (tijd <= 0) return einde();
      klad.textContent = "Nog " + tijd + " seconden -- score " + score;
    }, 1000);
    setTimeout(function () { invoer.focus(); }, 50);
  }

  function volgend() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    gehusseld = hussel(woord);
    invoer.value = "";
    teken();
  }

  function raad() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase();
    if (w === woord) {
      score += woord.length * 5;
      Speelhal.bezig(score);
      klad.textContent = "Goed! Score " + score;
      volgend();
    } else {
      invoer.value = "";
      klad.textContent = "Nog niet...";
    }
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    invoer.disabled = true;
    klad.textContent = "Tijd! Score " + score + ".";
    Speelhal.klaar({ score: score, tijdMs: TIJD * 1000, gewonnen: score > 0, detail: score + " punten" });
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var letters = document.createElement("div");
    letters.style.cssText = "font:700 2rem system-ui;letter-spacing:.3rem;text-transform:uppercase";
    letters.textContent = gehusseld;
    scherm.appendChild(letters);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje";
    knop.textContent = "Raden";
    knop.disabled = klaar;
    knop.addEventListener("click", raad);
    scherm.appendChild(knop);
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
