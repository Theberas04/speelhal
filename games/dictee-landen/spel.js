// Dictee: het woord licht even op. Schrijf het daarna goed over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["Nederland", "Brussel", "Portugal", "Zwitserland", "Denemarken", "Griekenland", "Oostenrijk", "IJsland", "Luxemburg", "Amsterdam"];
  var beginTijd, idx, score, afgelopen, wacht;
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var toonEl = document.createElement("div");
  toonEl.style.cssText = "font-size:2rem;font-weight:700;text-align:center;min-height:2.6em;color:#2563eb;margin:12px 0;letter-spacing:1px;";
  vlak.appendChild(toonEl);
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;";
  vlak.appendChild(rij);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off"; invoer.autocomplete = "off"; invoer.spellcheck = false;
  invoer.style.cssText = "font-size:1.3rem;padding:10px 14px;border-radius:10px;border:2px solid #cbd5e1;min-width:220px;";
  rij.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje"; knop.textContent = "Klaar";
  knop.style.cssText = "min-height:52px;font-size:1.1rem;font-weight:700;";
  rij.appendChild(knop);

  function spreek(w) {
    try {
      if (window.speechSynthesis) {
        var u = new SpeechSynthesisUtterance(w);
        u.lang = "nl-NL";
        window.speechSynthesis.speak(u);
      }
    } catch (e) { /* stil doorgaan */ }
  }
  function toon() {
    if (afgelopen) return;
    klad.textContent = "Woord " + (idx + 1) + " van " + WOORDEN.length + " -- het woord licht even op.";
    toonEl.textContent = WOORDEN[idx];
    toonEl.style.color = "#2563eb";
    invoer.value = ""; invoer.disabled = true; knop.disabled = true;
    spreek(WOORDEN[idx]);
    setTimeout(function () {
      if (afgelopen) return;
      toonEl.textContent = "...";
      toonEl.style.color = "#94a3b8";
      invoer.disabled = false; knop.disabled = false; invoer.focus();
    }, 1300);
  }
  function keur() {
    if (afgelopen || wacht || invoer.disabled) return;
    var goed = WOORDEN[idx];
    var antwoord = invoer.value.trim().toLowerCase();
    if (antwoord === goed.toLowerCase()) { score += 10; toonEl.textContent = "Goed!"; toonEl.style.color = "#0f9d58"; }
    else { toonEl.textContent = "Het was: " + goed; toonEl.style.color = "#c0272d"; }
    Speelhal.bezig(score);
    wacht = true;
    setTimeout(function () {
      wacht = false;
      if (afgelopen) return;
      idx += 1;
      if (idx >= WOORDEN.length) return einde();
      toon();
    }, 1200);
  }
  knop.addEventListener("click", keur);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") keur(); });
  function einde() {
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: WOORDEN.length, gewonnen: true,
      detail: (score / 10) + " van " + WOORDEN.length + " woorden goed" });
  }
  function nieuw() {
    idx = 0; score = 0; afgelopen = false; wacht = false; beginTijd = Date.now();
    Speelhal.bezig(0); toon();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
