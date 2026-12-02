// Bordspel: doorgeefschaak; een verkorte schaakpartij tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord, klaar, beurt, gekozen, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(8, 42px)";
  rooster.style.gap = "1px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var LETTER = { P: "P", R: "R", N: "P", B: "L", Q: "D", K: "K" };
  function letter(p) { return p.t === "N" ? "P" : p.t === "B" ? "L" : p.t === "Q" ? "D" : p.t; }

  function start() {
    var opstelling = ["R", "N", "B", "Q", "K", "B", "N", "R"];
    bord = new Array(64).fill(null);
    for (var x = 0; x < 8; x++) {
      bord[x] = { t: opstelling[x], k: "b" };
      bord[8 + x] = { t: "P", k: "b" };
      bord[48 + x] = { t: "P", k: "w" };
      bord[56 + x] = { t: opstelling[x], k: "w" };
    }
    if (false) { bord[3] = null; bord[0] = null; bord[7] = null; }
  }

  function nieuw() {
    start();
    klaar = false; beurt = 1; gekozen = -1; begin = Date.now(); zetten = 0;
    klad.textContent = "Tik een eigen stuk en daarna een vak. Wie de koning slaat, wint.";
    Speelhal.bezig(0);
    teken();
  }

  function vak(nx, ny) { return nx >= 0 && ny >= 0 && nx < 8 && ny < 8; }

  function zettenVan(i) {
    var p = bord[i], uit = [], x = i % 8, y = Math.floor(i / 8), d;
    function vrij(nx, ny) { return vak(nx, ny) && (!bord[ny * 8 + nx] || bord[ny * 8 + nx].k !== p.k); }
    if (p.t === "P") {
      var dir = p.k === "w" ? -1 : 1, startRij = p.k === "w" ? 6 : 1;
      if (vak(x, y + dir) && !bord[(y + dir) * 8 + x]) uit.push((y + dir) * 8 + x);
      if (y === startRij && !bord[(y + dir) * 8 + x] && !bord[(y + 2 * dir) * 8 + x]) uit.push((y + 2 * dir) * 8 + x);
      [-1, 1].forEach(function (dx) {
        var ny = y + dir;
        if (vak(x + dx, ny) && bord[ny * 8 + (x + dx)] && bord[ny * 8 + (x + dx)].k !== p.k) uit.push(ny * 8 + (x + dx));
      });
      return uit;
    }
    if (p.t === "N") {
      [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(function (s) {
        if (vrij(x + s[0], y + s[1])) uit.push((y + s[1]) * 8 + (x + s[0]));
      });
      return uit;
    }
    if (p.t === "K") {
      [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) {
        if (vrij(x + s[0], y + s[1])) uit.push((y + s[1]) * 8 + (x + s[0]));
      });
      return uit;
    }
    var richtingen = [];
    if (p.t === "R" || p.t === "Q") richtingen = richtingen.concat([[1, 0], [-1, 0], [0, 1], [0, -1]]);
    if (p.t === "B" || p.t === "Q") richtingen = richtingen.concat([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
    richtingen.forEach(function (r) {
      var nx = x + r[0], ny = y + r[1];
      while (vak(nx, ny)) {
        if (!bord[ny * 8 + nx]) uit.push(ny * 8 + nx);
        else { if (bord[ny * 8 + nx].k !== p.k) uit.push(ny * 8 + nx); break; }
        nx += r[0]; ny += r[1];
      }
    });
    return uit;
  }

  function doeZet(van, naar) {
    var geslagen = bord[naar];
    bord[naar] = bord[van]; bord[van] = null;
    zetten++;
    if (geslagen && geslagen.t === "K") { klaar = true; Speelhal.klaar({ score: geslagen.k === "b" ? 1 : 0, gewonnen: geslagen.k === "b", zetten: zetten, tijdMs: Date.now() - begin, detail: geslagen.k === "b" ? "Je sloeg de koning!" : "Je koning viel." }); return true; }
    return false;
  }

  function spelerKlik(i) {
    if (klaar || beurt !== 1) return;
    if (bord[i] && bord[i].k === "w") { gekozen = i; teken(); return; }
    if (gekozen >= 0 && zettenVan(gekozen).indexOf(i) >= 0) {
      if (doeZet(gekozen, i)) return;
      gekozen = -1; beurt = 2; teken();
      setTimeout(compDoe, 350);
      return;
    }
    teken();
  }

  function alleCompZetten() {
    var uit = [], i;
    for (i = 0; i < 64; i++) if (bord[i] && bord[i].k === "b") {
      zettenVan(i).forEach(function (j) { uit.push([i, j, bord[j] ? bord[j].t : ""]); });
    }
    return uit;
  }
  function compDoe() {
    if (klaar || beurt !== 2) return;
    var opties = alleCompZetten();
    if (!opties.length) { klaar = true; Speelhal.klaar({ score: 1, gewonnen: true, zetten: zetten, tijdMs: Date.now() - begin, detail: "De computer kan niet meer zetten." }); return; }
    var waarde = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 100 };
    opties.sort(function (a, b) { return (waarde[b[2]] || 0) - (waarde[a[2]] || 0); });
    var beste = waarde[opties[0][2]] || 0;
    var kandidaten = opties.filter(function (o) { return (waarde[o[2]] || 0) === beste; });
    var mv = kandidaten[Math.floor(Math.random() * kandidaten.length)];
    if (doeZet(mv[0], mv[1])) return;
    beurt = 1; teken();
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 64; i++) {
      var x = i % 8, y = Math.floor(i / 8);
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      var donker = (x + y) % 2 === 1;
      kn.style.cssText = "width:42px;height:42px;font:700 1.05rem system-ui;padding:0;border-radius:6px;background:" +
        (donker ? "#d9e2f3" : "#f4f7fd") + ";" + (gekozen === i ? "outline:3px solid #0f9d58;" : "");
      if (bord[i]) { kn.textContent = letter(bord[i]); kn.style.color = bord[i].k === "w" ? "#2563eb" : "#c0272d"; }
      else kn.textContent = "";
      (function (idx) { kn.addEventListener("click", function () { spelerKlik(idx); }); })(i);
      rooster.appendChild(kn);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
