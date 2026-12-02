// Logica: wie woont waar? -- los op wie welk huis en welk huisdier heeft.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var kader=document.createElement("div");
  kader.style.cssText="display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px;width:100%";
  vlak.appendChild(kader);
  var klad=document.createElement("p"); klad.className="klad"; vlak.appendChild(klad);

  var NAMEN = ["Anna", "Bram", "Carol"], DIEREN = ["hond", "kat", "vis"];
  var OPLOSSING = [{ naam: "Bram", dier: "kat" }, { naam: "Anna", dier: "hond" }, { naam: "Carol", dier: "vis" }];
  var HUIS = ["links", "midden", "rechts"];
  var rijen = [], zetten_, score, klaar, start;
  function nieuw() {
    zetten_ = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    var clue = document.createElement("div");
    clue.className = "klad";
    clue.style.cssText += ";text-align:left;color:#1b1f2a;background:#f1f2f7;border-radius:10px;padding:.6rem .8rem;width:100%";
    clue.innerHTML = "Aanwijzingen:<br>1. Anna woont in het middelste huis.<br>2. Bram houdt van katten.<br>3. Carol woont rechts.<br>4. De hond woont in het middelste huis.";
    kader.appendChild(clue);
    rijen = [];
    HUIS.forEach(function (h, hIdx) {
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;align-items:center;gap:10px;width:100%";
      var lab = document.createElement("span"); lab.textContent = "Huis " + h; lab.style.cssText = "width:6rem;font-weight:600";
      var s1 = document.createElement("select"); NAMEN.forEach(function (n) { var o = document.createElement("option"); o.value = n; o.textContent = n; s1.appendChild(o); });
      var s2 = document.createElement("select"); DIEREN.forEach(function (d) { var o = document.createElement("option"); o.value = d; o.textContent = d; s2.appendChild(o); });
      [s1, s2].forEach(function (s) { s.style.cssText = "font:inherit;padding:.35rem .5rem;border:1px solid #cfd3e0;border-radius:8px"; });
      rij.appendChild(lab); rij.appendChild(s1); rij.appendChild(s2); kader.appendChild(rij);
      rijen.push({ s1: s1, s2: s2 });
    });
    var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Controleer";
    knop.style.cssText += ";min-height:2.9rem;font-size:1.05rem";
    knop.addEventListener("click", controleer); kader.appendChild(knop);
  }
  function controleer() {
    if (klaar) return;
    zetten_++;
    var fout = 0;
    rijen.forEach(function (r, i) {
      if (r.s1.value !== OPLOSSING[i].naam || r.s2.value !== OPLOSSING[i].dier) fout++;
    });
    if (fout === 0) { klaar = true; klad.textContent = "Opgelost!"; Speelhal.klaar({ score: 60, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: true, detail: "opgelost in " + zetten_ + " pogingen" }); }
    else klad.textContent = fout + " huis" + (fout > 1 ? "en" : "") + " kloppen nog niet met de aanwijzingen.";
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();