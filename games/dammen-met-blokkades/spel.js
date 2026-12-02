// Dammen met blokkades: grijze vakken blokkeren; ga staan waar de ander moet slaan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, MAG_TERUG = false;
  var bord, gekozen, doelen, klaar, beurt, begin, zetten, vangstModus;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 42px)";
  rooster.style.gap = "1px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function in_(a, b) { return a >= 0 && a < N && b >= 0 && b < N; }
  function spelbaar(i) { return ((i % N) + Math.floor(i / N)) % 2 === 1 && bord[i] !== "X"; }
  function kl(b, i) { var c = b[i]; return (c === "w" || c === "W") ? "w" : (c === "z" || c === "Z") ? "z" : ""; }
  function isK(c) { return c === "W" || c === "Z"; }

  // Alle zetten van een stuk: bij vang=true alleen sprongen (met geslagen stuk en landing).
  function lijnen(i, b, vang) {
    var koning = isK(b[i]), wit = kl(b, i) === "w", eigen = wit ? "w" : "z";
    var x = i % N, y = Math.floor(i / N), uit = [];
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (d) {
      var dx = d[0], dy = d[1];
      if (vang && !MAG_TERUG && !koning && ((wit && dy === 1) || (!wit && dy === -1))) return;
      if (!vang && !koning && dy !== (wit ? -1 : 1)) return;
      var nx = x + dx, ny = y + dy;
      if (!koning) {
        if (!in_(nx, ny)) return;
        if (vang) {
          if (b[ny * N + nx] && kl(b, ny * N + nx) !== eigen && b[ny * N + nx] !== "X" && in_(nx + dx, ny + dy) && !b[(ny + dy) * N + nx + dx])
            uit.push({ slag: ny * N + nx, naar: (ny + dy) * N + nx + dx });
        } else if (!b[ny * N + nx]) uit.push({ naar: ny * N + nx });
      } else {
        while (in_(nx, ny) && !b[ny * N + nx]) { if (!vang) uit.push({ naar: ny * N + nx }); nx += dx; ny += dy; }
        if (vang && in_(nx, ny) && kl(b, ny * N + nx) !== eigen && b[ny * N + nx] !== "X") {
          var ax = nx + dx, ay = ny + dy;
          while (in_(ax, ay) && !b[ay * N + ax]) { uit.push({ slag: ny * N + nx, naar: ay * N + ax }); ax += dx; ay += dy; }
        }
      }
    });
    return uit;
  }
  function promoveer(i) {
    if (bord[i] === "w" && Math.floor(i / N) === 0) bord[i] = "W";
    if (bord[i] === "z" && Math.floor(i / N) === N - 1) bord[i] = "Z";
  }
  function stukken(k) { var n = 0, i; for (i = 0; i < bord.length; i++) if (kl(bord, i) === k) n++; return n; }
  function heeftVangst(k) { for (var i = 0; i < bord.length; i++) if (kl(bord, i) === k && lijnen(i, bord, true).length) return true; return false; }
  function alleNormale(k) {
    var uit = [];
    for (var i = 0; i < bord.length; i++) if (kl(bord, i) === k)
      lijnen(i, bord, false).forEach(function (n) { uit.push({ van: i, naar: n.naar }); });
    return uit;
  }
  function kan(k) { return heeftVangst(k) || alleNormale(k).length > 0; }

  function nieuw() {
    bord = new Array(N * N).fill("");
    var rand = Math.floor(N / 2) - 1, y, x;
    for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
      if (!spelbaar(y * N + x)) continue;
      if (y < rand) bord[y * N + x] = "z";
      else if (y >= N - rand) bord[y * N + x] = "w";
    }
    gekozen = -1; doelen = []; klaar = false; beurt = "w"; begin = Date.now(); zetten = 0; vangstModus = false;
    var leeg = []; for (var q = 0; q < N * N; q++) if (spelbaar(q) && !bord[q]) leeg.push(q);
    for (var bb = 0; bb < 3 && leeg.length; bb++) { var ki = Math.floor(Math.random() * leeg.length); bord[leeg[ki]] = "X"; leeg.splice(ki, 1); }
    klad.textContent = "Jij speelt wit (onder). Slaan is verplicht. Grijze vakken zijn blokkades.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar || beurt !== "w") return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      if (vangstModus || heeftVangst("w")) {
        var o = lijnen(gekozen, bord, true).filter(function (x) { return x.naar === i; })[0];
        if (!o) { gekozen = -1; doelen = []; teken(); return; }
        bord[i] = bord[gekozen]; bord[gekozen] = ""; bord[o.slag] = ""; gekozen = i;
        var verder = lijnen(i, bord, true);
        if (verder.length) { doelen = verder.map(function (x) { return x.naar; }); vangstModus = true; teken(); return; }
        vangstModus = false; promoveer(i); eindBeurt(); return;
      }
      bord[i] = bord[gekozen]; bord[gekozen] = ""; promoveer(i);
      gekozen = -1; doelen = []; teken(); eindBeurt(); return;
    }
    if (vangstModus) return;
    if (kl(bord, i) === "w") {
      if (heeftVangst("w")) {
        var opt = lijnen(i, bord, true);
        if (!opt.length) { gekozen = -1; doelen = []; teken(); return; }
        gekozen = i; doelen = opt.map(function (x) { return x.naar; }); vangstModus = true;
      } else { gekozen = i; doelen = lijnen(i, bord, false).map(function (x) { return x.naar; }); vangstModus = false; }
    } else { gekozen = -1; doelen = []; }
    teken();
  }

  function eindBeurt() {
    zetten++;
    if (!stukken("z") || !kan("z")) {
      klaar = true;
      Speelhal.klaar({ score: 100, gewonnen: true, tijdMs: Date.now() - begin, zetten: zetten, detail: "Wit won na " + zetten + " zetten." });
      return;
    }
    beurt = "z"; teken();
    setTimeout(zwart, 320);
  }

  function zwart() {
    if (klaar || beurt !== "z") return;
    var i, vang = -1;
    for (i = 0; i < bord.length; i++) if (kl(bord, i) === "z" && lijnen(i, bord, true).length) { vang = i; break; }
    if (vang >= 0) {
      var tel = 0;
      while (tel++ < 24) {
        var opties = lijnen(vang, bord, true);
        if (!opties.length) break;
        var o = opties[0];
        bord[o.naar] = bord[vang]; bord[vang] = ""; bord[o.slag] = ""; vang = o.naar;
      }
      promoveer(vang);
    } else {
      var norm = alleNormale("z");
      if (!norm.length) { eindBeurt(); return; }
      norm.sort(function (a, b) { return Math.floor(b.naar / N) - Math.floor(a.naar / N); });
      var kies = norm[Math.floor(Math.random() * Math.min(2, norm.length))];
      bord[kies.naar] = bord[kies.van]; bord[kies.van] = ""; promoveer(kies.naar);
    }
    zetten++; teken();
    if (!stukken("w") || !kan("w")) {
      klaar = true;
      Speelhal.klaar({ score: 0, gewonnen: false, tijdMs: Date.now() - begin, zetten: zetten, detail: "Zwart won na " + zetten + " zetten." });
      return;
    }
    beurt = "w";
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      if (!spelbaar(i)) {
        knop.disabled = true;
        knop.style.cssText = "width:42px;height:42px;background:#8a93a8;border:none;border-radius:2px;";
      } else {
        var c = bord[i], achter = "#eef1f8";
        if (gekozen === i) achter = "#b8c9f7";
        if (doelen.indexOf(i) >= 0) achter = "#bfe8c4";
        knop.style.cssText = "width:42px;height:42px;font-size:1.4rem;font-weight:700;border-radius:6px;" +
          "background:" + achter + ";color:" + (c === "w" || c === "W" ? "#2563eb" : "#1b1f2a") + ";" +
          (isK(c) ? "box-shadow:inset 0 0 0 2px #d4af37;" : "");
        knop.textContent = c;
        (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      }
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
