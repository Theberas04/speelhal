// Vier op een rij tegen een computer die kijkt wat jij zou kunnen winnen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 7, H = 6, bord, klaar, bezig, gewonnen = 0, verloren = 0, gelijk = 0;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 52px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    bord = [];
    for (var y = 0; y < H; y++) bord.push(new Array(B).fill(0));
    klaar = false; bezig = false;
    klad.textContent = "Jij bent geel en begint. Winst " + gewonnen + " - " + verloren + " verlies - " + gelijk + " gelijk.";
    Speelhal.bezig(gewonnen);
    teken();
  }

  function plek(x) {
    for (var y = H - 1; y >= 0; y--) if (!bord[y][x]) return y;
    return -1;
  }
  function vier(y, x, wie) {
    var richtingen = [[1, 0], [0, 1], [1, 1], [1, -1]];
    for (var d = 0; d < 4; d++) {
      var aantal = 1;
      for (var teken = -1; teken <= 1; teken += 2) {
        for (var s = 1; s < 4; s++) {
          var ny = y + richtingen[d][0] * s * teken, nx = x + richtingen[d][1] * s * teken;
          if (ny < 0 || nx < 0 || ny >= H || nx >= B || bord[ny][nx] !== wie) break;
          aantal++;
        }
      }
      if (aantal >= 4) return true;
    }
    return false;
  }
  function vol() { return bord[0].every(function (w) { return w; }); }

  function computer() {
    var x, y, kandidaten = [];
    for (x = 0; x < B; x++) if (plek(x) >= 0) kandidaten.push(x);
    // eerst zelf winnen, dan jou tegenhouden, dan in het midden blijven
    for (var beurt = 2; beurt >= 1; beurt--) {
      for (var i = 0; i < kandidaten.length; i++) {
        x = kandidaten[i]; y = plek(x);
        bord[y][x] = beurt;
        var raak = vier(y, x, beurt);
        bord[y][x] = 0;
        if (raak) return x;
      }
    }
    kandidaten.sort(function (a, b) { return Math.abs(3 - a) - Math.abs(3 - b); });
    return kandidaten[0];
  }

  function gooi(x) {
    if (klaar || bezig) return;
    var y = plek(x);
    if (y < 0) return;
    bord[y][x] = 1;
    teken();
    if (einde(y, x, 1)) return;
    bezig = true;
    setTimeout(function () {
      var cx = computer();
      var cy = plek(cx);
      bord[cy][cx] = 2;
      teken();
      bezig = false;
      einde(cy, cx, 2);
    }, 420);
  }

  function einde(y, x, wie) {
    if (vier(y, x, wie)) {
      klaar = true;
      if (wie === 1) { gewonnen++; klad.textContent = "Vier op een rij! Klik op Opnieuw."; }
      else { verloren++; klad.textContent = "De computer had er vier. Klik op Opnieuw."; }
      Speelhal.klaar({ score: gewonnen * 10, gewonnen: wie === 1, detail: "stand " + gewonnen + "-" + verloren });
      return true;
    }
    if (vol()) {
      klaar = true; gelijk++;
      klad.textContent = "Vol. Gelijk. Klik op Opnieuw.";
      Speelhal.klaar({ score: gewonnen * 10, gewonnen: false, detail: "vol" });
      return true;
    }
    return false;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var x = 0; x < B; x++) {
      var kolom = document.createElement("div");
      kolom.style.cssText = "display:grid;gap:4px;cursor:pointer";
      for (var y = 0; y < H; y++) {
        var vak = document.createElement("div");
        vak.style.cssText = "width:52px;height:52px;border-radius:50%;background:" +
          (bord[y][x] === 1 ? "#f7c948" : bord[y][x] === 2 ? "#ef5350" : "#eef1f9");
        kolom.appendChild(vak);
      }
      (function (index) { kolom.addEventListener("click", function () { gooi(index); }); })(x);
      rooster.appendChild(kolom);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
