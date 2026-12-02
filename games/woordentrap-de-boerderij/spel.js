// Woordentrap Woordentrap: de boerderij: maak woorden die steeds een letter langer worden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TRAP = {"4": ["BOER", "KALF", "GEIT", "EEND", "GANS", "STRO", "HOOI", "MELK", "STAL", "GRAS", "LAND", "MEST"], "5": ["WEIDE", "AKKER", "MOLEN", "PLOEG", "OOGST", "TARWE", "GRAAN", "KOREN", "EMMER", "LAARS", "STIER"], "6": ["SCHUUR", "VARKEN", "SCHAAP", "KONIJN", "VEULEN", "BOERIN", "KUIKEN"], "7": ["TRACTOR", "WEILAND", "PAARDEN"]};
  var LENGTES = Object.keys(TRAP).map(function (k) { return parseInt(k, 10); }).sort(function (a, b) { return a - b; });
  var niveau = 0, score = 0, klaar = false, begin = Date.now();
  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:520px;width:100%;";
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
  var voet = document.createElement("p"); voet.className = "klein"; voet.style.textAlign = "center";
  doos.appendChild(voet);

  function schoon(s) { return (s || "").toLowerCase().trim(); }
  function lengteNu() { return String(LENGTES[niveau]); }
  function toon() {
    if (klaar) return;
    if (niveau >= LENGTES.length) return einde(true);
    var n = LENGTES[niveau];
    vraagEl.textContent = "Noem een woord uit dit thema met " + n + " letters.";
    invoer.value = ""; melding.textContent = "";
    voet.textContent = "Goed: " + score + "   -   Trap " + (niveau + 1) + " van " + LENGTES.length;
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }
  function antwoord() {
    if (klaar) return;
    var tekst = schoon(invoer.value);
    if (!tekst) return;
    var lijst = TRAP[lengteNu()] || [];
    var juist = lijst.some(function (l) { return schoon(l) === tekst; });
    if (juist) {
      score++; Speelhal.bezig(score);
      melding.textContent = "Goed!"; melding.style.color = "#16a34a";
      niveau++;
      toon();
    } else {
      melding.textContent = "Dat is geen goed woord met " + LENGTES[niveau] + " letters.";
      melding.style.color = "#dc2626";
    }
  }
  function einde(gewonnen) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: score, gewonnen: gewonnen, detail: score + " treden beklommen" });
  }
  knop.addEventListener("click", antwoord);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") antwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();

  function nieuw() { niveau = 0; score = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); toon(); }
})();