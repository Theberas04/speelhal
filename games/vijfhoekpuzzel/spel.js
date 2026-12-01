
// Vijfhoekpuzzel: vul de tien plaatsen zó dat elke lijn evenveel telt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var buiten, binnen, gekozen, zetten, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  var lijnen = document.createElement("p"); lijnen.className = "klad";
  var chips = document.createElement("p"); chips.className = "grid";
  chips.style.gridTemplateColumns = "repeat(5, 1fr)"; chips.style.gap = "6px";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(5, 1fr)"; rij.style.gap = "6px";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(chips); vlak.appendChild(rij); vlak.appendChild(lijnen); vlak.appendChild(melding);

  function nieuw() {
    buiten = [0, 0, 0, 0, 0]; binnen = [0, 0, 0, 0, 0];
    gekozen = 0; zetten = 0; klaarVlag = false;
    klad.textContent = "Kies een getal en klik een vakje. Alle vijf lijnen moeten gelijk zijn.";
    lijnen.textContent = "";
    melding.textContent = "";
    Speelhal.bezig(0);
    teken();
  }

  function gebruikt() { return buiten.concat(binnen).filter(function (v) { return v > 0; }); }

  function kies(n) { if (klaarVlag) return; gekozen = n; teken(); }

  function zet(vak, i) {
    if (klaarVlag || !gekozen) return;
    if (vak === "b" && buiten[i]) return;
    if (vak === "i" && binnen[i]) return;
    if (gebruikt().indexOf(gekozen) >= 0) return;
    if (vak === "b") buiten[i] = gekozen; else binnen[i] = gekozen;
    zetten++; Speelhal.bezig(zetten); gekozen = 0;
    teken(); controleer();
  }

  function controleer() {
    if (gebruikt().length < 10) return;
    var sommen = [];
    for (var k = 0; k < 5; k++) sommen.push(buiten[k] + binnen[k] + binnen[(k + 1) % 5]);
    var gelijk = sommen.every(function (s) { return s === sommen[0]; });
    klaarVlag = true;
    lijnen.textContent = "Lijnsommen: " + sommen.join(" - ");
    melding.textContent = gelijk ? "Alle lijnen gelijk!" : "Niet alle lijnen zijn gelijk.";
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: gelijk, detail: gelijk ? "magische vijfhoek" : "lijnen ongelijk" });
  }

  function teken() {
    chips.innerHTML = "";
    var bezet = gebruikt();
    for (var n = 1; n <= 10; n++) {
      var c = document.createElement("button");
      c.type = "button"; c.className = "knopje klein"; c.textContent = String(n);
      if (bezet.indexOf(n) >= 0) { c.disabled = true; c.style.opacity = "0.35"; }
      else if (n === gekozen) { c.style.background = "#2563eb"; c.style.color = "#fff"; }
      (function (nn) { c.addEventListener("click", function () { kies(nn); }); })(n);
      chips.appendChild(c);
    }
    rij.innerHTML = "";
    for (var i = 0; i < 5; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = "buiten " + (i + 1) + ": " + (buiten[i] || "_");
      (function (ii) { b.addEventListener("click", function () { zet("b", ii); }); })(i);
      rij.appendChild(b);
    }
    for (var j = 0; j < 5; j++) {
      var d = document.createElement("button");
      d.type = "button"; d.className = "knopje klein";
      d.textContent = "binnen " + (j + 1) + ": " + (binnen[j] || "_");
      (function (jj) { d.addEventListener("click", function () { zet("i", jj); }); })(j);
      rij.appendChild(d);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
