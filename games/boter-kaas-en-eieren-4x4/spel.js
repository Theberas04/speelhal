// Boter-kaas-en-eieren 4x4: maak vier op een rij voor de computer dat doet.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, K = 4;
  var bord, klaar, beurt, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 88px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function lijnen() {
    var uit = [], r, c, l;
    for (r = 0; r < N; r++) { for (c = 0; c <= N - K; c++) { l = []; for (var s = 0; s < K; s++) l.push(r * N + c + s); uit.push(l); } }
    for (c = 0; c < N; c++) { for (r = 0; r <= N - K; r++) { l = []; for (var s2 = 0; s2 < K; s2++) l.push((r + s2) * N + c); uit.push(l); } }
    for (r = 0; r <= N - K; r++) for (c = 0; c <= N - K; c++) { l = []; for (var s3 = 0; s3 < K; s3++) l.push((r + s3) * N + c + s3); uit.push(l); }
    for (r = 0; r <= N - K; r++) for (c = K - 1; c < N; c++) { l = []; for (var s4 = 0; s4 < K; s4++) l.push((r + s4) * N + c - s4); uit.push(l); }
    return uit;
  }
  var LIJNEN = lijnen();
  function winnaar(b) {
    for (var i = 0; i < LIJNEN.length; i++) {
      var a = b[LIJNEN[i][0]];
      if (a && a === b[LIJNEN[i][1]] && a === b[LIJNEN[i][2]] && a === b[LIJNEN[i][3]]) return a;
    }
    return b.indexOf(0) < 0 ? 3 : 0;
  }

  function nieuw() {
    bord = new Array(N * N).fill(0);
    klaar = false; beurt = 1; begin = Date.now(); zetten = 0;
    klad.textContent = "Jij bent kruisje en begint. Vier op een rij wint.";
    Speelhal.bezig(0);
    teken();
  }
  function einde(u) {
    klaar = true;
    var gewonnen = u === 1;
    Speelhal.klaar({ score: gewonnen ? 100 : u === 3 ? 30 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten,
      detail: gewonnen ? "Gewonnen!" : u === 3 ? "Gelijk." : "Verloren." });
  }

  function klik(i) {
    if (klaar || beurt !== 1 || bord[i]) return;
    bord[i] = 1; zetten++; teken();
    if (winnaar(bord)) return einde(winnaar(bord));
    beurt = 2; setTimeout(comp, 260);
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var i, win = -1, blok = -1;
    for (i = 0; i < bord.length; i++) { if (!bord[i]) { bord[i] = 2; if (winnaar(bord) === 2) { win = i; bord[i] = 0; break; } bord[i] = 0; } }
    if (win < 0) for (i = 0; i < bord.length; i++) { if (!bord[i]) { bord[i] = 1; if (winnaar(bord) === 1) { blok = i; bord[i] = 0; break; } bord[i] = 0; } }
    var kies = win >= 0 ? win : blok >= 0 ? blok : -1;
    if (kies < 0) {
      var vrij = [0, 5, 10, 15, 3, 6, 9, 12].filter(function (p) { return p < bord.length && !bord[p]; });
      kies = vrij.length ? vrij[Math.floor(Math.random() * vrij.length)] : bord.indexOf(0);
    }
    if (kies < 0) return einde(3);
    bord[kies] = 2; teken();
    var u = winnaar(bord);
    if (u) return einde(u);
    beurt = 1;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:88px;height:88px;font-size:2.4rem;border-radius:12px;background:#fff;color:" +
        (bord[i] === 1 ? "#c0272d" : "#2563eb") + ";";
      knop.textContent = bord[i] === 1 ? "\u2716" : bord[i] === 2 ? "\u25CB" : "";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
