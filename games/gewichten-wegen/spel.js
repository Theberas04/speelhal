
// Gewichten wegen: vind de zwaarste steen met zo min mogelijk wegingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];
  var gewicht, selectie, wegingen, kiesModus, klaarVlag, zwaarste;
  var klad = document.createElement("p"); klad.className = "klad";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(4, 1fr)"; rij.style.gap = "8px";
  var melding = document.createElement("p"); melding.className = "klad";
  var kiesKnop = document.createElement("button");
  kiesKnop.type = "button"; kiesKnop.className = "knopje klein"; kiesKnop.textContent = "Wijs de zwaarste aan";
  var rij2 = document.createElement("p"); rij2.appendChild(kiesKnop);
  vlak.appendChild(klad); vlak.appendChild(rij); vlak.appendChild(rij2); vlak.appendChild(melding);

  function nieuw() {
    var basis = [];
    for (var i = 0; i < 8; i++) basis.push(10 + i * 3 + Math.floor(Math.random() * 2));
    basis.sort(function () { return Math.random() - 0.5; });
    gewicht = basis.slice();
    zwaarste = 0;
    for (var j = 1; j < 8; j++) if (gewicht[j] > gewicht[zwaarste]) zwaarste = j;
    selectie = []; wegingen = 0; kiesModus = false; klaarVlag = false;
    klad.textContent = "Klik twee stenen om te wegen. Vind de zwaarste.";
    melding.textContent = "";
    kiesKnop.disabled = false;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaarVlag) return;
    if (kiesModus) {
      klaarVlag = true;
      var ok = i === zwaarste;
      melding.textContent = ok ? "Goed! Dat was de zwaarste." : "Mis; " + LETTERS[zwaarste] + " was de zwaarste.";
      Speelhal.klaar({ score: wegingen, zetten: wegingen, gewonnen: ok,
        detail: ok ? "geraden na " + wegingen + " wegingen" : "fout geraden" });
      return;
    }
    var idx = selectie.indexOf(i);
    if (idx >= 0) { selectie.splice(idx, 1); teken(); return; }
    selectie.push(i);
    if (selectie.length === 2) {
      wegingen++;
      Speelhal.bezig(wegingen);
      var a = selectie[0], b = selectie[1];
      if (gewicht[a] === gewicht[b]) melding.textContent = LETTERS[a] + " en " + LETTERS[b] + " zijn even zwaar.";
      else melding.textContent = LETTERS[gewicht[a] > gewicht[b] ? a : b] + " is zwaarder.";
      selectie = [];
    }
    teken();
  }

  function teken() {
    rij.innerHTML = "";
    for (var i = 0; i < 8; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = LETTERS[i];
      if (selectie.indexOf(i) >= 0) b.style.background = "#2563eb", b.style.color = "#fff";
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      rij.appendChild(b);
    }
  }

  kiesKnop.addEventListener("click", function () {
    if (klaarVlag) return;
    kiesModus = !kiesModus;
    kiesKnop.textContent = kiesModus ? "Kies nu een steen..." : "Wijs de zwaarste aan";
    melding.textContent = kiesModus ? "Klik de steen die volgens jou het zwaarst is." : "";
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
