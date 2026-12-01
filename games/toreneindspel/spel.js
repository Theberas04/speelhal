// Toreneindspel: koning plus toren tegen de zwarte koning. Zet hem klem.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord, gekozen, doelen, klaar, beurt, begin, tegoed, verhaal;
  var SYM = { K: "\u2654", R: "\u2656", k: "\u265A" };
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(8, 52px)";
  rooster.style.gap = "2px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function xx(i) { return i % 8; }
  function yy(i) { return (i / 8) | 0; }
  function ix(a, b) { return b * 8 + a; }
  function binnen(a, b) { return a >= 0 && a < 8 && b >= 0 && b < 8; }
  function buur(i) {
    var a = xx(i), d = yy(i), uit = [];
    [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (v) {
      if (binnen(a + v[0], d + v[1])) uit.push(ix(a + v[0], d + v[1]));
    });
    return uit;
  }

  function nieuw() {
    bord = new Array(64).fill("");
    bord[ix(4, 7)] = "K"; bord[ix(0, 6)] = "R"; bord[ix(4, 4)] = "k";
    gekozen = -1; doelen = []; klaar = false; beurt = "w"; begin = Date.now(); tegoed = 24;
    verhaal = "Zet de zwarte koning klem met toren en koning.";
    klad.textContent = verhaal + " Nog " + tegoed + " zetten.";
    Speelhal.bezig(0);
    teken();
  }

  function zettenVan(i) {
    var c = bord[i], uit = [];
    if (c === "R") {
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (v) {
        var nx = xx(i) + v[0], ny = yy(i) + v[1];
        while (binnen(nx, ny)) {
          var t = bord[ix(nx, ny)];
          if (t === "") uit.push(ix(nx, ny));
          else { if (t === "k") uit.push(ix(nx, ny)); break; }
          nx += v[0]; ny += v[1];
        }
      });
    } else if (c === "K") {
      buur(i).forEach(function (b) { if (bord[b] === "" || bord[b] === "k") uit.push(b); });
    }
    return uit;
  }

  function aangevallen(vak) {
    var r = bord.indexOf("R");
    if (r >= 0) {
      if (xx(r) === xx(vak) || yy(r) === yy(vak)) {
        var stappen = xx(r) === xx(vak) ? [0, 1, 0, -1] : null;
        var vrij = true, nx = xx(r), ny = yy(r), dx = Math.sign(xx(vak) - xx(r)), dy = Math.sign(yy(vak) - yy(r));
        nx += dx; ny += dy;
        while (nx !== xx(vak) || ny !== yy(vak)) {
          if (bord[ix(nx, ny)]) { vrij = false; break; }
          nx += dx; ny += dy;
        }
        if (vrij) return true;
        if (stappen) return false;
      }
    }
    var wk = bord.indexOf("K");
    if (wk >= 0 && buur(wk).indexOf(vak) >= 0) return true;
    return false;
  }

  function zwartVrij() {
    var k = bord.indexOf("k");
    if (k < 0) return 0;
    return buur(k).filter(function (b) {
      if (bord[b] !== "") return false;
      return !aangevallen(b);
    }).length;
  }

  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 24 - tegoed : 0, gewonnen: gewonnen,
      tijdMs: Date.now() - begin, zetten: 24 - tegoed, detail: tekst });
  }

  function klik(i) {
    if (klaar || beurt !== "w") return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      bord[i] = bord[gekozen]; bord[gekozen] = "";
      gekozen = -1; doelen = []; teken();
      if (bord.indexOf("k") < 0) { einde(true, "De zwarte koning is gevallen!"); return; }
      if (zwartVrij() === 0) { einde(true, "Klemgezet in " + (24 - tegoed) + " zetten!"); return; }
      beurt = "z";
      setTimeout(zwart, 300);
      return;
    }
    if (bord[i] === "K" || bord[i] === "R") { gekozen = i; doelen = zettenVan(i); }
    else { gekozen = -1; doelen = []; }
    teken();
  }

  function zwart() {
    if (klaar || beurt !== "z") return;
    var k = bord.indexOf("k");
    if (k < 0) return;
    var opties = buur(k).filter(function (b) { return bord[b] === "" && !aangevallen(b); });
    if (!opties.length) { einde(true, "De zwarte koning zit klem."); return; }
    var wk = bord.indexOf("K");
    opties.sort(function (a, b) { return afst(b, wk) - afst(a, wk); });
    bord[opties[0]] = "k"; bord[k] = "";
    teken();
    if (bord.indexOf("k") < 0) return;
    tegoed--;
    if (tegoed <= 0) { einde(false, "Geen zetten meer over."); return; }
    beurt = "w";
    klad.textContent = verhaal + " Nog " + tegoed + " zetten.";
  }
  function afst(a, b) { return Math.abs(xx(a) - xx(b)) + Math.abs(yy(a) - yy(b)); }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 64; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var donker = (xx(i) + yy(i)) % 2 === 1;
      var achter = donker ? "#c9d2e8" : "#eef1f8";
      if (gekozen === i) achter = "#b8c9f7";
      if (doelen.indexOf(i) >= 0) achter = "#bfe8c4";
      knop.style.cssText = "width:52px;height:52px;font-size:2rem;line-height:1;border-radius:6px;" +
        "background:" + achter + ";color:" + (bord[i] && bord[i] !== "k" ? "#fff" : "#1b1f2a") + ";" +
        "text-shadow:" + (bord[i] && bord[i] !== "k" ? "0 0 1px #333" : "none") + ";";
      knop.textContent = bord[i] ? SYM[bord[i]] : "";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
