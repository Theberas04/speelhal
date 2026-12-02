// Verleden tijd: zet het werkwoord in de verleden tijd.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [
    { vraag: "Verleden tijd van \"lopen\"", antwoord: "liep" },
    { vraag: "Verleden tijd van \"spelen\"", antwoord: "speelde" },
    { vraag: "Verleden tijd van \"werken\"", antwoord: "werkte" },
    { vraag: "Verleden tijd van \"zingen\"", antwoord: "zong" },
    { vraag: "Verleden tijd van \"eten\"", antwoord: "at" },
    { vraag: "Verleden tijd van \"fietsen\"", antwoord: "fietste" },
    { vraag: "Verleden tijd van \"drinken\"", antwoord: "dronk" },
    { vraag: "Verleden tijd van \"maken\"", antwoord: "maakte" },
    { vraag: "Verleden tijd van \"gaan\"", antwoord: "ging" },
    { vraag: "Verleden tijd van \"kopen\"", antwoord: "kocht" },
  ];
  var reeks, beurt, goed, klaar, begin, bezig;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:480px;width:100%;display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(kader);
  var kop = document.createElement("p");
  kop.style.cssText = "font-weight:600;margin:0;text-align:center;font-size:1.15rem;";
  kader.appendChild(kop);
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:.5rem;width:100%;justify-content:center;";
  kader.appendChild(rij);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:inherit;padding:.5rem .6rem;border:1px solid #e6e8f0;border-radius:9px;flex:1;max-width:230px;";
  rij.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  knop.style.cssText = "aspect-ratio:auto;padding:.5rem .9rem;";
  rij.appendChild(knop);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em"; tussen.style.textAlign = "center";
  kader.appendChild(tussen);
  function schud(a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function nieuw() {
    reeks = schud(ITEMS.slice()).slice(0, 8);
    beurt = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (beurt >= reeks.length) return einde();
    kop.textContent = reeks[beurt].vraag;
    invoer.value = ""; invoer.disabled = false; invoer.focus();
    tussen.textContent = "Vraag " + (beurt + 1) + " van " + reeks.length + ", goed: " + goed;
  }
  function controleer() {
    if (klaar || bezig) return;
    bezig = true;
    var g = invoer.value.trim().toLowerCase();
    var juist = reeks[beurt].antwoord.toLowerCase();
    if (g === juist) { goed++; tussen.textContent = "Goed!"; }
    else tussen.textContent = "Helaas, het juiste antwoord is '" + reeks[beurt].antwoord + "'.";
    Speelhal.bezig(goed * 100);
    beurt++;
    setTimeout(function () { bezig = false; toon(); }, 950);
  }
  function einde() {
    klaar = true;
    invoer.disabled = true; knop.disabled = true;
    var gewonnen = goed >= Math.ceil(reeks.length * 0.6);
    tussen.textContent = goed + " van " + reeks.length + " goed.";
    Speelhal.klaar({ score: goed * 100, tijdMs: Date.now() - begin, zetten: reeks.length, gewonnen: gewonnen, detail: goed + " van " + reeks.length + " goed" });
  }
  knop.addEventListener("click", controleer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
  window.spelOpnieuw = nieuw; nieuw();
})();