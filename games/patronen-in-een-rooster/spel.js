// Patronen in een rooster: Welk vakje hoort er te staan?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 6, n = 0, goed = 0, fout = 0, klaar = false;
  var KLEUREN = ["#ef4444", "#3b82f6", "#22c55e", "#eab308"];
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, 60px)"; rooster.style.gap = "6px"; rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:10px;justify-content:center;margin-top:8px;";
  vlak.appendChild(knoppen);

  function ronde() {
    if (n >= AANTAL) return einde();
    // patroon: rij+kolom bepaalt kleurindex; het laatste vakje ontbreekt
    var a = Math.floor(Math.random() * 4), b = Math.floor(Math.random() * 4);
    var cellen = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) cellen.push((a * r + b * c + (a + b)) % 4);
    var gat = 8, juist = cellen[gat];
    rooster.innerHTML = "";
    for (var i = 0; i < 9; i++) {
      var vak = document.createElement("div");
      vak.style.cssText = "width:60px;height:60px;border-radius:10px;";
      if (i === gat) { vak.style.background = "#fff"; vak.style.border = "2px dashed #9aa1ad"; vak.textContent = "?"; vak.style.display = "grid"; vak.style.placeItems = "center"; vak.style.fontWeight = "700"; }
      else vak.style.background = KLEUREN[cellen[i]];
      rooster.appendChild(vak);
    }
    klad.textContent = "Ronde " + (n + 1) + " van " + AANTAL + ": welke kleur hoort in het vakje met het vraagteken?";
    knoppen.innerHTML = "";
    KLEUREN.forEach(function (kl) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:52px;height:52px;border-radius:10px;background:" + kl + ";border:1px solid #cbd2e0;";
      b.addEventListener("click", function () {
        if (klaar) return;
        if (KLEUREN.indexOf(kl) === juist) goed++; else fout++;
        Speelhal.bezig(goed); n++; ronde();
      });
      knoppen.appendChild(b);
    });
  }
  function einde() { klaar = true; klad.textContent = "Klaar: " + goed + " van " + AANTAL + " goed."; Speelhal.klaar({ score: goed * 10, zetten: fout, gewonnen: goed >= 4, detail: goed + " van " + AANTAL + " goed" }); }
  function nieuw() { n = 0; goed = 0; fout = 0; klaar = false; Speelhal.bezig(0); ronde(); }
  window.spelOpnieuw = nieuw; nieuw();
})();
