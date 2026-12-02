// Woorden aanvullen: typ de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["DRAAK", "PRINSES", "KASTEEL", "KROON", "SPIEGEL", "POMPOEN", "KOETS", "DWERG"];
  var woord, score, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var vak = document.createElement("div");
  vak.style.cssText = "font:700 1.9rem system-ui;letter-spacing:.35rem;min-height:2.2rem";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.placeholder = "typ het hele woord";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  var klad = document.createElement("p"); klad.className = "klad";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "In elk woord ontbreken een paar letters. Typ het hele woord.";
  scherm.appendChild(uitleg); scherm.appendChild(vak); scherm.appendChild(invoer); scherm.appendChild(klad);

  function toon(w) {
    var uit = "";
    for (var i = 0; i < w.length; i++) uit += (Math.random() < 0.45 && i > 0) ? "_" : w[i];
    if (uit.replace(/_/g, "") === w) uit = "_" + w.slice(1);
    return uit;
  }

  function nieuw() {
    score = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); volgend();
  }

  function volgend() {
    if (!WOORDEN.length) return einde();
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    invoer.value = "";
    vak.textContent = toon(woord);
    klad.textContent = "Vul de ontbrekende letters aan.";
    try { invoer.focus(); } catch (e) {}
  }

  function raad() {
    if (klaar) return;
    var v = invoer.value.trim().toUpperCase();
    if (!v) return;
    if (v === woord) { score += 10; Speelhal.bezig(score); volgend(); }
    else { invoer.value = ""; klad.textContent = "Nog niet — probeer opnieuw."; }
    if (score >= 100) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, gewonnen: score > 0,
      detail: score + " punten" });
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();