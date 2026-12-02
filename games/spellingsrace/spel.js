// Spellingsrace: typ de woorden foutloos zo snel als kan.
// Elk woord verschijnt groot in beeld; typ het over en druk op Enter.
// Hoe meer woorden je goed typt voor de tijd om is, hoe hoger de score.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  // Een lijst met woorden waarop vaak spelfouten worden gemaakt.
  var WOORDEN = ["fiets", "school", "morgen", "vriend", "gezellig", "koningin", "verrassing", "bibliotheek", "chocolade", "onmiddellijk", "cadeau", "nieuwsgierig"];
  var TIJD = 45;
  var goed, fout, klaar, resterend, timer, huidig;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:460px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var klokVak = document.createElement("p");
  klokVak.style.cssText = "margin:0;font-weight:700;";
  kader.appendChild(klokVak);
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "margin:0;font-size:1.8rem;font-weight:700;letter-spacing:.05em;";
  kader.appendChild(woordvak);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:inherit;font-size:1.1rem;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:9px;width:80%;text-align:center;";
  kader.appendChild(invoer);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  // Kies steeds een nieuw willekeurig woord en zet de cursor in het invoerveld.
  function kiesWoord() { huidig = WOORDEN[Math.floor(Math.random() * WOORDEN.length)]; woordvak.textContent = huidig; invoer.value = ""; invoer.focus(); }
  // Vergelijk wat de speler typte met het getoonde woord.
  function controleer() {
    if (klaar || !huidig) return;
    if (invoer.value.trim().toLowerCase() === huidig.toLowerCase()) { goed++; tussen.textContent = "Goed!"; }
    else { fout++; tussen.textContent = "Fout, het was '" + huidig + "'."; }
    Speelhal.bezig(goed);
    kiesWoord();
  }
  function nieuw() {
    goed = 0; fout = 0; klaar = false; resterend = TIJD; huidig = null;
    if (timer) clearInterval(timer);
    klokVak.textContent = "Tijd: " + resterend + " s";
    tussen.textContent = "";
    Speelhal.bezig(0); kiesWoord();
    timer = setInterval(function () {
      if (klaar) return;
      resterend--; klokVak.textContent = "Tijd: " + resterend + " s";
      if (resterend <= 0) einde();
    }, 1000);
  }
  function einde() {
    klaar = true; clearInterval(timer);
    woordvak.textContent = "Klaar!";
    tussen.textContent = goed + " goed en " + fout + " fout.";
    Speelhal.klaar({ score: goed, tijdMs: TIJD * 1000, zetten: goed + fout, gewonnen: goed > fout, detail: goed + " woorden goed" });
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });

  window.spelOpnieuw = nieuw; nieuw();
})();