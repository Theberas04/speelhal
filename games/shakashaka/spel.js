// Shakashaka: vouw driehoeken tot vierkanten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var zwart, doel, bord, gegeven, klaar = false, begintijd = 0, zetten = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Klik een vakje om zijn driehoek te draaien; maak het voorbeeld na.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);

  function maak() {
    zwart = []; doel = [];
    for (var r = 0; r < N; r++) { zwart.push([]); doel.push([]); for (var c = 0; c < N; c++) { zwart[r].push(Math.random() < 0.25); doel[r].push(0); } }
    for (var poging = 0; poging < 20; poging++) {
      var r0 = Math.floor(Math.random() * (N - 1)), c0 = Math.floor(Math.random() * (N - 1));
      if (zwart[r0][c0] || zwart[r0][c0 + 1] || zwart[r0 + 1][c0] || zwart[r0 + 1][c0 + 1]) continue;
      doel[r0][c0] = 1; doel[r0][c0 + 1] = 2; doel[r0 + 1][c0 + 1] = 3; doel[r0 + 1][c0] = 4;
    }
  }

  function driehoek(state, m) {
    if (state === 0) return null;
    var s = document.createElement("span");
    var t = m / 2, kleur = "#22314d", doorz = "transparent";
    var css = "display:inline-block;width:0;height:0;";
    if (state === 1) css += "border-top:" + t + "px solid " + kleur + ";border-left:" + t + "px solid " + kleur + ";border-right:" + t + "px solid " + doorz + ";border-bottom:" + t + "px solid " + doorz + ";";
    else if (state === 2) css += "border-top:" + t + "px solid " + kleur + ";border-right:" + t + "px solid " + kleur + ";border-left:" + t + "px solid " + doorz + ";border-bottom:" + t + "px solid " + doorz + ";";
    else if (state === 3) css += "border-bottom:" + t + "px solid " + kleur + ";border-right:" + t + "px solid " + kleur + ";border-top:" + t + "px solid " + doorz + ";border-left:" + t + "px solid " + doorz + ";";
    else css += "border-bottom:" + t + "px solid " + kleur + ";border-left:" + t + "px solid " + kleur + ";border-top:" + t + "px solid " + doorz + ";border-right:" + t + "px solid " + doorz + ";";
    s.style.cssText = css;
    return s;
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 50;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;display:flex;align-items:center;justify-content:center;background:" + (zwart[r][c] ? "#22314d" : "#ffffff") + ";";
      if (!zwart[r][c]) { var d = driehoek(bord[r][c], m); if (d) cel.appendChild(d); }
      if (gegeven[r][c] && !zwart[r][c]) cel.style.outline = "1px solid #b7c2d6";
      (function (rr, cc) { cel.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c) { if (klaar || zwart[r][c] || gegeven[r][c]) return; zetten++; bord[r][c] = (bord[r][c] + 1) % 5; teken(); tel(); }
  function tel() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) { var moet = zwart[r][c] ? 0 : doel[r][c]; if (bord[r][c] === moet) goed++; }
    Speelhal.bezig(goed);
    if (goed === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle driehoeken kloppen" }); }
  }

  function nieuw() {
    maak(); bord = []; gegeven = [];
    for (var r = 0; r < N; r++) { bord.push([]); gegeven.push([]); for (var c = 0; c < N; c++) { bord[r].push(zwart[r][c] ? 0 : doel[r][c]); gegeven[r].push(zwart[r][c] || Math.random() < 0.45); } }
    klaar = false; zetten = 0; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
