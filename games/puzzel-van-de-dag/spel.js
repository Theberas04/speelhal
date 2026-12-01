
// Puzzel van de dag: elke dag dezelfde mini-sudoku (4 bij 4).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var BASIS = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]];
  var zaad, oplossing, bord, gekozen, klaarVlag;
  var datum = new Date();
  var sleutel = datum.getFullYear() * 10000 + (datum.getMonth() + 1) * 100 + datum.getDate();

  function rng() { zaad = (zaad * 1103515245 + 12345) & 0x7fffffff; return zaad / 0x7fffffff; }

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 62px)";
  rooster.style.gap = "6px";
  var klad = document.createElement("p");
  klad.className = "klad";
  var cijfers = document.createElement("p");
  var hint = document.createElement("p");
  hint.className = "klad";
  vlak.appendChild(klad);
  vlak.appendChild(rooster);
  vlak.appendChild(cijfers);
  vlak.appendChild(hint);

  function maakOplossing() {
    zaad = sleutel;
    var r = [0, 1, 2, 3];
    for (var i = 3; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; }
    var c = [0, 1, 2, 3];
    for (var a = 3; a > 0; a--) { var b = Math.floor(rng() * (a + 1)); var t2 = c[a]; c[a] = c[b]; c[b] = t2; }
    var o = [];
    for (var y = 0; y < 4; y++) { o.push([]); for (var x = 0; x < 4; x++) o[y].push(BASIS[r[y]][c[x]]); }
    oplossing = o;
  }

  function nieuw() {
    maakOplossing();
    bord = [];
    for (var y = 0; y < 4; y++) { bord.push([]); for (var x = 0; x < 4; x++) bord[y].push(0); }
    zaad = sleutel + 7;
    var weg = 0, doel = 8;
    while (weg < doel) {
      var y2 = Math.floor(rng() * 4), x2 = Math.floor(rng() * 4);
      if (bord[y2][x2] === 0 && rng() < 0.75) { bord[y2][x2] = oplossing[y2][x2]; weg++; }
    }
    gekozen = null; klaarVlag = false;
    klad.textContent = "Vul de lege vakjes; elk cijfer 1-4 precies één keer per rij, kolom en blok.";
    hint.textContent = "";
    Speelhal.bezig(0);
    teken();
  }

  function kiesRij(x, y) { if (klaarVlag || bord[y][x] !== 0) return; gekozen = { x: x, y: y }; teken(); }
  function zetCijfer(n) { if (!gekozen || klaarVlag) return; bord[gekozen.y][gekozen.x] = n; gekozen = null; teken(); controleer(); }

  function compleet() {
    for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) if (bord[y][x] === 0) return false;
    return true;
  }
  function goed() {
    for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) if (bord[y][x] !== oplossing[y][x]) return false;
    return true;
  }
  function controleer() {
    if (!compleet()) return;
    klaarVlag = true;
    var ok = goed();
    hint.textContent = ok ? "Opgelost!" : "Nog niet goed; druk op Opnieuw.";
    Speelhal.klaar({ score: ok ? 1 : 0, gewonnen: ok, detail: ok ? "puzzel van de dag opgelost" : "niet opgelost" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:62px;height:62px;font-size:1.5rem;border-radius:8px;" +
        (gekozen && gekozen.x === x && gekozen.y === y ? "background:#2563eb;color:#fff;" : "background:#fff;");
      b.textContent = bord[y][x] ? String(bord[y][x]) : "";
      (function (xx, yy) { b.addEventListener("click", function () { kiesRij(xx, yy); }); })(x, y);
      rooster.appendChild(b);
    }
    cijfers.innerHTML = "";
    for (var n = 1; n <= 4; n++) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein"; k.textContent = String(n);
      (function (nn) { k.addEventListener("click", function () { zetCijfer(nn); }); })(n);
      cijfers.appendChild(k);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
