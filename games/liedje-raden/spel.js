// Liedje raden: raad het liedje aan de eerste letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    { vraag: "Welk liedje past bij: H B V H?", opties: ["Het is een nacht", "Het dondert en het bliksemt", "Bloed, zweet en tranen", "Ik heb je lief"], goed: 0 },
    { vraag: "Welk liedje past bij: V M M?", opties: ["Vlieg met me mee", "Vriendschap", "Vader Jacob", "Voetbal is oorlog"], goed: 0 },
    { vraag: "Welk liedje past bij: D W V?", opties: ["De waarheid", "Dansen in het donker", "Door de wind", "Dragostea din tei"], goed: 0 },
    { vraag: "Welk liedje past bij: Z I Z?", opties: ["Zij is zo", "Zeg maar niets", "Zonder jou", "Zachtjes"], goed: 0 },
    { vraag: "Welk liedje past bij: A D M K?", opties: ["Als de morgen komt", "Alleen met jou", "Alles is liefde", "Aan de andere kant"], goed: 0 },
    { vraag: "Welk liedje past bij: K I M O?", opties: ["Kijk in mijn ogen", "Koningen", "Koud", "Klein gebed"], goed: 0 },
    { vraag: "Welk liedje past bij: P D D?", opties: ["Pluk de dag", "Papieren vliegtuig", "Parijs", "Prachtig"], goed: 0 },
    { vraag: "Welk liedje past bij: O D G?", opties: ["Over de grens", "Onderweg", "Oneindig", "Openbaar vervoer"], goed: 0 },
  ];
  var reeks, beurt, goed, klaar, begin, bezig;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:560px;width:100%;display:flex;flex-direction:column;gap:.8rem;";
  vlak.appendChild(kader);
  var kop = document.createElement("p");
  kop.style.cssText = "font-weight:700;margin:0;text-align:center;font-size:1.3rem;letter-spacing:.12em;";
  kader.appendChild(kop);
  var sub = document.createElement("p");
  sub.className = "klad"; sub.style.margin = "0"; sub.textContent = "Welk liedje hoort bij deze beginletters?";
  kader.appendChild(sub);
  var opties = document.createElement("div");
  opties.className = "grid"; opties.style.gridTemplateColumns = "1fr 1fr";
  kader.appendChild(opties);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0";
  kader.appendChild(tussen);

  function schud(a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }

  function nieuw() {
    var alle = schud(VRAGEN.slice());
    reeks = alle.slice(0, Math.min(8, alle.length)).map(function (v) {
      var ord = v.opties.map(function (_, i) { return i; }); schud(ord);
      return { vraag: v.vraag, opties: v.opties, goed: v.goed, ord: ord };
    });
    beurt = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (beurt >= reeks.length) return einde();
    var v = reeks[beurt];
    kop.textContent = v.vraag;
    tussen.textContent = "Vraag " + (beurt + 1) + " van " + reeks.length + ", goed: " + goed;
    opties.innerHTML = "";
    v.ord.forEach(function (orig) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.textContent = v.opties[orig];
      knop.style.cssText = "aspect-ratio:auto;padding:.55rem .7rem;min-height:44px;";
      knop.addEventListener("click", function () { kies(orig, knop); });
      opties.appendChild(knop);
    });
  }
  function kies(orig, knop) {
    if (klaar || bezig) return;
    bezig = true;
    var v = reeks[beurt];
    if (orig === v.goed) { goed++; knop.style.background = "#d7f5e3"; knop.style.borderColor = "#0f9d58"; }
    else {
      knop.style.background = "#fde2e2"; knop.style.borderColor = "#c0272d";
      var g = opties.children[v.ord.indexOf(v.goed)];
      if (g) { g.style.background = "#d7f5e3"; g.style.borderColor = "#0f9d58"; }
    }
    tussen.textContent = (orig === v.goed ? "Goed!" : "Het juiste antwoord is " + v.opties[v.goed] + ".") + " Goed: " + goed;
    Speelhal.bezig(goed * 100);
    beurt++;
    setTimeout(function () { bezig = false; toon(); }, 900);
  }
  function einde() {
    klaar = true;
    var gewonnen = goed >= Math.ceil(reeks.length * 0.6);
    kop.textContent = "Klaar";
    tussen.textContent = goed + " van " + reeks.length + " goed.";
    Speelhal.klaar({ score: goed * 100, tijdMs: Date.now() - begin, zetten: reeks.length, gewonnen: gewonnen, detail: goed + " van " + reeks.length + " goed" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();