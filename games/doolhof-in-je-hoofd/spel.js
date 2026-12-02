// Doolhof in je hoofd: onthoud de route en tik hem daarna in de goede volgorde na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, pad = [], stap = 0, klaar = false, fase = "toon", fout = 0;
  var kop = document.createElement("p"); kop.className = "vraag";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 58px)"; rooster.style.gap = "6px"; rooster.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function maakPad() {
    var len = 6 + Math.floor(Math.random() * 3), r = 2, c = 2, gebruikt = {};
    pad = [[r, c]]; gebruikt[r + "," + c] = true;
    while (pad.length < len) {
      var richtingen = [[1, 0], [-1, 0], [0, 1], [0, -1]].sort(function () { return Math.random() - 0.5; });
      var gezet = false;
      for (var k = 0; k < 4 && !gezet; k++) {
        var nr = r + richtingen[k][0], nc = c + richtingen[k][1];
        if (nr >= 0 && nc >= 0 && nr < N && nc < N && !gebruikt[nr + "," + nc]) { r = nr; c = nc; gebruikt[nr + "," + nc] = true; pad.push([r, c]); gezet = true; }
      }
      if (!gezet) break;
    }
  }
  function nieuw() {
    stap = 0; fout = 0; klaar = false; fase = "toon"; maakPad(); Speelhal.bezig(0);
    kop.textContent = "Onthoud de route...";
    teken();
    setTimeout(function () { if (klaar) return; fase = "speel"; kop.textContent = "Tik de route nu na vanaf het begin."; teken(); }, 3500);
  }
  function indexIn(r, c) { for (var i = 0; i < pad.length; i++) if (pad[i][0] === r && pad[i][1] === c) return i; return -1; }
  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:58px;height:58px;border-radius:10px;padding:0;";
      var i = indexIn(r, c);
      if (fase === "toon" && i >= 0) { b.style.background = "#4b7bec"; b.style.color = "#fff"; b.textContent = i + 1; }
      if (fase === "speel" && i >= 0 && i < stap) { b.style.background = "#bcF0cf"; }
      (function (rr, cc) {
        b.addEventListener("click", function () { tik(rr, cc); });
      })(r, c);
      rooster.appendChild(b);
    }
  }
  function tik(r, c) {
    if (klaar || fase !== "speel") return;
    var i = indexIn(r, c);
    if (i === stap) {
      stap++;
      if (stap === pad.length) { klaar = true; teken(); return Speelhal.klaar({ zetten: fout, gewonnen: true, detail: "route in " + fout + " fouten nagelegd" }); }
    } else if (i > stap || i < 0) { fout++; }
    Speelhal.bezig(stap);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
