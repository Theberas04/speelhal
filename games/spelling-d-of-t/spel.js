// Spelling: d of t
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    {"vraag": "hij ___ (worden, tegenwoordige tijd)", "opties": ["word", "wordt", "wordd", "wort"], "goed": 1},
    {"vraag": "ik ___ (vinden, tegenwoordige tijd)", "opties": ["vind", "vindt", "vint", "vindd"], "goed": 0},
    {"vraag": "hij ___ (vinden, tegenwoordige tijd)", "opties": ["vind", "vindt", "vint", "vindd"], "goed": 1},
    {"vraag": "het ___ (gebeuren, tegenwoordige tijd)", "opties": ["gebeurd", "gebeurt", "gebeurdt", "gebeurrd"], "goed": 1},
    {"vraag": "jij ___ (lopen, tegenwoordige tijd)", "opties": ["loop", "loopt", "loopd", "lopd"], "goed": 1},
    {"vraag": "hij ___ (verhuizen, tegenwoordige tijd)", "opties": ["verhuisd", "verhuist", "verhuizt", "verhuisdt"], "goed": 1},
    {"vraag": "zij ___ (praten, tegenwoordige tijd)", "opties": ["praat", "praadt", "praad", "praatt"], "goed": 0},
    {"vraag": "het ___ (regenen, tegenwoordige tijd)", "opties": ["regend", "regent", "regennt", "regnt"], "goed": 1},
    {"vraag": "ik ___ (houden, tegenwoordige tijd)", "opties": ["houd", "houdt", "hout", "houdd"], "goed": 0},
    {"vraag": "hij ___ (rijden, tegenwoordige tijd)", "opties": ["rijd", "rijdt", "rijt", "rijdd"], "goed": 1}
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
    klad.textContent = "Beantwoord 10 vragen.";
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
