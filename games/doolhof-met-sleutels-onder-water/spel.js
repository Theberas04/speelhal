// Doolhof: onder water -- vind de weg naar de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = 15, CEL = 30;
  var MUUR = "#123b52", VRIJ = "#e6f6fb", SPELER = "#1177dd", UIT = "#b7e0a8", SLEUTELKLEUR = "#e0a800";
  var SLEUTELS_NODIG = 3;
  var doek = document.createElement("canvas");
  doek.width = doek.height = D * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  var pad = document.createElement("div");
  pad.style.cssText = "display:grid;grid-template-columns:repeat(3,56px);grid-auto-rows:56px;gap:.4rem;justify-content:center;margin-top:.5rem";
  vlak.appendChild(meld);
  vlak.appendChild(pad);
  var grid, speler, uitgang, sleutels, zetten, klaar, beginTijd;

  function maakDoolhof() {
    grid = [];
    for (var r = 0; r < D; r++) { grid.push([]); for (var c = 0; c < D; c++) grid[r].push(1); }
    grid[1][1] = 0;
    var stapel = [[1, 1]], stappen = 0, richt = [[2, 0], [-2, 0], [0, 2], [0, -2]];
    while (stapel.length && stappen++ < 4000) {
      var cur = stapel[stapel.length - 1], opties = [];
      for (var i = 0; i < 4; i++) {
        var nr = cur[0] + richt[i][0], nc = cur[1] + richt[i][1];
        if (nr > 0 && nc > 0 && nr < D - 1 && nc < D - 1 && grid[nr][nc] === 1) opties.push([nr, nc]);
      }
      if (opties.length) {
        var k = opties[Math.floor(Math.random() * opties.length)];
        grid[(cur[0] + k[0]) / 2][(cur[1] + k[1]) / 2] = 0;
        grid[k[0]][k[1]] = 0;
        stapel.push(k);
      } else stapel.pop();
    }
  }

  function vrijeCellen() {
    var uit = [];
    for (var r = 1; r < D - 1; r++) for (var c = 1; c < D - 1; c++) if (!grid[r][c]) uit.push([r, c]);
    return uit;
  }

  function nieuw() {
    maakDoolhof();
    speler = { r: 1, c: 1 }; uitgang = { r: D - 2, c: D - 2 };
    sleutels = {}; zetten = 0; klaar = false; beginTijd = 0;
    if (SLEUTELS_NODIG) {
      var vrij = vrijeCellen().filter(function (p) { return !(p[0] === 1 && p[1] === 1) && !(p[0] === D - 2 && p[1] === D - 2); });
      for (var i = 0; i < SLEUTELS_NODIG && vrij.length; i++) {
        var k = vrij.splice(Math.floor(Math.random() * vrij.length), 1)[0];
        sleutels[k[0] + "," + k[1]] = true;
      }
    }
    meld.textContent = SLEUTELS_NODIG ? "Pak eerst alle sleutels, loop dan naar de uitgang." : "Loop naar de uitgang rechtsonder.";
    Speelhal.bezig(0);
    teken();
  }

  function stap(dr, dc) {
    if (klaar) return;
    var nr = speler.r + dr, nc = speler.c + dc;
    if (nr < 0 || nc < 0 || nr >= D || nc >= D || grid[nr][nc] === 1) return;
    if (!beginTijd) beginTijd = Date.now();
    speler = { r: nr, c: nc }; zetten += 1;
    delete sleutels[speler.r + "," + speler.c];
    Speelhal.bezig(zetten);
    teken();
    if (speler.r === uitgang.r && speler.c === uitgang.c) {
      if (Object.keys(sleutels).length) { meld.textContent = "Je mist nog sleutels!"; return; }
      klaar = true;
      meld.textContent = "Je bent er in " + zetten + " stappen!";
      Speelhal.klaar({ score: 0, tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " stappen" });
    }
  }

  function teken() {
    stift.fillStyle = MUUR; stift.fillRect(0, 0, doek.width, doek.height);
    stift.fillStyle = VRIJ;
    for (var r = 0; r < D; r++) for (var c = 0; c < D; c++) if (!grid[r][c]) stift.fillRect(c * CEL, r * CEL, CEL, CEL);
    stift.fillStyle = UIT; stift.fillRect(uitgang.c * CEL, uitgang.r * CEL, CEL, CEL);
    stift.fillStyle = SLEUTELKLEUR;
    for (var k in sleutels) {
      var p = k.split(",");
      stift.beginPath(); stift.arc(+p[1] * CEL + CEL / 2, +p[0] * CEL + CEL / 2, CEL * 0.28, 0, Math.PI * 2); stift.fill();
    }
    stift.fillStyle = SPELER;
    stift.beginPath(); stift.arc(speler.c * CEL + CEL / 2, speler.r * CEL + CEL / 2, CEL * 0.36, 0, Math.PI * 2); stift.fill();
  }

  function knop(tekst, dr, dc) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein"; b.textContent = tekst;
    b.style.cssText = "min-height:56px;font-size:1.3rem;font-weight:700";
    b.addEventListener("click", function () { stap(dr, dc); });
    return b;
  }
  function leeg() { return document.createElement("span"); }
  pad.appendChild(leeg()); pad.appendChild(knop("\u2191", -1, 0)); pad.appendChild(leeg());
  pad.appendChild(knop("\u2190", 0, -1)); pad.appendChild(leeg()); pad.appendChild(knop("\u2192", 0, 1));
  pad.appendChild(leeg()); pad.appendChild(knop("\u2193", 1, 0)); pad.appendChild(leeg());

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") stap(-1, 0);
    else if (k === "arrowdown" || k === "s") stap(1, 0);
    else if (k === "arrowleft" || k === "a") stap(0, -1);
    else if (k === "arrowright" || k === "d") stap(0, 1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
