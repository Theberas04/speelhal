// Vier op een rij extra: een groot bord (9 bij 8) tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 9, H = 8, CEL = 42;
  var bord, klaar, beurt, zetten, begin, token = 0;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", " + CEL + "px)";
  rooster.style.gap = "3px";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(uitleg);

  function nieuw() {
    token++;
    bord = [];
    for (var r = 0; r < H; r++) { bord.push([]); for (var c = 0; c < B; c++) bord[r].push(0); }
    klaar = false; beurt = 1; zetten = 0; begin = Date.now();
    uitleg.textContent = "Jij bent rood. Tik op een kolom om te laten vallen.";
    Speelhal.bezig(0);
    teken();
  }

  function drop(kol) {
    if (klaar || beurt !== 1) return;
    var rij = -1;
    for (var r = H - 1; r >= 0; r--) if (!bord[r][kol]) { rij = r; break; }
    if (rij < 0) return;
    bord[rij][kol] = 1; zetten++;
    teken();
    if (win(1)) return einde(1);
    if (vol()) return einde(0);
    beurt = 2;
    var mijn = token;
    setTimeout(function () { if (mijn === token) ai(); }, 350);
  }

  function ai() {
    if (klaar) return;
    var kol = besteZet(2);
    if (kol < 0) kol = besteZet(1);
    if (kol < 0) { var vrij = []; for (var c = 0; c < B; c++) if (!bord[0][c]) vrij.push(c); kol = vrij[Math.floor(Math.random() * vrij.length)]; }
    var rij = -1;
    for (var r = H - 1; r >= 0; r--) if (!bord[r][kol]) { rij = r; break; }
    bord[rij][kol] = 2;
    teken();
    if (win(2)) return einde(2);
    if (vol()) return einde(0);
    beurt = 1;
  }

  function besteZet(speler) {
    for (var c = 0; c < B; c++) {
      var r = -1;
      for (var rr = H - 1; rr >= 0; rr--) if (!bord[rr][c]) { r = rr; break; }
      if (r < 0) continue;
      bord[r][c] = speler;
      var w = win(speler);
      bord[r][c] = 0;
      if (w) return c;
    }
    return -1;
  }

  function win(s) {
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (bord[r][c] !== s) continue;
      if (c + 3 < B && bord[r][c + 1] === s && bord[r][c + 2] === s && bord[r][c + 3] === s) return true;
      if (r + 3 < H && bord[r + 1][c] === s && bord[r + 2][c] === s && bord[r + 3][c] === s) return true;
      if (r + 3 < H && c + 3 < B && bord[r + 1][c + 1] === s && bord[r + 2][c + 2] === s && bord[r + 3][c + 3] === s) return true;
      if (r + 3 < H && c - 3 >= 0 && bord[r + 1][c - 1] === s && bord[r + 2][c - 2] === s && bord[r + 3][c - 3] === s) return true;
    }
    return false;
  }
  function vol() { for (var c = 0; c < B; c++) if (!bord[0][c]) return false; return true; }

  function einde(uitslag) {
    klaar = true;
    var gewonnen = uitslag === 1;
    Speelhal.klaar({
      score: gewonnen ? 500 : (uitslag === 0 ? 100 : 0),
      tijdMs: Date.now() - begin, zetten: zetten, gewonnen: gewonnen,
      detail: gewonnen ? "jij maakte vier op een rij" : (uitslag === 0 ? "gelijkspel" : "de computer won")
    });
    uitleg.textContent = gewonnen ? "Gewonnen!" : (uitslag === 0 ? "Gelijkspel." : "De computer won.");
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var v = document.createElement("button");
      v.type = "button";
      v.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;border-radius:50%;border:none;cursor:pointer;padding:0;" +
        "background:" + (bord[r][c] === 0 ? "#eef1f9" : (bord[r][c] === 1 ? "#c0272d" : "#f59e0b")) + ";";
      (function (cc) { v.addEventListener("click", function () { drop(cc); }); })(c);
      rooster.appendChild(v);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
