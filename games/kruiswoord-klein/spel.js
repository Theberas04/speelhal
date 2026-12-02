// Kruiswoord klein: vul de kleine kruiswoordpuzzel in.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var WOORDEN = [
    { rij: 0, kol: 0, hor: true, antwoord: "MOLEN", clue: "1 horizontaal: waar koren gemalen wordt (5)" },
    { rij: 0, kol: 2, hor: false, antwoord: "LEPEL", clue: "2 verticaal: bestek voor de soep (5)" },
    { rij: 4, kol: 0, hor: true, antwoord: "PILOT", clue: "3 horizontaal: bestuurt een vliegtuig (5)" }
  ];
  var invoeren, klaar, begin;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:440px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:2px;grid-template-columns:repeat(" + N + ", 1fr);width:260px;";
  kader.appendChild(rooster);
  invoeren = WOORDEN.map(function (w) {
    var rijvak = document.createElement("div");
    rijvak.style.cssText = "width:100%;display:flex;gap:.4rem;align-items:center;";
    var lbl = document.createElement("span");
    lbl.className = "klad"; lbl.style.cssText = "flex:1;margin:0;";
    lbl.textContent = w.clue;
    rijvak.appendChild(lbl);
    var inp = document.createElement("input");
    inp.type = "text"; inp.maxLength = w.antwoord.length; inp.autocapitalize = "characters";
    inp.style.cssText = "font:inherit;text-transform:uppercase;padding:.35rem .4rem;border:1px solid #e6e8f0;border-radius:8px;width:90px;text-align:center;letter-spacing:.15em;";
    inp.addEventListener("input", teken);
    rijvak.appendChild(inp);
    kader.appendChild(rijvak);
    return inp;
  });
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  knop.style.cssText = "aspect-ratio:auto;padding:.5rem .9rem;";
  kader.appendChild(knop);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function letterOp(r, c) {
    for (var i = 0; i < WOORDEN.length; i++) {
      var w = WOORDEN[i], waarde = (invoeren[i].value || "").toUpperCase();
      var dr = w.hor ? 0 : 1, dc = w.hor ? 1 : 0;
      if (r === w.rij + dr * 0 && c === w.kol + dc * 0) { /* eerste cel */ }
      for (var p = 0; p < w.antwoord.length; p++) {
        if (w.rij + dr * p === r && w.kol + dc * p === c) return { letter: waarde[p] || "", vast: false };
      }
    }
    return null;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var d = document.createElement("div");
      var info = letterOp(r, c);
      if (info) {
        d.style.cssText = "aspect-ratio:1;background:#fff;border:1px solid #cbd5e1;border-radius:4px;display:grid;place-items:center;font-weight:700;text-transform:uppercase;";
        d.textContent = info.letter;
      } else {
        d.style.cssText = "aspect-ratio:1;background:#eef1f9;border-radius:4px;";
      }
      rooster.appendChild(d);
    }
  }
  function controleer() {
    if (klaar) return;
    var goed = 0;
    WOORDEN.forEach(function (w, i) { if ((invoeren[i].value || "").toUpperCase() === w.antwoord) goed++; });
    Speelhal.bezig(goed * 100);
    if (goed === WOORDEN.length) {
      klaar = true;
      tussen.textContent = "Alle woorden kloppen!";
      Speelhal.klaar({ score: 300, tijdMs: Date.now() - begin, zetten: WOORDEN.length, gewonnen: true, detail: "kruiswoord opgelost" });
    } else tussen.textContent = goed + " van de " + WOORDEN.length + " woorden goed.";
  }
  knop.addEventListener("click", controleer);
  function nieuw() {
    klaar = false; begin = Date.now();
    invoeren.forEach(function (inp) { inp.value = ""; inp.disabled = false; });
    tussen.textContent = "Vul de drie woorden in; ze kruisen elkaar.";
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();