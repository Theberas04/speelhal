// Bordspel: vier op een rij tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 7, H = 6, ik = 1, pc = 2;
  var bord, klaar, beurt, zetten, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 44px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function onderste(kol) {
    for (var r = H - 1; r >= 0; r--) if (!bord[r * B + kol]) return r * B + kol;
    return -1;
  }
  function val(kol, wie) {
    var p = onderste(kol);
    if (p < 0) return -1;
    bord[p] = wie;
    return p;
  }
  function wint(wie) {
    var richtingen = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (bord[r * B + c] !== wie) continue;
      for (var d = 0; d < richtingen.length; d++) {
        var dr = richtingen[d][0], dc = richtingen[d][1], tel = 1, rr = r + dr, cc = c + dc;
        while (rr >= 0 && rr < H && cc >= 0 && cc < B && bord[rr * B + cc] === wie) { tel++; rr += dr; cc += dc; }
        if (tel >= 4) return true;
      }
    }
    return false;
  }
  function vol() { for (var i = 0; i < B * H; i++) if (!bord[i]) return false; return true; }

  function nieuw() {
    bord = new Array(B * H).fill(0);
    klaar = false; beurt = ik; zetten = 0; begin = Date.now();
    klad.textContent = "Jij bent rood. Kies een kolom.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(kol) {
    if (klaar || beurt !== ik) return;
    if (onderste(kol) < 0) return;
    val(kol, ik); zetten++;
    teken();
    if (wint(ik)) return einde(true);
    if (vol()) return einde(false);
    beurt = pc;
    setTimeout(computerZet, 300);
  }

  function computerZet() {
    if (klaar || beurt !== pc) return;
    var kol = kies();
    val(kol, pc); zetten++;
    teken();
    if (wint(pc)) return einde(false);
    if (vol()) return einde(false);
    beurt = ik;
  }

  function kies() {
    var geldig = [];
    for (var k = 0; k < B; k++) if (onderste(k) >= 0) geldig.push(k);
    for (var i = 0; i < geldig.length; i++) {
      var p = onderste(geldig[i]);
      bord[p] = pc; var w = wint(pc); bord[p] = 0;
      if (w) return geldig[i];
    }
    for (var j = 0; j < geldig.length; j++) {
      var q = onderste(geldig[j]);
      bord[q] = ik; var ww = wint(ik); bord[q] = 0;
      if (ww) return geldig[j];
    }
    return geldig[Math.floor(Math.random() * geldig.length)];
  }

  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({
      score: gewonnen ? 100 : 0,
      tijdMs: Date.now() - begin,
      zetten: zetten,
      gewonnen: gewonnen,
      detail: gewonnen ? "vier op een rij!" : "de computer won"
    });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < B * H; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:44px;height:44px;border-radius:50%;border:1px solid #e6e8f0;background:" +
        (bord[i] === ik ? "#dc2626" : bord[i] === pc ? "#f5b301" : "#eef1f8") + ";";
      (function (kol) { b.addEventListener("click", function () { klik(kol); }); })(i % B);
      rooster.appendChild(b);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
