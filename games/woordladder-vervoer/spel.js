(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["BUS", "BAS", "BAK", "BEK", "BOS", "BIK", "BIJ", "BUI", "BOK", "BAAS", "BOOT", "BOT"];
  var START = "BUS", DOEL = "BAK";
  var huidig = START, zetten = 0, klaar = false, begintijd = 0;

  var kop = document.createElement("h2");
  kop.style.cssText = "letter-spacing:.3rem;font-size:1.8rem;margin:.3rem 0;text-align:center;";
  var klad = document.createElement("p");
  klad.className = "klad";
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.setAttribute("autocapitalize", "characters");
  invoer.setAttribute("autocomplete", "off");
  invoer.style.cssText = "font-size:1.3rem;padding:.5rem;border-radius:10px;border:1px solid #e6e8f0;text-align:center;text-transform:uppercase;max-width:220px;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein";
  knop.textContent = "Stap";
  knop.style.cssText = "font-size:1.05rem;min-height:48px;padding:.5rem 1.1rem;";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;margin:8px 0;";
  rij.appendChild(invoer);
  rij.appendChild(knop);
  var lijst = document.createElement("p");
  lijst.className = "klad";
  vlak.appendChild(kop);
  vlak.appendChild(rij);
  vlak.appendChild(klad);
  vlak.appendChild(lijst);

  function nieuw() {
    huidig = START; zetten = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    invoer.value = "";
    klad.textContent = "Verander steeds precies een letter. Van " + START + " naar " + DOEL + ".";
    lijst.textContent = "Bekende woorden: " + WOORDEN.join(", ");
    kop.textContent = huidig;
  }

  function stap() {
    if (klaar) return;
    var w = (invoer.value || "").trim().toUpperCase();
    if (w.length !== huidig.length || WOORDEN.indexOf(w) < 0) {
      klad.textContent = "Dat is geen bekend woord van dezelfde lengte.";
      return;
    }
    var verschillen = 0;
    for (var i = 0; i < w.length; i++) if (w[i] !== huidig[i]) verschillen++;
    if (verschillen !== 1) { klad.textContent = "Verander precies een letter."; return; }
    huidig = w;
    zetten++;
    invoer.value = "";
    kop.textContent = huidig;
    klad.textContent = "Goede stap! Zetten: " + zetten;
    if (huidig === DOEL) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({
      score: Math.max(0, 100 - zetten * 5), tijdMs: Date.now() - begintijd, zetten: zetten,
      gewonnen: true, detail: "van " + START + " naar " + DOEL + " in " + zetten + " zetten"
    });
  }

  knop.addEventListener("click", stap);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") stap(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
