// Sudoku met vermenigvuldigen. Vul de cijfers 1 tot 4 in elke rij, kolom en blok.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var HINT = "Elke rij, kolom en elk blok bevat 1 tot 4 precies één keer. Reken de producten mee als extra hulp.";
  var OPL, BORD, VAST, klaar, begin, gekozen = -1, zetten = 0;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(4,minmax(58px,84px));gap:4px;";
  var pad = document.createElement("div");
  pad.style.cssText = "display:flex;gap:.5rem;margin-top:.8rem;flex-wrap:wrap;justify-content:center;";
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.style.maxWidth = "26rem";
  klad.textContent = HINT;
  vlak.appendChild(rooster);
  vlak.appendChild(pad);
  vlak.appendChild(klad);

  function maakOplossing() {
    var opl = new Array(16).fill(0), stappen = 0;
    function kan(i, v) {
      var r = Math.floor(i / 4), c = i % 4, k;
      for (k = 0; k < 4; k++) if (opl[r * 4 + k] === v || opl[k * 4 + c] === v) return false;
      var br = Math.floor(r / 2) * 2, bc = Math.floor(c / 2) * 2, a, b;
      for (a = 0; a < 2; a++) for (b = 0; b < 2; b++) if (opl[(br + a) * 4 + bc + b] === v) return false;
      return true;
    }
    function vul(i) {
      if (i >= 16) return true;
      var vals = [1, 2, 3, 4];
      vals.sort(function () { return Math.random() - 0.5; });
      for (var k = 0; k < 4; k++) {
        if (++stappen > 5000) return false;
        if (kan(i, vals[k])) { opl[i] = vals[k]; if (vul(i + 1)) return true; opl[i] = 0; }
      }
      return false;
    }
    vul(0);
    return opl;
  }

  function nieuw() {
    var poging = 0, opl;
    do { opl = maakOplossing(); poging++; } while ((!opl || opl.indexOf(0) >= 0) && poging < 20);
    OPL = opl;
    BORD = opl.slice();
    VAST = new Array(16).fill(false);
    var weg = 0, veilig = 0;
    while (weg < 7 && veilig < 200) {
      veilig++;
      var i = Math.floor(Math.random() * 16);
      if (VAST[i]) continue;
      VAST[i] = true;
      BORD[i] = 0;
      weg++;
    }
    klaar = false; gekozen = -1; zetten = 0; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 16; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "min-height:58px;font-size:1.5rem;font-weight:700;";
      if (VAST[i]) { b.textContent = BORD[i]; b.style.background = "#eef1f9"; b.style.color = "#1b1f2a"; }
      else {
        b.textContent = BORD[i] || "";
        b.style.background = BORD[i] ? "#e6effe" : "#fff";
        if (i === gekozen) b.style.outline = "3px solid #2563eb";
      }
      b.addEventListener("click", (function (idx) { return function () { kiesVak(idx); }; })(i));
      rooster.appendChild(b);
    }
  }

  function kiesVak(i) {
    if (klaar || VAST[i]) return;
    gekozen = i;
    teken();
  }

  function zet(getal) {
    if (klaar || gekozen < 0) return;
    BORD[gekozen] = getal;
    zetten += 1;
    Speelhal.bezig(zetten);
    teken();
    var vol = BORD.every(function (w) { return w > 0; });
    if (vol) {
      var goed = true;
      for (var i = 0; i < 16; i++) if (BORD[i] !== OPL[i]) goed = false;
      if (goed) einde();
      else klad.textContent = "Bijna! Er zit nog een fout in. Kijk de rijen en kolommen na.";
    }
  }

  function einde() {
    klaar = true;
    klad.textContent = "Opgelost in " + zetten + " zetten!";
    Speelhal.klaar({ score: zetten, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true,
      detail: "sudoku opgelost" });
  }

  function nieuwPad() {
    pad.innerHTML = "";
    for (var n = 1; n <= 4; n++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.cssText = "font-size:1.2rem;min-width:52px;min-height:48px;";
      b.textContent = n;
      b.addEventListener("click", (function (w) { return function () { zet(w); }; })(n));
      pad.appendChild(b);
    }
    var w = document.createElement("button");
    w.type = "button";
    w.className = "knopje klein";
    w.style.cssText = "min-width:64px;min-height:48px;";
    w.textContent = "Wis";
    w.addEventListener("click", function () {
      if (klaar || gekozen < 0) return;
      BORD[gekozen] = 0; teken();
    });
    pad.appendChild(w);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key >= "1" && e.key <= "4") zet(parseInt(e.key, 10));
    else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
      if (!klaar && gekozen >= 0 && !VAST[gekozen]) { BORD[gekozen] = 0; teken(); }
    }
  });

  window.spelOpnieuw = nieuw;
  nieuwPad();
  nieuw();
})();
