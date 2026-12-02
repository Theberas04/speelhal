// Amazone: schuif als een koningin en schiet daarna een pijl in een leeg vak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var bord, gekozen, doelen, fase, beurt, klaar, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 66px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function ix(a, b) { return (a >= 0 && a < N && b >= 0 && b < N) ? b * N + a : -1; }
  function stappen(i) {
    var x = i % N, y = Math.floor(i / N), uit = [], b;
    [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (d) {
      var nx = x + d[0], ny = y + d[1];
      while (ix(nx, ny) >= 0) {
        var v = ny * N + nx;
        if (bord[v]) break;
        uit.push(v); nx += d[0]; ny += d[1];
      }
    });
    return uit;
  }
  function heeft(w) {
    for (var i = 0; i < bord.length; i++) if (bord[i] === w && stappen(i).length) return true;
    return false;
  }
  function nieuw() {
    bord = new Array(N * N).fill(0);
    bord[4 * N + 1] = 1; bord[4 * N + 4] = 1;
    bord[1 * N + 1] = 2; bord[1 * N + 4] = 2;
    gekozen = -1; doelen = []; fase = "kies"; beurt = 1; klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Kies een amazone, verplaats hem en schiet een pijl. Wie niet meer kan, verliest.";
    Speelhal.bezig(0);
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (fase === "kies" || fase === "verplaats") {
      if (bord[i] === 1) { gekozen = i; doelen = stappen(i); fase = "verplaats"; teken(); return; }
      if (fase === "verplaats" && doelen.indexOf(i) >= 0) {
        bord[i] = 1; bord[gekozen] = 0; gekozen = i; doelen = stappen(i); fase = "pijl"; teken();
      }
      return;
    }
    if (fase === "pijl" && doelen.indexOf(i) >= 0) {
      bord[i] = 3; gekozen = -1; doelen = []; fase = "kies"; zetten++; teken();
      if (!heeft(2)) return einde(true, "De computer kan niet meer!");
      beurt = 2; setTimeout(zwart, 320);
    }
  }
  function zwart() {
    if (klaar || beurt !== 2) return;
    var opties = [], i;
    for (i = 0; i < bord.length; i++) if (bord[i] === 2) stappen(i).forEach(function (n) { opties.push({ van: i, naar: n }); });
    if (!opties.length) return einde(true, "De computer kan niet meer!");
    var kies = opties[Math.floor(Math.random() * opties.length)];
    bord[kies.naar] = 2; bord[kies.van] = 0;
    var pijlen = stappen(kies.naar);
    if (pijlen.length) bord[pijlen[Math.floor(Math.random() * pijlen.length)]] = 3;
    zetten++; teken();
    if (!heeft(1)) return einde(false, "Je kunt niet meer!");
    beurt = 1;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var achter = "#eef1f8";
      if (bord[i] === 3) achter = "#8a93a8";
      if (bord[i] === 1) achter = "#2563eb";
      if (bord[i] === 2) achter = "#c0272d";
      if (bord[i] === 0 && doelen.indexOf(i) >= 0) achter = "#ffe7a3";
      knop.style.cssText = "width:66px;height:66px;border-radius:10px;background:" + achter + ";border-color:#c9cdda;";
      knop.textContent = bord[i] === 1 || bord[i] === 2 ? "\u265B" : bord[i] === 3 ? "\u2192" : "";
      knop.style.color = bord[i] === 3 ? "#3a4152" : "#fff";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
    klad.textContent = fase === "pijl" ? "Schiet nu een pijl in een geel vak." : "Kies een amazone en een geel vak.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
