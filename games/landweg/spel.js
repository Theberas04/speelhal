// Landweg: teken één weg door alle vakjes van linksboven naar rechtsonder.
// Je loopt stap voor stap over buurvakjes, zonder een vakje twee keer te doen.
// Klik een buurvakje om verder te gaan, of het vorige vakje om terug te stappen.
// De eindstreep rechtsonder licht geel op. De pijltjestoetsen werken ook.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, eind = [N - 1, N - 1];
  var pad, klaar = false, begintijd = 0, zetten = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Begin linksboven. Klik buren om de weg te trekken; klik het vorige vakje om terug te gaan.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);
  function inPad(r, c) { for (var i = 0; i < pad.length; i++) if (pad[i][0] === r && pad[i][1] === c) return i; return -1; }

  function teken() {
    rooster.innerHTML = "";
    var m = 46;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      var idx = inPad(r, c);
      var bg = idx >= 0 ? "#b8f0c0" : "#ffffff";
      if (r === 0 && c === 0) bg = "#d6e8ff";
      if (r === eind[0] && c === eind[1]) bg = "#ffe6a3";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:0.85rem;background:" + bg + ";";
      cel.textContent = idx >= 0 ? (idx + 1) : "";
      (function (rr, cc) { cel.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c) {
    if (klaar) return;
    if (r < 0 || c < 0 || r >= N || c >= N) return;
    if (!pad.length) { if (r === 0 && c === 0) { pad.push([0, 0]); teken(); } return; }
    var laatste = pad[pad.length - 1];
    if (pad.length >= 2 && r === pad[pad.length - 2][0] && c === pad[pad.length - 2][1]) { pad.pop(); teken(); return; }
    if (Math.abs(r - laatste[0]) + Math.abs(c - laatste[1]) !== 1) return;
    if (inPad(r, c) >= 0) return;
    zetten++;
    pad.push([r, c]);
    Speelhal.bezig(pad.length);
    teken();
    if (pad.length === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "De weg gaat door alle vakjes" }); }
  }

  document.addEventListener("keydown", function (e) {
    if (klaar || !pad.length) return;
    var laatste = pad[pad.length - 1];
    if (e.key === "ArrowUp") klik(laatste[0] - 1, laatste[1]);
    else if (e.key === "ArrowDown") klik(laatste[0] + 1, laatste[1]);
    else if (e.key === "ArrowLeft") klik(laatste[0], laatste[1] - 1);
    else if (e.key === "ArrowRight") klik(laatste[0], laatste[1] + 1);
  });

  function nieuw() { pad = []; klaar = false; zetten = 0; begintijd = Date.now(); Speelhal.bezig(0); teken(); }
  window.spelOpnieuw = nieuw; nieuw();
})();
