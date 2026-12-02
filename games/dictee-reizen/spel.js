// Dictee: bekijk het woord even en schrijf het daarna over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["KOFFER", "PASPOORT", "VAKANTIE", "STRAND", "BERG", "HOTEL", "TREIN", "BOOT", "TAXI", "ROUTE"];
  var woord, score, geprobeerd, klaar, getoond, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var vak = document.createElement("div");
  vak.style.cssText = "font:700 1.8rem system-ui;letter-spacing:.25rem;min-height:2.2rem";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.placeholder = "typ het woord";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  var klad = document.createElement("p"); klad.className = "klad";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Er verschijnt kort een woord in het vak. Schrijf het daarna goed over.";
  scherm.appendChild(uitleg); scherm.appendChild(vak); scherm.appendChild(invoer); scherm.appendChild(klad);

  function nieuw() {
    score = 0; geprobeerd = {}; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); volgend();
  }

  function volgend() {
    var rest = WOORDEN.filter(function (w) { return !geprobeerd[w]; });
    if (!rest.length) return einde();
    woord = rest[Math.floor(Math.random() * rest.length)];
    invoer.value = "";
    getoond = true;
    vak.textContent = woord;
    klad.textContent = "Onthoud het woord...";
    setTimeout(function () {
      if (klaar || !getoond) return;
      vak.textContent = "• • •";
      klad.textContent = "Typ nu het woord en druk op Enter.";
      try { invoer.focus(); } catch (e) {}
    }, 1500);
  }

  function raad() {
    if (klaar || !woord) return;
    var v = invoer.value.trim().toUpperCase();
    if (!v) return;
    geprobeerd[woord] = true;
    if (v === woord) { score += 10; Speelhal.bezig(score); }
    volgend();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: WOORDEN.length,
      gewonnen: score >= WOORDEN.length * 5, detail: score + " punten van " + WOORDEN.length * 10 });
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();