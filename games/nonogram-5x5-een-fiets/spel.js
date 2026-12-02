// Nonogram 5x5: een fiets. Kleur de vakjes volgens de getallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var OPLOSSING = [[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [0, 1, 0, 1, 0]];
  var bord, klaar, startTijd, klokId;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "auto repeat(" + N + ", 46px)";
  rooster.style.gridTemplateRows = "auto repeat(" + N + ", 46px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function runs(l) {
    var uit = [], n = 0;
    for (var i = 0; i < l.length; i++) { if (l[i]) n++; else { if (n) uit.push(n); n = 0; } }
    if (n) uit.push(n);
    return uit.length ? uit : [0];
  }

  function nieuw() {
    if (klokId) { clearInterval(klokId); klokId = null; }
    bord = OPLOSSING.map(function () { return [0, 0, 0, 0, 0]; });
    klaar = false; startTijd = Date.now();
    klad.textContent = "Klik op vakjes om ze te kleuren. Vul de oplossing precies in.";
    Speelhal.bezig(0);
    teken();
    klokId = setInterval(function () {
      if (!klaar) klad.textContent = "Tijd: " + window.SpeelhalTijd(Date.now() - startTijd);
    }, 400);
  }

  function clue(l) {
    var d = document.createElement("div");
    d.style.cssText = "display:flex;align-items:center;justify-content:center;font-weight:700;color:#2563eb;font-size:.8rem;background:#f1f2f7;border-radius:6px;padding:2px 4px;";
    d.textContent = runs(l).join(" ");
    return d;
  }

  function teken() {
    rooster.innerHTML = "";
    rooster.appendChild(document.createElement("div"));
    for (var x = 0; x < N; x++) {
      var kol = [];
      for (var y = 0; y < N; y++) kol.push(OPLOSSING[y][x]);
      rooster.appendChild(clue(kol));
    }
    for (var yy = 0; yy < N; yy++) {
      rooster.appendChild(clue(OPLOSSING[yy]));
      for (var xx = 0; xx < N; xx++) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "knopje";
        b.style.cssText = "width:46px;height:46px;border-radius:8px;background:" +
          (bord[yy][xx] ? "#1b1f2a" : "#fff") + ";";
        (function (cy, cx) {
          b.addEventListener("click", function () { zetVak(cy, cx); });
        })(yy, xx);
        rooster.appendChild(b);
      }
    }
  }

  function zetVak(y, x) {
    if (klaar) return;
    bord[y][x] = bord[y][x] ? 0 : 1;
    var gelijk = true;
    for (var a = 0; a < N; a++) for (var b2 = 0; b2 < N; b2++) if (bord[a][b2] !== OPLOSSING[a][b2]) gelijk = false;
    if (gelijk) {
      klaar = true;
      var sec = Math.round((Date.now() - startTijd) / 1000);
      Speelhal.klaar({ score: sec, tijdMs: Date.now() - startTijd, zetten: sec, gewonnen: true,
        detail: "puzzel opgelost in " + sec + " seconden" });
    }
    teken();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
