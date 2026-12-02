// Dictee: het woord is even te zien; schrijf het daarna goed over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["voetbal", "wedstrijd", "keeper", "scheidsrechter", "scorebord", "handschoen", "penalty", "kampioen", "tribune", "schaatsen"];
  var volgorde, score, goed, klaar, toonTijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocapitalize = "off";
  invoer.style.cssText = "font:700 1.3rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:220px";

  function nieuw() {
    volgorde = 0; score = 0; goed = 0; klaar = false;
    Speelhal.bezig(0);
    toon();
  }
  function toon() {
    if (volgorde >= WOORDEN.length) { einde(); return; }
    scherm.innerHTML = "";
    invoer.value = "";
    var w = document.createElement("div");
    w.style.cssText = "font:800 2rem system-ui;color:#2563eb";
    w.textContent = WOORDEN[volgorde];
    scherm.appendChild(w);
    klad.textContent = "Onthoud het woord...";
    toonTijd = setTimeout(function () {
      if (klaar) return;
      scherm.innerHTML = "";
      scherm.appendChild(invoer);
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein"; k.textContent = "Klaar";
      k.addEventListener("click", geef);
      scherm.appendChild(k);
      klad.textContent = "Schrijf het woord nu goed over.";
      invoer.focus();
    }, 1500);
  }
  function geef() {
    if (klaar) return;
    var inleg = invoer.value.trim().toLowerCase();
    if (inleg === WOORDEN[volgorde]) { goed++; score += 10; Speelhal.bezig(score); klad.textContent = "Goed overgeschreven!"; }
    else klad.textContent = "Het was: " + WOORDEN[volgorde] + ".";
    volgorde++;
    clearTimeout(toonTijd);
    setTimeout(function () { if (!klaar) toon(); }, 600);
  }
  function einde() {
    klaar = true;
    clearTimeout(toonTijd);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " van " + WOORDEN.length + " goed (" + score + " punten).";
    Speelhal.klaar({ score: score, gewonnen: goed >= WOORDEN.length / 2, detail: goed + " van " + WOORDEN.length + " goed" });
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geef(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();