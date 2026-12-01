
// Waterverdelen: meet precies vier liter af met kannen van 3 en 5 liter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOEL = 4;
  var kanA, kanB, zetten, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Maak precies 4 liter in de grootste kan.";
  var tekening = document.createElement("p"); tekening.className = "klad";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(2, 1fr)"; rij.style.gap = "8px";
  var acties = ["Vul 3", "Vul 5", "Leeg 3", "Leeg 5", "Giet 3->5", "Giet 5->3"];
  var knoppen = [];
  vlak.appendChild(klad); vlak.appendChild(tekening); vlak.appendChild(rij);

  function nieuw() {
    kanA = 0; kanB = 0; zetten = 0; klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function doe(naam) {
    if (klaarVlag) return;
    if (naam === "Vul 3") kanA = 3;
    else if (naam === "Vul 5") kanB = 5;
    else if (naam === "Leeg 3") kanA = 0;
    else if (naam === "Leeg 5") kanB = 0;
    else if (naam === "Giet 3->5") { var r = Math.min(kanA, 5 - kanB); kanA -= r; kanB += r; }
    else if (naam === "Giet 5->3") { var r2 = Math.min(kanB, 3 - kanA); kanB -= r2; kanA += r2; }
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (kanB === DOEL) {
      klaarVlag = true;
      Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: "4 liter in " + zetten + " zetten" });
    }
  }

  function balk(inhoud, max) {
    var b = document.createElement("div");
    b.style.cssText = "width:70px;height:130px;border:3px solid #1b1f2a;border-radius:0 0 12px 12px;" +
      "display:flex;align-items:flex-end;justify-content:center;background:#f7f8fc;position:relative;";
    var water = document.createElement("div");
    var h = Math.round(inhoud / max * 120);
    water.style.cssText = "width:100%;height:" + h + "px;background:#3b7ee0;border-radius:0 0 8px 8px;";
    b.appendChild(water);
    return b;
  }

  function teken() {
    rij.innerHTML = "";
    var vak = document.createElement("div");
    vak.style.cssText = "display:flex;gap:20px;align-items:flex-end;";
    var links = document.createElement("div");
    links.appendChild(balk(kanA, 3));
    var lblA = document.createElement("p"); lblA.className = "klad"; lblA.textContent = "3-liter: " + kanA;
    links.appendChild(lblA);
    var rechts = document.createElement("div");
    rechts.appendChild(balk(kanB, 5));
    var lblB = document.createElement("p"); lblB.className = "klad"; lblB.textContent = "5-liter: " + kanB;
    rechts.appendChild(lblB);
    vak.appendChild(links); vak.appendChild(rechts);
    rij.appendChild(vak);
    knoppen = [];
    acties.forEach(function (a) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = a;
      b.addEventListener("click", function () { doe(a); });
      rij.appendChild(b);
    });
    tekening.textContent = "Zetten: " + zetten + " - doel: 4 liter in de 5-liter kan";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
