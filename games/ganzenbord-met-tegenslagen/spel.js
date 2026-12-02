// Ganzenbord met tegenslagen: gooi en loop naar 63, maar pas op de kuilen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var EIND = 63;
  var pos, comp, beurt, klaar, begin, zetten, worp;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(8, 58px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function special(p) {
    if (p === 5) return { p: Math.min(EIND, p + 5), t: "gans: vijf verder" };
    if (p === 6) return { p: 12, t: "brug: naar 12" };
    if (p === 19) return { p: 6, t: "herberg: terug naar 6" };
    if (p === 31) return { p: 1, t: "in de put: terug naar 1" };
    if (p === 42) return { p: p - 3, t: "doolhof: drie terug" };
    if (p === 53) return { p: 44, t: "valkuil: negen terug" };
    if (p === 58) return { p: 1, t: "terug naar af" };
    return { p: p, t: "" };
  }
  function nieuw() {
    pos = 1; comp = 1; beurt = 1; klaar = false; begin = Date.now(); zetten = 0; worp = 0;
    klad.textContent = "Gooi en loop naar 63. Tegenslagen op 6, 19, 31, 42, 53 en 58.";
    Speelhal.bezig(0);
    teken();
  }
  function gooi() {
    if (klaar || beurt !== 1) return;
    worp = 1 + Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6);
    var nieuwP = pos + worp;
    if (nieuwP > EIND) nieuwP = EIND - (nieuwP - EIND);
    pos = nieuwP; pos = special(pos).p; zetten++;
    Speelhal.bezig(pos); teken();
    if (pos >= EIND) return einde(true, "Je bereikte vak 63!");
    beurt = 2; setTimeout(compGooi, 400);
  }
  function compGooi() {
    if (klaar) return;
    var w = 1 + Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6);
    var nieuwP = comp + w;
    if (nieuwP > EIND) nieuwP = EIND - (nieuwP - EIND);
    comp = special(nieuwP).p; zetten++; teken();
    if (comp >= EIND) return einde(false, "De computer bereikte vak 63.");
    beurt = 1;
    teken();
    klad.textContent = "Jij op vak " + pos + ", computer op vak " + comp + ".";
  }
  function knoppen() {
    bediening.innerHTML = "";
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein"; b.textContent = "Gooi de dobbelstenen";
    b.disabled = klaar || beurt !== 1;
    b.addEventListener("click", gooi);
    bediening.appendChild(b);
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 63 : pos, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var p = 1; p <= EIND; p++) {
      var vak = document.createElement("div");
      vak.className = "knopje klein";
      vak.style.cssText = "width:58px;height:44px;display:flex;align-items:center;justify-content:center;font-size:.72rem;" +
        "background:" + (p === EIND ? "#ffe7a3" : [5, 6, 19, 31, 42, 53, 58].indexOf(p) >= 0 ? "#f4d9d9" : "#eef1f8") + ";position:relative;";
      vak.textContent = p;
      if (pos === p) { var a = document.createElement("span"); a.textContent = "\u2665"; a.style.cssText = "color:#2563eb;font-size:1.2rem;"; vak.appendChild(a); }
      if (comp === p) { var b = document.createElement("span"); b.textContent = "\u2660"; b.style.cssText = "color:#c0272d;font-size:1.2rem;"; vak.appendChild(b); }
      rooster.appendChild(vak);
    }
    knoppen();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
