// Bordspel: alquerque -- schuif stenen en sla die van de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var bord, klaar, zetten, begin, gekozen, beurt;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 60px)";
  rooster.style.gap = "4px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var RICHT = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  function int(x, y) { return y * N + x; }
  function inB(x, y) { return x >= 0 && y >= 0 && x < N && y < N; }

  function nieuw() {
    bord = new Array(N * N).fill(0);
    for (var i = 0; i < N * N; i++) {
      var x = i % N, y = Math.floor(i / N);
      if (y < 2 || (y === 2 && x < 2)) bord[i] = 2;
      else if (y > 2 || (y === 2 && x > 2)) bord[i] = 1;
    }
    klaar = false; zetten = 0; begin = Date.now(); gekozen = -1; beurt = 1;
    klad.textContent = "Tik een eigen steen en dan een leeg vakje. Slaan mag door eroverheen te springen.";
    Speelhal.bezig(0);
    teken();
  }
  function zettenLijst(wie) {
    var uit = [];
    for (var i = 0; i < N * N; i++) {
      if (bord[i] !== wie) continue;
      var x = i % N, y = Math.floor(i / N);
      for (var r = 0; r < 8; r++) {
        var dx = RICHT[r][0], dy = RICHT[r][1];
        var nx = x + dx, ny = y + dy, jx = x + 2 * dx, jy = y + 2 * dy;
        if (inB(nx, ny) && bord[int(nx, ny)] === 0) uit.push([i, int(nx, ny), false, -1]);
        if (inB(nx, ny) && inB(jx, jy) && bord[int(nx, ny)] === 3 - wie && bord[int(jx, jy)] === 0) uit.push([i, int(jx, jy), true, int(nx, ny)]);
      }
    }
    return uit;
  }
  function heeftZet(wie) { return zettenLijst(wie).length > 0; }
  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (gekozen < 0) { if (bord[i] === 1) gekozen = i; teken(); return; }
    if (i === gekozen) { gekozen = -1; teken(); return; }
    var mv = zettenLijst(1).filter(function (m) { return m[0] === gekozen && m[1] === i; })[0];
    if (!mv) { gekozen = bord[i] === 1 ? i : -1; teken(); return; }
    doeZet(mv, 1);
    if (klaar) return;
    beurt = 2; setTimeout(compZet, 400);
  }
  function doeZet(mv, wie) {
    bord[mv[1]] = wie; bord[mv[0]] = 0;
    if (mv[2]) bord[mv[3]] = 0;
    zetten++; gekozen = -1;
    Speelhal.bezig(zetten);
    teken();
    if (zetten > 220) {
      klaar = true; klad.textContent = "Na heel veel zetten is het gelijkspel.";
      Speelhal.klaar({ score: 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: false, detail: "gelijkspel" });
      teken();
      return;
    }
    if (!heeftZet(2)) { klaar = true; klad.textContent = "De computer zit klem! Je wint."; Speelhal.klaar({ score: 12, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: true, detail: "computer klem" }); teken(); return; }
    if (!heeftZet(1)) { klaar = true; klad.textContent = "Je zit klem. Je verliest."; Speelhal.klaar({ score: 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: false, detail: "je stond klem" }); teken(); }
  }
  function compZet() {
    if (klaar || beurt !== 2) return;
    var lijst = zettenLijst(2);
    if (!lijst.length) { beurt = 1; teken(); return; }
    var slaan = lijst.filter(function (m) { return m[2]; });
    var beste = slaan.length ? slaan[Math.floor(Math.random() * slaan.length)] : lijst[Math.floor(Math.random() * lijst.length)];
    doeZet(beste, 2);
    if (klaar) return;
    beurt = 1; teken();
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button");
      vak.type = "button"; vak.className = "knopje";
      vak.style.cssText = "width:60px;height:60px;border-radius:50%;font-size:1.5rem;background:" +
        (gekozen === i ? "#c7d7ff" : (Math.floor(i / N) + (i % N)) % 2 ? "#f2f5fb" : "#e7edf8") + ";";
      var s = document.createElement("span");
      s.textContent = bord[i] === 1 ? "\u25cf" : bord[i] === 2 ? "\u25cb" : "";
      s.style.color = bord[i] === 1 ? "#2563eb" : "#c0272d";
      vak.appendChild(s);
      (function (idx) { vak.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(vak);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
