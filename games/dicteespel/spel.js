// Dicteespel: schrijf het woord over dat kort verschijnt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["school", "gezellig", "koningin", "verrassing", "bibliotheek", "chocolade", "onmiddellijk", "nieuwsgierig", "cadeau", "sprookje"];
  var reeks, beurt, goed, klaar, begin, bezig, timer;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:460px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "margin:0;font-size:1.8rem;font-weight:700;min-height:2.2rem;letter-spacing:.05em;";
  kader.appendChild(woordvak);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off"; invoer.autocomplete = "off"; invoer.disabled = true;
  invoer.style.cssText = "font:inherit;font-size:1.1rem;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:9px;width:80%;text-align:center;";
  kader.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  knop.style.cssText = "aspect-ratio:auto;padding:.5rem .9rem;";
  kader.appendChild(knop);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function schud(a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function nieuw() {
    reeks = schud(WOORDEN.slice()).slice(0, 8);
    beurt = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (beurt >= reeks.length) return einde();
    invoer.value = ""; invoer.disabled = true;
    tussen.textContent = "Kijk goed... (vraag " + (beurt + 1) + " van " + reeks.length + ", goed: " + goed + ")";
    woordvak.textContent = reeks[beurt];
    clearTimeout(timer);
    timer = setTimeout(function () {
      woordvak.textContent = "...";
      invoer.disabled = false; invoer.focus();
      tussen.textContent = "Schrijf het woord op dat je net zag.";
    }, 1300);
  }
  function controleer() {
    if (klaar || bezig || invoer.disabled) return;
    bezig = true;
    var g = invoer.value.trim().toLowerCase(), juist = reeks[beurt].toLowerCase();
    if (g === juist) { goed++; tussen.textContent = "Goed!"; }
    else { tussen.textContent = "Helaas, het was '" + reeks[beurt] + "'."; }
    Speelhal.bezig(goed * 100);
    beurt++;
    setTimeout(function () { bezig = false; toon(); }, 1100);
  }
  function einde() {
    klaar = true;
    var gewonnen = goed >= Math.ceil(reeks.length * 0.6);
    tussen.textContent = goed + " van " + reeks.length + " goed.";
    Speelhal.klaar({ score: goed * 100, tijdMs: Date.now() - begin, zetten: reeks.length, gewonnen: gewonnen, detail: goed + " van " + reeks.length + " goed" });
  }
  knop.addEventListener("click", controleer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
  window.spelOpnieuw = nieuw; nieuw();
})();