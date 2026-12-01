
// Kakuro met grote getallen: vul elk vakje zó dat de rijen en kolommen kloppen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3;
  var oplossing, rijSom, kolSom, bord, gekozen, klaarVlag, begin;
  var klad = document.createElement("p"); klad.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 62px)";
  rooster.style.gap = "6px";
  var info = document.createElement("p"); info.className = "klad";
  var rijen = document.createElement("p"); rijen.className = "klad";
  var kolommen = document.createElement("p"); kolommen.className = "klad";
  var cijfers = document.createElement("p"); cijfers.className = "grid";
  cijfers.style.gridTemplateColumns = "repeat(5, 1fr)"; cijfers.style.gap = "6px";
  vlak.appendChild(klad); vlak.appendChild(rooster); vlak.appendChild(info);
  vlak.appendChild(rijen); vlak.appendChild(kolommen); vlak.appendChild(cijfers);

  function maakOplossing() {
    var pogingen = 0;
    while (pogingen++ < 400) {
      var g = [];
      for (var y = 0; y < N; y++) {
        var r = [];
        while (r.length < N) {
          var v = 1 + Math.floor(Math.random() * 9);
          if (r.indexOf(v) < 0) r.push(v);
        }
        g.push(r);
      }
      var ok = true;
      for (var x = 0; x < N; x++) {
        var set = {};
        for (var y2 = 0; y2 < N; y2++) if (set[g[y2][x]]) { ok = false; break; } else set[g[y2][x]] = true;
        if (!ok) break;
      }
      if (ok) return g;
    }
    return [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  }

  function nieuw() {
    oplossing = maakOplossing();
    rijSom = oplossing.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); });
    kolSom = [];
    for (var x = 0; x < N; x++) kolSom.push(oplossing[0][x] + oplossing[1][x] + oplossing[2][x]);
    bord = []; for (var i = 0; i < N * N; i++) bord.push(0);
    gekozen = -1; klaarVlag = false; begin = Date.now();
    klad.textContent = "Vul de negen vakjes. Geen enkel cijfer twee keer in een rij of kolom.";
    Speelhal.bezig(0);
    teken();
  }

  function kiesCel(i) { if (klaarVlag) return; gekozen = i; teken(); }
  function zetCijfer(n) { if (gekozen < 0 || klaarVlag) return; bord[gekozen] = n; teken(); controleer(); }

  function controleer() {
    if (bord.indexOf(0) >= 0) return;
    var ok = true;
    for (var y = 0; y < N; y++) {
      var rs = 0, set = {};
      for (var x = 0; x < N; x++) { var v = bord[y * N + x]; rs += v; if (set[v]) ok = false; set[v] = true; }
      if (rs !== rijSom[y]) ok = false;
    }
    for (var x2 = 0; x2 < N; x2++) {
      var ks = 0, set2 = {};
      for (var y2 = 0; y2 < N; y2++) { var v2 = bord[y2 * N + x2]; ks += v2; if (set2[v2]) ok = false; set2[v2] = true; }
      if (ks !== kolSom[x2]) ok = false;
    }
    klaarVlag = true;
    info.textContent = ok ? "Alles klopt!" : "Nog niet goed.";
    Speelhal.klaar({ score: 1, tijdMs: Date.now() - begin, gewonnen: ok, detail: ok ? "kakuro opgelost" : "onjuist ingevuld" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:62px;height:62px;font-size:1.5rem;border-radius:8px;" +
        (i === gekozen ? "background:#2563eb;color:#fff;" : "background:#fff;");
      b.textContent = bord[i] ? String(bord[i]) : "";
      (function (ii) { b.addEventListener("click", function () { kiesCel(ii); }); })(i);
      rooster.appendChild(b);
    }
    rijen.textContent = "Rijsommen: " + rijSom.join(" - ");
    kolommen.textContent = "Kolomsommen: " + kolSom.join(" - ");
    cijfers.innerHTML = "";
    for (var n = 1; n <= 9; n++) {
      var c = document.createElement("button");
      c.type = "button"; c.className = "knopje klein"; c.textContent = String(n);
      (function (nn) { c.addEventListener("click", function () { zetCijfer(nn); }); })(n);
      cijfers.appendChild(c);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
