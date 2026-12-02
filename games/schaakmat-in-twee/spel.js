(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODE = "puzzel2";            // spel, klok, puzzel1, puzzel2, puzzels
  var DIEPTE = 2;
  var KLOKSEC = 0;

  var GLYF = { w: { K: "\u2654", Q: "\u2655", R: "\u2656", B: "\u2657", N: "\u2658", P: "\u2659" },
               b: { K: "\u265A", Q: "\u265B", R: "\u265C", B: "\u265D", N: "\u265E", P: "\u265F" } };
  var WAARDE = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
  var START = ["R", "N", "B", "Q", "K", "B", "N", "R"];
  var POSITIES = [
    ["wK:h1", "wR:a1", "bK:g8", "bP:f7", "bP:g7", "bP:h7"],
    ["wK:a2", "wR:a1", "bK:h8", "bP:g7", "bP:h7"],
    ["wK:h1", "wQ:d1", "bK:g8", "bP:f7", "bP:g7", "bP:h7"]
  ];

  var bord, beurt, klaar, gekozen, doelen, rooster, kop, klok, klokTimer, opgelost;

  function idx(x, y) { return y * 8 + x; }
  function binnen(x, y) { return x >= 0 && x < 8 && y >= 0 && y < 8; }
  function tegen(c) { return c === "w" ? "b" : "w"; }
  function eigen(j, c) { return bord[j] && bord[j].c === c; }
  function vijand(j, c) { return bord[j] && bord[j].c !== c; }

  function opzet(positie) {
    bord = new Array(64).fill(null);
    if (positie) {
      positie.forEach(function (s) {
        var d = s.split(":");
        var c = d[0].charAt(0), t = d[0].charAt(1);
        var x = d[1].charCodeAt(0) - 97, y = 8 - parseInt(d[1].charAt(1), 10);
        bord[idx(x, y)] = { c: c, t: t };
      });
      return;
    }
    for (var x2 = 0; x2 < 8; x2++) {
      bord[idx(x2, 0)] = { c: "b", t: START[x2] };
      bord[idx(x2, 1)] = { c: "b", t: "P" };
      bord[idx(x2, 6)] = { c: "w", t: "P" };
      bord[idx(x2, 7)] = { c: "w", t: START[x2] };
    }
  }

  function gen(c) {
    var zetten = [];
    for (var i = 0; i < 64; i++) {
      var p = bord[i]; if (!p || p.c !== c) continue;
      var x = i % 8, y = i >> 3;
      if (p.t === "P") {
        var dir = c === "w" ? -1 : 1;
        if (binnen(x, y + dir) && !bord[idx(x, y + dir)]) {
          zetten.push({ van: i, naar: idx(x, y + dir) });
          var y2 = y + 2 * dir;
          if (((c === "w" && y === 6) || (c === "b" && y === 1)) && !bord[idx(x, y2)]) zetten.push({ van: i, naar: idx(x, y2) });
        }
        [-1, 1].forEach(function (dx) {
          var nx = x + dx, ny = y + dir;
          if (binnen(nx, ny) && vijand(idx(nx, ny), c)) zetten.push({ van: i, naar: idx(nx, ny) });
        });
      } else if (p.t === "N") {
        [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]].forEach(function (d) {
          var nx = x + d[0], ny = y + d[1];
          if (binnen(nx, ny) && !eigen(idx(nx, ny), c)) zetten.push({ van: i, naar: idx(nx, ny) });
        });
      } else if (p.t === "K") {
        for (var dx2 = -1; dx2 <= 1; dx2++) for (var dy2 = -1; dy2 <= 1; dy2++) {
          if (!dx2 && !dy2) continue;
          var nx2 = x + dx2, ny2 = y + dy2;
          if (binnen(nx2, ny2) && !eigen(idx(nx2, ny2), c)) zetten.push({ van: i, naar: idx(nx2, ny2) });
        }
      } else {
        var dirs = p.t === "B" ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] :
          p.t === "R" ? [[1, 0], [-1, 0], [0, 1], [0, -1]] :
          [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
        dirs.forEach(function (d) {
          var nx = x + d[0], ny = y + d[1];
          while (binnen(nx, ny)) {
            if (eigen(idx(nx, ny), c)) break;
            zetten.push({ van: i, naar: idx(nx, ny) });
            if (vijand(idx(nx, ny), c)) break;
            nx += d[0]; ny += d[1];
          }
        });
      }
    }
    return zetten;
  }

  function aangevallen(x, y, doorC) {
    var d = doorC === "w" ? 1 : -1;   // van waar de aanvaller komt
    if (binnen(x - 1, y + d) && bord[idx(x - 1, y + d)] && bord[idx(x - 1, y + d)].c === doorC && bord[idx(x - 1, y + d)].t === "P") return true;
    if (binnen(x + 1, y + d) && bord[idx(x + 1, y + d)] && bord[idx(x + 1, y + d)].c === doorC && bord[idx(x + 1, y + d)].t === "P") return true;
    var paard = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
    for (var k = 0; k < 8; k++) {
      var nx = x + paard[k][0], ny = y + paard[k][1];
      if (binnen(nx, ny) && bord[idx(nx, ny)] && bord[idx(nx, ny)].c === doorC && bord[idx(nx, ny)].t === "N") return true;
    }
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
      if (!a && !b) continue;
      var kx = x + a, ky = y + b;
      if (binnen(kx, ky) && bord[idx(kx, ky)] && bord[idx(kx, ky)].c === doorC && bord[idx(kx, ky)].t === "K") return true;
    }
    var recht = [[1, 0], [-1, 0], [0, 1], [0, -1]], diag = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    var zelven = [];
    recht.forEach(function (dir) {
      var nx = x + dir[0], ny = y + dir[1];
      while (binnen(nx, ny)) {
        var q = bord[idx(nx, ny)];
        if (q) { if (q.c === doorC && (q.t === "R" || q.t === "Q")) zelven.push(1); break; }
        nx += dir[0]; ny += dir[1];
      }
    });
    diag.forEach(function (dir) {
      var nx = x + dir[0], ny = y + dir[1];
      while (binnen(nx, ny)) {
        var q = bord[idx(nx, ny)];
        if (q) { if (q.c === doorC && (q.t === "B" || q.t === "Q")) zelven.push(1); break; }
        nx += dir[0]; ny += dir[1];
      }
    });
    return zelven.length > 0;
  }

  function koning(c) {
    for (var i = 0; i < 64; i++) if (bord[i] && bord[i].c === c && bord[i].t === "K") return i;
    return -1;
  }
  function inCheck(c) {
    var k = koning(c);
    if (k < 0) return false;
    return aangevallen(k % 8, k >> 3, tegen(c));
  }

  function doe(z) {
    z.vanStuk = bord[z.van]; z.oud = bord[z.naar];
    bord[z.naar] = bord[z.van]; bord[z.van] = null;
    z.promoot = false;
    if (bord[z.naar].t === "P" && ((z.naar >> 3) === 0 || (z.naar >> 3) === 7)) {
      z.promoot = true; z.oudStuk = bord[z.naar]; bord[z.naar] = { c: z.oudStuk.c, t: "Q" };
    }
  }
  function ondoe(z) {
    bord[z.van] = z.vanStuk;
    bord[z.naar] = z.promoot ? z.oudStuk : z.oud;
  }

  function legale(c) {
    return gen(c).filter(function (z) {
      doe(z); var slecht = inCheck(c); ondoe(z); return !slecht;
    });
  }

  function waarde(c) {
    var s = 0;
    for (var i = 0; i < 64; i++) if (bord[i]) s += (bord[i].c === c ? 1 : -1) * WAARDE[bord[i].t];
    return s;
  }

  function zoek(c, diepte) {
    if (diepte === 0) return waarde(c);
    var z = legale(c);
    if (!z.length) return inCheck(c) ? -100000 - diepte : 0;
    var beste = -Infinity;
    for (var i = 0; i < z.length; i++) {
      doe(z[i]);
      var s = -zoek(tegen(c), diepte - 1);
      ondoe(z[i]);
      if (s > beste) beste = s;
    }
    return beste;
  }

  function aiZet(c) {
    var z = legale(c);
    if (!z.length) return null;
    var beste = -Infinity, keuze = z[0];
    for (var i = 0; i < z.length; i++) {
      doe(z[i]);
      var s = -zoek(tegen(c), DIEPTE - 1) - Math.random() * 8;
      ondoe(z[i]);
      if (s > beste) { beste = s; keuze = z[i]; }
    }
    return keuze;
  }

  function bordKlaar() {
    rooster.innerHTML = "";
    for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) {
      var i = idx(x, y);
      var b = document.createElement("button");
      b.type = "button";
      var licht = (x + y) % 2 === 0;
      b.style.cssText = "width:44px;height:44px;font-size:26px;line-height:1;border:0;padding:0;" +
        "background:" + (licht ? "#f0d9b5" : "#b58863") + ";color:#111";
      var p = bord[i];
      b.textContent = p ? GLYF[p.c][p.t] : "";
      if (i === gekozen) b.style.background = "#7fc97f";
      if (doelen.indexOf(i) >= 0) b.style.background = "#d9f0d9";
      (function (index) { b.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(b);
    }
  }

  function status(t) { kop.textContent = t; }

  function klik(i) {
    if (klaar || beurt !== "w") return;
    if (bord[i] && bord[i].c === "w") {
      gekozen = i;
      doelen = legale("w").filter(function (z) { return z.van === i; }).map(function (z) { return z.naar; });
      bordKlaar(); return;
    }
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      var zet = legale("w").filter(function (z) { return z.van === gekozen && z.naar === i; })[0];
      if (zet) { doe(zet); gekozen = -1; doelen = []; naZet(); }
    }
  }

  function aantalMens() { return MODE.indexOf("puzzel") >= 0 ? 1 : 999; }

  function naZet() {
    bordKlaar();
    if (eindeCheck()) return;
    if (MODE === "puzzel1") { return fail("Geen schaakmat, probeer opnieuw."); }
    if (MODE === "puzzels" || MODE === "puzzel2") {
      // computer antwoordt
      beurt = "b"; status("De computer denkt...");
      setTimeout(function () {
        if (klaar) return;
        var z = aiZet("b");
        if (z) { doe(z); }
        bordKlaar();
        beurt = "w";
        if (eindeCheck()) return;
        if (MODE === "puzzel2") { puzzelTeller++; if (puzzelTeller > 2) return fail("Nog geen schaakmat."); }
        status("Jouw zet.");
      }, 250);
      return;
    }
    beurt = "b"; status("De computer denkt...");
    setTimeout(function () {
      if (klaar) return;
      var z = aiZet("b");
      if (!z) return stop(true, "De computer zit vast.");
      doe(z); bordKlaar();
      if (eindeCheck()) return;
      beurt = "w"; status("Jouw zet.");
    }, 250);
  }

  function eindeCheck() {
    var t = tegen(beurt === "w" ? "b" : "b");   // net gezette kant = ?  we kijken naar de tegenstander van wie net zette
    // na een zet is de tegenstander aan zet; die kant is 'beurt' nog niet gezet
    // bepaal de kant die nu aan zet zou zijn: de tegenstander van de zojuist zettende partij
    // eenvoudig: kijk of beide kanten nog kunnen
    var kanB = legale("b").length, kanW = legale("w").length;
    if (kanB === 0 && inCheck("b")) return klaarWin();
    if (kanW === 0 && inCheck("w")) return klaarVerlies();
    if (kanB === 0 && kanW === 0) { stop(false, "Pat."); return true; }
    if (kanB === 0 || kanW === 0) { stop(false, "Pat, geen zetten meer."); return true; }
    return false;
  }

  function klaarWin() {
    if (MODE.indexOf("puzzel") >= 0) {
      opgelost++;
      if (MODE === "puzzels") {
        if (opgelost >= 3) { stop(true, "Alle puzzels opgelost!"); return true; }
        volgendePuzzel(); return true;
      }
      stop(true, "Schaakmat! Opgelost."); return true;
    }
    stop(true, "Schaakmat, je wint!");
    return true;
  }
  function klaarVerlies() { stop(false, "Schaakmat, je verliest."); return true; }

  function fail(melding) { stop(false, melding); }

  function stop(gewonnen, detail) {
    if (klaar) return;
    klaar = true;
    if (klokTimer) clearInterval(klokTimer);
    status(detail || (gewonnen ? "Gewonnen." : "Afgelopen."));
    Speelhal.klaar({ score: gewonnen ? 1 : 0, gewonnen: gewonnen, detail: detail || "" });
  }

  function volgendePuzzel() {
    var pos = POSITIES[opgelost % POSITIES.length];
    opzet(pos); beurt = "w"; gekozen = -1; doelen = [];
    status("Puzzel " + (opgelost + 1) + " van 3: wit geeft schaakmat.");
    bordKlaar();
  }

  function nieuw() {
    klaar = false; gekozen = -1; doelen = []; opgelost = 0; puzzelTeller = 0;
    if (klokTimer) clearInterval(klokTimer);
    if (MODE.indexOf("puzzel") >= 0) {
      opzet(POSITIES[0]); beurt = "w";
      status(MODE === "puzzels" ? "Puzzel 1 van 3: wit geeft schaakmat." : "Wit geeft schaakmat.");
    } else {
      opzet(null); beurt = "w"; status("Jouw zet (wit).");
      if (MODE === "klok") {
        klok = KLOKSEC;
        klokTimer = setInterval(function () {
          if (klaar) return;
          klok--;
          if (klok <= 0) { stop(false, "De klok is om."); return; }
          if (kop && MODE === "klok") status("Jouw zet (wit). Tijd: " + Math.floor(klok / 60) + ":" + (klok % 60 < 10 ? "0" : "") + (klok % 60));
        }, 1000);
      }
    }
    Speelhal.bezig(0);
    bordKlaar();
  }

  var puzzelTeller = 0;

  rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(8,44px);justify-content:center";
  vlak.appendChild(rooster);
  kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
