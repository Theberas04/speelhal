// Pionneneindspel: koning plus pion tegen de zwarte koning. Breng je pion over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord, gekozen, doelen, klaar, beurt, begin, tegoed, verhaal;
  var SYM = { K: "\u2654", P: "\u2659", k: "\u265A" };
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
    bord[ix(4, 6)] = "K"; bord[ix(4, 5)] = "P"; bord[ix(4, 1)] = "k";
    gekozen = -1; doelen = []; klaar = false; beurt = "w"; begin = Date.now(); tegoed = 40;
    verhaal = "Majesteit alleen met pion: breng P naar de bovenste rij.";
    klad.textContent = verhaal + " Nog " + tegoed + " zetten.";
    Speelhal.bezig(0);
    teken();
  }

  function zettenVan(i) {
    var c = bord[i], uit = [];
    if (c === "P") {
      if (binnen(xx(i), yy(i) - 1) && !bord[ix(xx(i), yy(i) - 1)]) uit.push(ix(xx(i), yy(i) - 1));
      [-1, 1].forEach(function (s) {
        if (binnen(xx(i) + s, yy(i) - 1) && bord[ix(xx(i) + s, yy(i) - 1)] === "k") uit.push(ix(xx(i) + s, yy(i) - 1));
      });
    } else if (c === "K") {
      var zwartK = bord.indexOf("k");
      buur(i).forEach(function (b) {
        if (bord[b] === "" || bord[b] === "k") {
          if (b !== zwartK && buur(zwartK).indexOf(b) >= 0) return; // niet naast de zwarte koning
          uit.push(b);
        }
      });
    }
    return uit;
  }

  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 - (40 - tegoed) : 0, gewonnen: gewonnen,
      tijdMs: Date.now() - begin, zetten: 40 - tegoed, detail: tekst });
  }

  function afgelopen() {
    if (bord.indexOf("P") < 0) { einde(false, "De pion is geslagen."); return true; }
    if (bord.indexOf("K") < 0) { einde(false, "Je koning is gevallen."); return true; }
    if (bord.indexOf("P") >= 0 && yy(bord.indexOf("P")) === 0) { einde(true, "De pion haalde de overkant!"); return true; }
    if (bord.indexOf("k") < 0) { einde(true, "De zwarte koning is weg."); return true; }
    return false;
  }

  function klik(i) {
    if (klaar || beurt !== "w") return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      bord[i] = bord[gekozen]; bord[gekozen] = "";
      gekozen = -1; doelen = []; teken();
      if (afgelopen()) return;
      beurt = "z";
      setTimeout(zwart, 300);
      return;
    }
    if (bord[i] === "K" || bord[i] === "P") { gekozen = i; doelen = zettenVan(i); }
    else { gekozen = -1; doelen = []; }
    teken();
  }

  function zwart() {
    if (klaar || beurt !== "z") return;
    var k = bord.indexOf("k"), pion = bord.indexOf("P");
    if (k < 0) return;
    var opties = buur(k).filter(function (b) {
      if (bord[b] === "K") return false;
      var witK = bord.indexOf("K");
      if (b !== witK && buur(witK).indexOf(b) >= 0) return false;
      return bord[b] === "" || bord[b] === "P";
    });
    if (!opties.length) { einde(true, "De zwarte koning zit klem."); return; }
    var doel = pion >= 0 ? pion : bord.indexOf("K");
    opties.sort(function (a, b) { return afst(a, doel) - afst(b, doel); });
    bord[opties[0]] = "k"; bord[k] = "";
    teken();
    if (afgelopen()) return;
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
