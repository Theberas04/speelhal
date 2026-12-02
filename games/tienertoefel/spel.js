// Tienertoefel: raad het getal tussen 1 en 100 in tien beurten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAX = 10;
  var doel, beurten, klaar, begin;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:420px;width:100%;display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(kader);
  var kop = document.createElement("p");
  kop.style.cssText = "margin:0;text-align:center;font-weight:600;";
  kop.textContent = "Ik denk aan een getal tussen 1 en 100. Raad het in tien beurten.";
  kader.appendChild(kop);
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:.5rem;";
  kader.appendChild(rij);
  var invoer = document.createElement("input");
  invoer.type = "number"; invoer.min = 1; invoer.max = 100; invoer.inputMode = "numeric";
  invoer.style.cssText = "font:inherit;padding:.5rem .6rem;border:1px solid #e6e8f0;border-radius:9px;width:110px;text-align:center;";
  rij.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Raad";
  knop.style.cssText = "aspect-ratio:auto;padding:.5rem .9rem;";
  rij.appendChild(knop);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.textAlign = "center"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function nieuw() {
    doel = 1 + Math.floor(Math.random() * 100);
    beurten = 0; klaar = false; begin = Date.now();
    tussen.textContent = "Nog tien beurten.";
    invoer.value = ""; invoer.disabled = false; knop.disabled = false;
    Speelhal.bezig(0); invoer.focus();
  }
  function raad() {
    if (klaar) return;
    var g = parseInt(invoer.value, 10);
    if (!(g >= 1 && g <= 100)) { tussen.textContent = "Vul een getal tussen 1 en 100 in."; return; }
    beurten++;
    if (g === doel) { return einde(true); }
    var over = MAX - beurten;
    if (over <= 0) { return einde(false); }
    tussen.textContent = g + (g < doel ? " is te laag. " : " is te hoog. ") + "Nog " + over + " beurten.";
    Speelhal.bezig(over);
    invoer.value = ""; invoer.focus();
  }
  function einde(gewonnen) {
    klaar = true;
    invoer.disabled = true; knop.disabled = true;
    tussen.textContent = gewonnen ? "Geraden in " + beurten + " beurten!" : "Helaas, het getal was " + doel + ".";
    Speelhal.klaar({
      score: gewonnen ? beurten : MAX, tijdMs: Date.now() - begin, zetten: beurten,
      gewonnen: gewonnen, detail: gewonnen ? ("geraden in " + beurten + " beurten") : ("het getal was " + doel)
    });
  }
  knop.addEventListener("click", raad);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });

  window.spelOpnieuw = nieuw; nieuw();
})();