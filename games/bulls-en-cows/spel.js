// Bulls en cows: raad de cijfercode met hints over juiste plekken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LENGTE = 4, MAX = 10;
  var code, beurten, klaar, begin;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:480px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var kop = document.createElement("p");
  kop.style.cssText = "margin:0;text-align:center;font-weight:600;";
  kop.textContent = "Raad de code van vier verschillende cijfers in tien beurten.";
  kader.appendChild(kop);
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:.5rem;";
  kader.appendChild(rij);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric"; invoer.maxLength = 4; invoer.placeholder = "1234";
  invoer.style.cssText = "font:inherit;font-size:1.3rem;letter-spacing:.3em;padding:.45rem .5rem;border:1px solid #e6e8f0;border-radius:9px;width:130px;text-align:center;";
  rij.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Raad";
  knop.style.cssText = "aspect-ratio:auto;padding:.5rem .9rem;";
  rij.appendChild(knop);
  var lijst = document.createElement("div");
  lijst.style.cssText = "width:100%;display:flex;flex-direction:column;gap:.3rem;font-variant-numeric:tabular-nums;";
  kader.appendChild(lijst);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function maakCode() {
    var cijfers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (var i = cijfers.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = cijfers[i]; cijfers[i] = cijfers[j]; cijfers[j] = t; }
    return cijfers.slice(0, LENGTE);
  }
  function nieuw() {
    code = maakCode();
    beurten = 0; klaar = false; begin = Date.now();
    lijst.innerHTML = ""; invoer.value = ""; invoer.disabled = false; knop.disabled = false;
    tussen.textContent = "Nog tien beurten.";
    Speelhal.bezig(0); invoer.focus();
  }
  function raad() {
    if (klaar) return;
    var tekst = (invoer.value || "").replace(/[^0-9]/g, "");
    if (tekst.length !== LENGTE) { tussen.textContent = "Vul precies vier cijfers in."; return; }
    var gok = tekst.split("").map(Number);
    beurten++;
    var stieren = 0, koeien = 0;
    for (var i = 0; i < LENGTE; i++) {
      if (gok[i] === code[i]) stieren++;
      else if (code.indexOf(gok[i]) >= 0) koeien++;
    }
    var regel = document.createElement("div");
    regel.style.cssText = "display:flex;justify-content:space-between;background:#f1f2f7;border-radius:8px;padding:.35rem .6rem;";
    regel.innerHTML = "<b>" + tekst + "</b><span>" + stieren + " stieren, " + koeien + " koeien</span>";
    lijst.appendChild(regel);
    if (stieren === LENGTE) return einde(true);
    if (beurten >= MAX) return einde(false);
    tussen.textContent = "Nog " + (MAX - beurten) + " beurten.";
    Speelhal.bezig(MAX - beurten);
    invoer.value = ""; invoer.focus();
  }
  function einde(gewonnen) {
    klaar = true;
    invoer.disabled = true; knop.disabled = true;
    tussen.textContent = gewonnen ? "Gekraakt in " + beurten + " beurten!" : "Helaas, de code was " + code.join("");
    Speelhal.klaar({
      score: gewonnen ? beurten : MAX, tijdMs: Date.now() - begin, zetten: beurten,
      gewonnen: gewonnen, detail: gewonnen ? ("gekraakt in " + beurten + " beurten") : ("de code was " + code.join(""))
    });
  }
  knop.addEventListener("click", raad);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });

  window.spelOpnieuw = nieuw; nieuw();
})();