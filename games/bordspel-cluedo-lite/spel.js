// Bordspel: cluedo-lite -- stel slimme vragen en vind de dader.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DADERS = ["de Kok", "de Butler", "de Tuinder", "de Kamenier"];
  var WAPENS = ["een touw", "een kaars", "een mes", "een sleutel"];
  var PLEKKEN = ["de keuken", "de bibliotheek", "de serre", "de zolder"];
  var waar, keuze, vragen, klaar, log;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function index(lijst, waarde) { return lijst.indexOf(waarde); }

  function nieuw() {
    waar = {
      dader: DADERS[Math.floor(Math.random() * DADERS.length)],
      wapen: WAPENS[Math.floor(Math.random() * WAPENS.length)],
      plek: PLEKKEN[Math.floor(Math.random() * PLEKKEN.length)]
    };
    keuze = [0, 0, 0];
    vragen = 0; klaar = false; log = [];
    klad.textContent = "Stel een vraag: hoeveel van je drie keuzes kloppen? Je hebt 6 vragen.";
    Speelhal.bezig(0);
    teken();
  }

  function vraag() {
    if (klaar) return;
    var goed = 0;
    if (DADERS[keuze[0]] === waar.dader) goed++;
    if (WAPENS[keuze[1]] === waar.wapen) goed++;
    if (PLEKKEN[keuze[2]] === waar.plek) goed++;
    vragen++;
    Speelhal.bezig(goed * 10);
    if (goed === 3) {
      klaar = true;
      log.push("Vraag " + vragen + ": alles goed!");
      klad.textContent = "Opgelost! Het was " + waar.dader + " met " + waar.wapen + " in " + waar.plek + ".";
      teken();
      Speelhal.klaar({ score: (7 - vragen) * 10, zetten: vragen, gewonnen: true, detail: "opgelost in " + vragen + " vragen" });
      return;
    }
    log.push("Vraag " + vragen + ": " + goed + " van 3 goed.");
    if (vragen >= 6) {
      klaar = true;
      klad.textContent = "Geen vragen meer. Het was " + waar.dader + " met " + waar.wapen + " in " + waar.plek + ".";
      teken();
      Speelhal.klaar({ score: 0, gewonnen: false, detail: "niet opgelost" });
      return;
    }
    teken();
  }

  function rij(titel, lijst, welke) {
    var blok = document.createElement("div");
    blok.style.cssText = "display:flex;flex-direction:column;gap:5px;width:100%";
    var kop = document.createElement("div");
    kop.style.cssText = "font:600 .95rem system-ui;color:#6b7280";
    kop.textContent = titel;
    blok.appendChild(kop);
    var knoppen = document.createElement("div");
    knoppen.style.cssText = "display:flex;flex-wrap:wrap;gap:6px";
    lijst.forEach(function (tekst, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.textContent = tekst;
      if (keuze[welke] === i) knop.style.background = "#c7d7ff";
      (function (idx) { knop.addEventListener("click", function () { if (!klaar) { keuze[welke] = idx; teken(); } }); })(i);
      knoppen.appendChild(knop);
    });
    blok.appendChild(knoppen);
    scherm.appendChild(blok);
  }

  function teken() {
    scherm.innerHTML = "";
    rij("Wie?", DADERS, 0);
    rij("Waarmee?", WAPENS, 1);
    rij("Waar?", PLEKKEN, 2);
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje";
    knop.textContent = "Vraag stellen";
    knop.addEventListener("click", vraag);
    scherm.appendChild(knop);
    if (log.length) {
      var uit = document.createElement("div");
      uit.style.cssText = "font:600 .95rem system-ui;text-align:left;width:100%";
      uit.textContent = log.join("\n");
      uit.style.whiteSpace = "pre-line";
      scherm.appendChild(uit);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
