// Nonogram 5x5: het cijfer 7. Kleur de vakjes volgens de getallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var DOEL = [1,1,1,1,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0];
  var vakjes, klaar, beginTijd, gezet;

  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;grid-template-columns:auto repeat(5,46px);gap:4px;align-items:center;justify-items:center";
  vlak.appendChild(bord);

  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik op een vakje om het te kleuren. Maak het cijfer 7.";
  vlak.appendChild(klad);

  // De reeksen gevulde vakjes per rij.
  function rijen() {
    var uit = [];
    for (var y = 0; y < N; y++) {
      var reeks = [], tel = 0;
      for (var x = 0; x < N; x++) {
        if (DOEL[y * N + x]) tel++;
        else if (tel) { reeks.push(tel); tel = 0; }
      }
      if (tel) reeks.push(tel);
      uit.push(reeks.length ? reeks.join(" ") : "0");
    }
    return uit;
  }
  // De reeksen gevulde vakjes per kolom.
  function kolommen() {
    var uit = [];
    for (var x = 0; x < N; x++) {
      var reeks = [], tel = 0;
      for (var y = 0; y < N; y++) {
        if (DOEL[y * N + x]) tel++;
        else if (tel) { reeks.push(tel); tel = 0; }
      }
      if (tel) reeks.push(tel);
      uit.push(reeks.length ? reeks.join(" ") : "0");
    }
    return uit;
  }

  function nieuw() {
    vakjes = new Array(N * N).fill(false);
    klaar = false; beginTijd = Date.now(); gezet = 0;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    bord.innerHTML = "";
    var r = rijen(), k = kolommen();
    bord.appendChild(document.createElement("div"));
    for (var x = 0; x < N; x++) {
      var ko = document.createElement("div");
      ko.textContent = k[x];
      ko.style.cssText = "font:600 .8rem system-ui;color:#6b7280";
      bord.appendChild(ko);
    }
    for (var y = 0; y < N; y++) {
      var ro = document.createElement("div");
      ro.textContent = r[y];
      ro.style.cssText = "font:600 .8rem system-ui;color:#6b7280;padding-right:6px";
      bord.appendChild(ro);
      for (var x2 = 0; x2 < N; x2++) {
        var i = y * N + x2;
        var v = document.createElement("button");
        v.type = "button";
        v.className = "knopje";
        v.style.cssText = "width:46px;height:46px;border-radius:8px;border:1px solid #e6e8f0;" +
          "background:" + (vakjes[i] ? "#2563eb" : "#eef1f9");
        v.setAttribute("aria-label", "vakje " + (y + 1) + " " + (x2 + 1));
        (function (index) {
          v.addEventListener("click", function () {
            if (klaar) return;
            vakjes[index] = !vakjes[index];
            gezet++;
            teken();
            if (vakjes.every(function (b, j) { return b === !!DOEL[j]; })) einde();
          });
        })(i);
        bord.appendChild(v);
      }
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    klad.textContent = "Klaar in " + Math.round(ms / 1000) + " seconden, met " + gezet + " tikken.";
    Speelhal.klaar({ score: Math.max(0, 1000 - gezet * 10), tijdMs: ms, zetten: gezet, gewonnen: true,
      detail: "het cijfer 7 is klaar" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
