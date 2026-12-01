// Lettergrepen scheiden
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    {"vraag": "Hoe verdeel je 'computer' in lettergrepen?", "opties": ["com-pu-ter", "com-put-er", "comp-u-ter", "co-mpu-ter"], "goed": 0},
    {"vraag": "Hoe verdeel je 'vakantie'?", "opties": ["va-kan-tie", "vak-an-tie", "va-kant-ie", "vakan-tie"], "goed": 0},
    {"vraag": "Hoe verdeel je 'chocolade'?", "opties": ["cho-co-la-de", "choco-la-de", "cho-col-ade", "choc-ola-de"], "goed": 0},
    {"vraag": "Hoe verdeel je 'bibliotheek'?", "opties": ["bi-blio-theek", "bib-lio-theek", "bi-blio-the-ek", "bibli-otheek"], "goed": 0},
    {"vraag": "Hoe verdeel je 'verjaardag'?", "opties": ["ver-jaar-dag", "verj-aar-dag", "ver-jaard-ag", "ver-ja-ardag"], "goed": 0},
    {"vraag": "Hoe verdeel je 'olifant'?", "opties": ["oli-fant", "o-li-fant", "olif-ant", "olifa-nt"], "goed": 0},
    {"vraag": "Hoe verdeel je 'sinaasappel'?", "opties": ["si-naas-ap-pel", "sin-aas-ap-pel", "si-naa-sap-pel", "sina-as-ap-pel"], "goed": 0},
    {"vraag": "Hoe verdeel je 'schoolplein'?", "opties": ["school-plein", "scho-ol-plein", "schoolp-lein", "sch-ool-plein"], "goed": 0}
  ];
  var nr, punten, klaar, wacht;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    nr = 0; punten = 0; klaar = false; wacht = false;
    klad.textContent = "Beantwoord 8 vragen. ";
    Speelhal.bezig(0);
    teken();
  }

  function kies(i) {
    if (klaar || wacht) return;
    wacht = true;
    var v = VRAGEN[nr];
    if (i === v.goed) { punten += 10; Speelhal.bezig(punten); klad.textContent = "Goed!"; }
    else { klad.textContent = "Helaas, het juiste antwoord is: " + v.opties[v.goed]; }
    teken(i);
    setTimeout(function () {
      wacht = false;
      nr++;
      if (nr >= VRAGEN.length) { einde(); return; }
      teken();
    }, 900);
  }

  function einde() {
    klaar = true;
    scherm.innerHTML = "";
    var tekst = document.createElement("div");
    tekst.style.cssText = "font:700 1.3rem system-ui;text-align:center";
    tekst.textContent = "Klaar! " + punten + " van " + (VRAGEN.length * 10) + " punten.";
    scherm.appendChild(tekst);
    var goed = punten / 10;
    Speelhal.klaar({ score: punten, gewonnen: goed >= Math.ceil(VRAGEN.length / 2), detail: goed + " van " + VRAGEN.length + " goed" });
  }

  function teken(gekozen) {
    scherm.innerHTML = "";
    var v = VRAGEN[nr];
    var kop = document.createElement("div");
    kop.style.cssText = "font:700 1.15rem system-ui;text-align:center";
    kop.textContent = (nr + 1) + "/" + VRAGEN.length + " \u2014 " + v.vraag;
    scherm.appendChild(kop);
    var bord = document.createElement("div");
    bord.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%";
    v.opties.forEach(function (tekst, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.textContent = tekst;
      if (typeof gekozen === "number") {
        if (i === v.goed) knop.style.background = "#dcf5e6";
        if (i === gekozen && i !== v.goed) knop.style.background = "#fde8e8";
      }
      knop.addEventListener("click", function () { kies(i); });
      bord.appendChild(knop);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
