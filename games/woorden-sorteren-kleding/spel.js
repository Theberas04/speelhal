// Woorden sorteren: kleding -- bij welke groep hoort dit kledingstuk?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = ["bovenstuk", "onderstuk", "schoeisel", "accessoire"];
  var WOORDEN = { trui: "bovenstuk", hemd: "bovenstuk", blouse: "bovenstuk", overhemd: "bovenstuk",
    vest: "bovenstuk", jas: "bovenstuk", broek: "onderstuk", rok: "onderstuk", jurk: "onderstuk", short: "onderstuk",
    schoen: "schoeisel", laars: "schoeisel", sandaal: "schoeisel", sok: "schoeisel",
    muts: "accessoire", sjaal: "accessoire", riem: "accessoire", handschoen: "accessoire", das: "accessoire", pet: "accessoire" };
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var woordEl, knopEl, ronde, huidig, score, goed, klaar, start, aantal;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    score = 0; goed = 0; klaar = false; start = Date.now(); aantal = 0;
    ronde = schud(Object.keys(WOORDEN)).slice(0, 10);
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    woordEl = document.createElement("div");
    woordEl.style.cssText = "font:700 1.9rem system-ui;text-transform:capitalize;text-align:center;min-height:2.6rem;color:#2563eb";
    knopEl = document.createElement("div"); knopEl.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%";
    kader.appendChild(woordEl); kader.appendChild(knopEl);
    GROEPEN.forEach(function (g) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = g;
      b.style.cssText += ";min-height:3rem;font-size:1.05rem";
      b.addEventListener("click", function () { kies(g); });
      knopEl.appendChild(b);
    });
    volgend();
  }
  function volgend() {
    if (!ronde.length) return einde();
    huidig = ronde.shift(); woordEl.textContent = huidig;
    klad.textContent = "Bij welke groep hoort dit?";
  }
  function kies(g) {
    if (klaar) return;
    aantal++;
    if (WOORDEN[huidig] === g) { score += 10; goed++; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else klad.textContent = "Helaas, dat is een " + WOORDEN[huidig] + ".";
    volgend();
  }
  function einde() {
    klaar = true; kader.innerHTML = ""; klad.textContent = "Klaar: " + goed + " van " + aantal + " goed.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: aantal, gewonnen: goed >= 6, detail: goed + " woorden goed gesorteerd" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();