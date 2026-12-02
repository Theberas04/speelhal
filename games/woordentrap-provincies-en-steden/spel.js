// Woordentrap: provincies en steden. Noem woorden die steeds een letter langer worden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TRAP = {"3": ["urk", "ede"], "4": ["edam"], "5": ["gouda", "breda", "delft", "assen", "hoorn"], "6": ["leiden", "zwolle", "arnhem", "tilburg"], "7": ["alkmaar", "haarlem", "brabant", "limburg", "drenthe"], "8": ["nijmegen", "volendam"], "9": ["rotterdam", "eindhoven", "amsterdam", "groningen", "flevoland"], "10": ["maastricht", "leeuwarden", "gelderland", "overijssel"], "11": ["middelburg"]};
  var MATEN = Object.keys(TRAP).map(Number).sort(function (a, b) { return a - b; });
  var score = 0, niveau = 0, klaar = false, begin = 0, fout = false;
  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px;width:100%;";
  vlak.appendChild(doos);
  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font-size:1.4rem;font-weight:700;text-align:center;margin:0;";
  doos.appendChild(vraagEl);
  var rij = document.createElement("div"); rij.style.cssText = "display:flex;gap:10px;width:100%;";
  doos.appendChild(rij);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "none"; invoer.autocomplete = "off"; invoer.spellcheck = false;
  invoer.style.cssText = "flex:1;min-width:0;padding:14px;font-size:1.1rem;border:2px solid #cbd5e1;border-radius:10px;";
  rij.appendChild(invoer);
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje"; knop.textContent = "Antwoord";
  knop.style.padding = "14px 16px"; rij.appendChild(knop);
  var melding = document.createElement("p"); melding.style.cssText = "font-weight:700;min-height:24px;text-align:center;";
  doos.appendChild(melding);
  var voet = document.createElement("p"); voet.className = "klein"; voet.style.textAlign = "center"; doos.appendChild(voet);

  function schoon(s) { return (s || "").toLowerCase().trim(); }
  function lengte() { return MATEN[niveau]; }
  function toon() {
    if (klaar) return;
    vraagEl.textContent = "Noem een woord uit " + "provincies en steden" + " met " + lengte() + " letters.";
    invoer.value = ""; melding.textContent = "";
    voet.textContent = "Goed: " + niveau + " van " + MATEN.length + "   -   Score: " + score;
    invoer.focus();
  }
  function antwoord() {
    if (klaar) return;
    var tekst = schoon(invoer.value);
    if (!tekst || tekst.length !== lengte()) { melding.textContent = "Dat is geen woord van " + lengte() + " letters."; melding.style.color = "#dc2626"; return; }
    if ((TRAP["" + lengte()] || []).indexOf(tekst) < 0) { melding.textContent = "Dat woord ken ik hier niet. Probeer een ander."; melding.style.color = "#dc2626"; return; }
    score += lengte() * 5; niveau++; Speelhal.bezig(score);
    melding.textContent = "Goed!"; melding.style.color = "#16a34a";
    if (niveau >= MATEN.length) return einde(true);
    toon();
  }
  function einde(gewonnen) {
    if (klaar) return;
    klaar = true;
    melding.textContent = gewonnen ? "De trap is helemaal gelukt!" : "Helaas, de trap stopt hier.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: niveau, gewonnen: gewonnen, detail: niveau + " treden beklommen" });
  }
  function nieuw() { score = 0; niveau = 0; klaar = false; fout = false; begin = Date.now(); Speelhal.bezig(0); toon(); }
  knop.addEventListener("click", antwoord);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") antwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
