// Doorgang: blokkeer de doorgang van je tegenstander (kleine quoridor).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, IK = 0, COMP = 1, MUREN = 3;
  var pos, wallV, wallH, mijnMuren, compMuren, klaar, begin, beurt;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:400px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var stand = document.createElement("p");
  stand.style.cssText = "margin:0;font-weight:700;";
  kader.appendChild(stand);
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:0;";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function celgrootte(j) { return j % 2 === 0 ? "42px" : "12px"; }
  function spoor() { var s = ""; for (var j = 0; j < 2 * N - 1; j++) s += celgrootte(j) + " "; return s; }
  function idx(r, c) { return r * N + c; }
  function rij(i) { return Math.floor(i / N); }
  function kol(i) { return i % N; }
  function buurVrij(r, c, nr, nk) {
    if (nr < 0 || nk < 0 || nr >= N || nk >= N) return false;
    if (nr === r && nk === c + 1) return !wallV[r][c];
    if (nr === r && nk === c - 1) return !wallV[r][c - 1];
    if (nr === r + 1 && nk === c) return !wallH[r][c];
    if (nr === r - 1 && nk === c) return !wallH[r - 1][c];
    return false;
  }
  function kanBereiken(wie) {
    var start = pos[wie], doelrij = wie === IK ? 0 : N - 1;
    var gezien = {}; gezien[start] = true; var wacht = [start];
    while (wacht.length) {
      var i = wacht.shift();
      if (rij(i) === doelrij) return true;
      var r = rij(i), c = kol(i);
      [[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(function (n) {
        var j = idx(n[0], n[1]);
        if (!gezien[j] && buurVrij(r, c, n[0], n[1])) { gezien[j] = true; wacht.push(j); }
      });
    }
    return false;
  }
  function teken() {
    rooster.style.gridTemplateColumns = spoor();
    rooster.style.gridTemplateRows = spoor();
    rooster.innerHTML = "";
    for (var gr = 0; gr < 2 * N - 1; gr++) for (var gc = 0; gc < 2 * N - 1; gc++) {
      var d = document.createElement("div");
      if (gr % 2 === 0 && gc % 2 === 0) {
        var r = gr / 2, c = gc / 2;
        d.style.cssText = "background:#eef1f9;border:1px solid #dde3f0;display:grid;place-items:center;";
        if (pos[IK] === idx(r, c) || pos[COMP] === idx(r, c)) {
          var p = document.createElement("span");
          p.style.cssText = "width:66%;height:66%;border-radius:50%;background:" + (pos[IK] === idx(r, c) ? "#2563eb" : "#dc2626") + ";";
          d.appendChild(p);
        } else if (beurt === IK) {
          (function (rr, cc) { d.style.cursor = "pointer"; d.addEventListener("click", function () { stap(rr, cc); }); })(r, c);
        }
      } else if (gr % 2 === 0) {
        var c2 = (gc - 1) / 2, r2 = gr / 2;
        if (wallV[r2][c2]) d.style.background = "#111827";
        else if (beurt === IK && mijnMuren > 0) { (function (rr, cc) { d.style.cursor = "pointer"; d.addEventListener("click", function () { muurV(rr, cc); }); })(r2, c2); }
      } else if (gc % 2 === 0) {
        var r3 = (gr - 1) / 2, c3 = gc / 2;
        if (wallH[r3][c3]) d.style.background = "#111827";
        else if (beurt === IK && mijnMuren > 0) { (function (rr, cc) { d.style.cursor = "pointer"; d.addEventListener("click", function () { muurH(rr, cc); }); })(r3, c3); }
      }
      rooster.appendChild(d);
    }
    stand.textContent = "Jouw muren: " + mijnMuren + " -- computer: " + compMuren;
    tussen.textContent = beurt === IK ? "Loop naar boven of zet een muur." : "De computer denkt.";
  }
  function stap(r, c) {
    if (klaar || beurt !== IK) return;
    var r0 = rij(pos[IK]), c0 = kol(pos[IK]);
    if (idx(r, c) === pos[COMP]) return;
    if (!buurVrij(r0, c0, r, c)) return;
    pos[IK] = idx(r, c);
    if (rij(pos[IK]) === 0) return einde(true);
    beurt = COMP; teken(); setTimeout(compZet, 600);
  }
  function muurV(r, c) {
    if (beurt !== IK || mijnMuren <= 0) return;
    wallV[r][c] = true;
    if (!kanBereiken(IK) || !kanBereiken(COMP)) { wallV[r][c] = false; tussen.textContent = "Die muur sluit alles af."; return; }
    mijnMuren--; teken(); beurt = COMP; setTimeout(compZet, 600);
  }
  function muurH(r, c) {
    if (beurt !== IK || mijnMuren <= 0) return;
    wallH[r][c] = true;
    if (!kanBereiken(IK) || !kanBereiken(COMP)) { wallH[r][c] = false; tussen.textContent = "Die muur sluit alles af."; return; }
    mijnMuren--; teken(); beurt = COMP; setTimeout(compZet, 600);
  }
  function compZet() {
    if (klaar) return;
    var r = rij(pos[COMP]), c = kol(pos[COMP]);
    var stappen = [[r+1,c],[r,c-1],[r,c+1],[r-1,c]];
    for (var s = 0; s < stappen.length; s++) {
      var n = stappen[s];
      if (buurVrij(r, c, n[0], n[1]) && idx(n[0], n[1]) !== pos[IK]) { pos[COMP] = idx(n[0], n[1]); break; }
    }
    if (rij(pos[COMP]) === N - 1) return einde(false);
    // af en toe een muur voor de speler
    if (compMuren > 0 && Math.random() < 0.4) {
      var pr = rij(pos[IK]) - 1, pc = kol(pos[IK]);
      if (pr >= 0) { wallH[pr][pc] = true; if (!kanBereiken(IK) || !kanBereiken(COMP)) wallH[pr][pc] = false; else compMuren--; }
    }
    beurt = IK; teken();
  }
  function einde(gewonnen) {
    klaar = true;
    tussen.textContent = gewonnen ? "Je bent bovenaan gekomen!" : "De computer kwam onderaan.";
    Speelhal.klaar({ score: gewonnen ? 1 : 0, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: gewonnen ? "doorgang bereikt" : "tegenstander kwam eerst" });
  }
  function nieuw() {
    pos = [idx(N - 1, 2), idx(0, 2)];
    wallV = []; wallH = [];
    for (var r = 0; r < N; r++) { wallV.push(new Array(N).fill(false)); wallH.push(new Array(N).fill(false)); }
    mijnMuren = MUREN; compMuren = MUREN; klaar = false; beurt = IK; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();