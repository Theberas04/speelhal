(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var bord, gekozen, beurt, klaar, begintijd, zetten;

  var klad = document.createElement("p");
  klad.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", minmax(64px, 78px))";
  rooster.style.gap = "4px";
  vlak.appendChild(kop());
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function kop() {
    var h = document.createElement("h2");
    h.style.cssText = "font-size:1.05rem;margin:.2rem 0;text-align:center;";
    h.textContent = "Jij bent \u25cf en schuift omhoog. De computer is \u25cb.";
    return h;
  }

  function donker(i) { return (i % N + Math.floor(i / N)) % 2 === 1; }

  function nieuw() {
    bord = [];
    for (var i = 0; i < N * N; i++) bord.push("");
    bord[1] = "O"; bord[3] = "O"; bord[4] = "O";
    bord[9] = "X"; bord[12] = "X"; bord[14] = "X";
    gekozen = -1; beurt = "speler"; klaar = false; begintijd = Date.now(); zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function diag(i) {
    var xi = i % N, yi = Math.floor(i / N), uit = [];
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (d) {
      var nx = xi + d[0], ny = yi + d[1];
      if (nx >= 0 && ny >= 0 && nx < N && ny < N) uit.push({ i: ny * N + nx, dx: d[0], dy: d[1] });
    });
    return uit;
  }

  function zettenVan(i, speler) {
    var uit = [], s = bord[i];
    diag(i).forEach(function (d) {
      var vooruit = speler === "speler" ? d.dy < 0 : d.dy > 0;
      if (vooruit && !bord[d.i]) uit.push({ naar: d.i, vang: -1 });
      if (bord[d.i] && bord[d.i] !== s) {
        var nx = d.i % N + d.dx, ny = Math.floor(d.i / N) + d.dy;
        if (nx >= 0 && ny >= 0 && nx < N && ny < N) {
          var v = ny * N + nx;
          if (!bord[v]) uit.push({ naar: v, vang: d.i });
        }
      }
    });
    return uit;
  }

  function klik(i) {
    if (klaar || beurt !== "speler") return;
    if (gekozen < 0) {
      if (bord[i] === "X") { gekozen = i; teken(); }
      return;
    }
    if (bord[i] === "X") { gekozen = i; teken(); return; }
    var opties = zettenVan(gekozen, "speler");
    var z = null;
    for (var j = 0; j < opties.length; j++) if (opties[j].naar === i) z = opties[j];
    if (!z) return;
    bord[z.naar] = "X"; bord[gekozen] = "";
    if (z.vang >= 0) bord[z.vang] = "";
    gekozen = -1; zetten++;
    naZet();
  }

  function tel(sp) {
    var n = 0;
    for (var i = 0; i < N * N; i++) if (bord[i] === sp) n++;
    return n;
  }

  function kanSpelen(sp) {
    for (var i = 0; i < N * N; i++) if (bord[i] === sp && zettenVan(i, sp === "X" ? "speler" : "computer").length) return true;
    return false;
  }

  function naZet() {
    teken();
    if (tel("O") === 0) return einde(true, "je sloeg alle stukken van de computer");
    if (!kanSpelen("O")) return einde(true, "de computer kan niet meer");
    beurt = "computer";
    setTimeout(function () { if (!klaar) computer(); }, 550);
  }

  function computer() {
    if (klaar) return;
    var alle = [];
    for (var i = 0; i < N * N; i++) if (bord[i] === "O") {
      zettenVan(i, "computer").forEach(function (z) { alle.push({ van: i, naar: z.naar, vang: z.vang }); });
    }
    if (!alle.length) return einde(true, "de computer kan niet meer");
    var vang = alle.filter(function (z) { return z.vang >= 0; });
    var k = vang.length ? vang[0] : alle[Math.floor(Math.random() * alle.length)];
    bord[k.naar] = "O"; bord[k.van] = "";
    if (k.vang >= 0) bord[k.vang] = "";
    teken();
    if (tel("X") === 0) return einde(false, "de computer sloeg al je stukken");
    if (!kanSpelen("X")) return einde(false, "je kan geen zet meer doen");
    beurt = "speler";
    teken();
  }

  function einde(win, detail) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: win ? Math.max(0, 100 - zetten) : 0, tijdMs: Date.now() - begintijd,
      zetten: zetten, gewonnen: win, detail: detail
    });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:64px;font-size:1.6rem;font-weight:700;";
      if (!donker(i)) b.style.background = "#e6e8f0";
      if (i === gekozen) b.style.background = "#fde9c9";
      b.textContent = bord[i] === "X" ? "\u25cf" : (bord[i] === "O" ? "\u25cb" : "");
      b.addEventListener("click", (function (k) { return function () { klik(k); }; })(i));
      rooster.appendChild(b);
    }
    klad.textContent = klaar ? "" : (beurt === "speler" ? "Kies een stuk en schuif schuin vooruit." : "De computer denkt na.");
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
