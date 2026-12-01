// Getallenkruiswoord: vul de vakjes zodat elk woord het juiste getal vormt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7;
  var zwart, oplossing, bord, acros, downs, klaar = false, begintijd = 0, zetten = 0, gekozen = -1;
  var melding = document.createElement("p"); melding.className = "klad";
  var clueLijst = document.createElement("p"); clueLijst.className = "klad";
  var rooster = document.createElement("div"); rooster.className = "grid";
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster); vlak.appendChild(clueLijst); vlak.appendChild(knoppen);
  function idx(r, c) { return r * N + c; }
  function zwartVak(r, c) { return r < 0 || c < 0 || r >= N || c >= N || zwart[r][c]; }

  function maak() {
    zwart = [];
    for (var r = 0; r < N; r++) { zwart.push([]); for (var c = 0; c < N; c++) zwart[r][c] = Math.random() < 0.32; }
    for (var pas = 0; pas < 6; pas++) for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) {
      if (zwart[r2][c2]) continue;
      var hl = 1; while (!zwartVak(r2, c2 - hl)) hl++; while (!zwartVak(r2, c2 + hl)) hl++;
      var vl = 1; while (!zwartVak(r2 - vl, c2)) vl++; while (!zwartVak(r2 + vl, c2)) vl++;
      if (hl < 2 && vl < 2) zwart[r2][c2] = true;
    }
    oplossing = [];
    for (var r3 = 0; r3 < N; r3++) { oplossing.push([]); for (var c3 = 0; c3 < N; c3++) oplossing[r3][c3] = zwart[r3][c3] ? 0 : 1 + Math.floor(Math.random() * 9); }
  }

  function runs() {
    var ac = [], dn = [], teksten = [];
    for (var r = 0; r < N; r++) { ac.push([]); dn.push([]); for (var c = 0; c < N; c++) { ac[r].push(null); dn[r].push(null); } }
    var nr = 0;
    for (var r2 = 0; r2 < N; r2++) { var c2 = 0; while (c2 < N) {
      if (zwart[r2][c2]) { c2++; continue; }
      var s = c2, num = ""; while (c2 < N && !zwart[r2][c2]) { num += oplossing[r2][c2]; ac[r2][s] = { nummer: nr, richting: "h" }; c2++; }
      if (c2 - s >= 2) { nr++; teksten.push(nr + " horizontaal: " + num); } else { ac[r2][s] = null; }
    } }
    for (var c3 = 0; c3 < N; c3++) { var r3 = 0; while (r3 < N) {
      if (zwart[r3][c3]) { r3++; continue; }
      var s2 = r3, num2 = ""; while (r3 < N && !zwart[r3][c3]) { num2 += oplossing[r3][c3]; dn[s2][c3] = { nummer: nr, richting: "v" }; r3++; }
      if (r3 - s2 >= 2) { nr++; teksten.push(nr + " verticaal: " + num2); } else { dn[s2][c3] = null; }
    } }
    acros = ac; downs = dn;
    return teksten;
  }

  function teken(teksten) {
    rooster.innerHTML = "";
    var m = 42;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      if (zwart[r][c]) { cel.style.cssText = "width:" + m + "px;height:" + m + "px;border-radius:3px;background:#22314d;"; rooster.appendChild(cel); continue; }
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:2px;position:relative;background:" + (bord[r][c] > 0 ? "#eefaf0" : "#ffffff") + ";font-size:1.05rem;";
      if (idx(r, c) === gekozen) cel.style.outline = "3px solid #2f6df6";
      var start = "";
      if (acros[r][c]) start = acros[r][c].nummer; else if (downs[r][c]) start = downs[r][c].nummer;
      cel.innerHTML = (start ? "<span style='position:absolute;top:0;left:2px;font-size:0.5rem;color:#5a6b88;'>" + start + "</span>" : "") +
        (bord[r][c] > 0 ? "<span style='display:block;text-align:center;'>" + bord[r][c] + "</span>" : "");
      (function (rr, cc) { cel.addEventListener("click", function () { kies(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
    if (teksten) clueLijst.textContent = teksten.join("   ·   ");
  }

  function kies(r, c) { if (klaar || zwart[r][c]) return; gekozen = idx(r, c); teken(); }
  function vul(w) { if (klaar || gekozen < 0) return; var r = Math.floor(gekozen / N), c = gekozen % N; if (zwart[r][c]) return; zetten++; bord[r][c] = bord[r][c] === w ? 0 : w; teken(); tel(); }
  function tel() {
    var goed = 0, wit = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (!zwart[r][c]) { wit++; if (bord[r][c] === oplossing[r][c]) goed++; }
    Speelhal.bezig(goed);
    if (goed === wit) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle getallen kloppen" }); }
  }

  function nieuw() {
    maak(); var teksten = runs();
    bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r][c] = 0; }
    klaar = false; zetten = 0; gekozen = -1; begintijd = Date.now();
    knoppen.innerHTML = "";
    for (var w = 1; w <= 9; w++) (function (d) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein"; k.textContent = d;
      k.addEventListener("click", function () { vul(d); }); knoppen.appendChild(k);
    })(w);
    melding.textContent = "Vul alle vakjes zó dat elk horizontaal en verticaal getal klopt.";
    Speelhal.bezig(0); teken(teksten);
  }
  document.addEventListener("keydown", function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= 9) vul(n); });
  window.spelOpnieuw = nieuw; nieuw();
})();
