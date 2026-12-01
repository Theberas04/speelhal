// Rivieroversteek: steek de brug over met de fakkel, hoogstens twee tegelijk.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MENSEN = [
    { naam: "Anna", tijd: 1 }, { naam: "Bram", tijd: 2 },
    { naam: "Cato", tijd: 5 }, { naam: "Daan", tijd: 10 }
  ];
  var mensen, fakkel, keus, zetten, klaar, verstreken;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;gap:20px;align-items:flex-start;justify-content:center;max-width:660px";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Steek over";
  vlak.appendChild(knop); vlak.appendChild(meld);

  function nieuw() {
    mensen = MENSEN.map(function (m) { return { naam: m.naam, tijd: m.tijd, kant: "N" }; });
    fakkel = "N"; keus = []; zetten = 0; verstreken = 0; klaar = false;
    meld.textContent = "De fakkel is hier. Kies één of twee mensen en steek over.";
    Speelhal.bezig(0); teken();
  }
  function kies(i) {
    if (klaar || mensen[i].kant !== fakkel) return;
    var p = keus.indexOf(i);
    if (p >= 0) keus.splice(p, 1);
    else if (keus.length < 2) keus.push(i);
    teken();
  }
  function steek() {
    if (klaar || keus.length === 0) return;
    var traag = 0;
    keus.forEach(function (i) { mensen[i].kant = mensen[i].kant === "N" ? "O" : "N"; traag = Math.max(traag, mensen[i].tijd); });
    verstreken += traag; zetten++; keus = [];
    fakkel = fakkel === "N" ? "O" : "N";
    Speelhal.bezig(zetten);
    var klaarAlles = mensen.every(function (m) { return m.kant === "O"; });
    if (klaarAlles) {
      klaar = true; meld.textContent = "Iedereen is over! " + zetten + " overtochten, " + verstreken + " minuten.";
      Speelhal.klaar({ score: Math.max(1, 100 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " overtochten, " + verstreken + " min." });
    }
    teken();
  }
  function teken() {
    sch.innerHTML = "";
    ["N", "O"].forEach(function (k) {
      var kolom = document.createElement("div");
      kolom.style.cssText = "min-width:180px;min-height:160px;border:2px solid #e6e8f0;border-radius:12px;padding:10px;background:" + (fakkel === k ? "#eef4ff" : "#fff");
      var titel = document.createElement("b"); titel.textContent = (k === "N" ? "Hier" : "Overkant") + (fakkel === k ? " (fakkel)" : "");
      kolom.appendChild(titel);
      mensen.forEach(function (m, i) {
        if (m.kant !== k) return;
        var rij = document.createElement("div");
        rij.textContent = m.naam + " (" + m.tijd + " min)";
        rij.style.cssText = "margin-top:6px;padding:.3rem .6rem;border-radius:8px;cursor:pointer;background:" + (keus.indexOf(i) >= 0 ? "#2563eb;color:#fff" : "#e8efff");
        rij.addEventListener("click", function () { kies(i); });
        kolom.appendChild(rij);
      });
      sch.appendChild(kolom);
    });
  }
  knop.addEventListener("click", steek);
  window.spelOpnieuw = nieuw; nieuw();
})();
