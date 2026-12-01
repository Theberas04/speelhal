// Kano-puzzel: roei met een gewichtslimiet naar de overkant.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MENSEN = [
    { naam: "Groot", gewicht: 80 }, { naam: "Vader", gewicht: 60 },
    { naam: "Moeder", gewicht: 50 }, { naam: "Zoon", gewicht: 40 }, { naam: "Dochter", gewicht: 30 }
  ];
  var MAX = 130;
  var mensen, kano, keus, zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;gap:20px;align-items:flex-start;justify-content:center;max-width:680px";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Vaar over";
  vlak.appendChild(knop); vlak.appendChild(meld);

  function nieuw() {
    mensen = MENSEN.map(function (m) { return { naam: m.naam, gewicht: m.gewicht, kant: "N" }; });
    kano = "N"; keus = []; zetten = 0; klaar = false;
    meld.textContent = "De kano mag hoogstens " + MAX + " kilo dragen. Kies wie er meeroeit.";
    Speelhal.bezig(0); teken();
  }
  function kies(i) {
    if (klaar || mensen[i].kant !== kano) return;
    var p = keus.indexOf(i);
    if (p >= 0) keus.splice(p, 1);
    else keus.push(i);
    teken();
  }
  function som() { return keus.reduce(function (s, i) { return s + mensen[i].gewicht; }, 0); }
  function vaar() {
    if (klaar || keus.length === 0 || som() > MAX) return;
    keus.forEach(function (i) { mensen[i].kant = mensen[i].kant === "N" ? "O" : "N"; });
    zetten++; kano = kano === "N" ? "O" : "N"; keus = [];
    Speelhal.bezig(zetten);
    if (mensen.every(function (m) { return m.kant === "O"; })) {
      klaar = true; meld.textContent = "Iedereen is over! (" + zetten + " overtochten)";
      Speelhal.klaar({ score: Math.max(1, 100 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " overtochten" });
    }
    teken();
  }
  function teken() {
    sch.innerHTML = "";
    ["N", "O"].forEach(function (k) {
      var kolom = document.createElement("div");
      kolom.style.cssText = "min-width:180px;min-height:180px;border:2px solid #e6e8f0;border-radius:12px;padding:10px;background:" + (kano === k ? "#eef4ff" : "#fff");
      var titel = document.createElement("b"); titel.textContent = (k === "N" ? "Hier" : "Overkant") + (kano === k ? " (kano)" : "");
      kolom.appendChild(titel);
      mensen.forEach(function (m, i) {
        if (m.kant !== k) return;
        var rij = document.createElement("div");
        rij.textContent = m.naam + " (" + m.gewicht + " kg)";
        rij.style.cssText = "margin-top:6px;padding:.3rem .6rem;border-radius:8px;cursor:pointer;background:" + (keus.indexOf(i) >= 0 ? "#2563eb;color:#fff" : "#e8efff");
        rij.addEventListener("click", function () { kies(i); });
        kolom.appendChild(rij);
      });
      sch.appendChild(kolom);
    });
    var info = document.createElement("p"); info.className = "klad";
    info.textContent = "In de kano: " + som() + " / " + MAX + " kg";
    sch.appendChild(info);
  }
  knop.addEventListener("click", vaar);
  window.spelOpnieuw = nieuw; nieuw();
})();
