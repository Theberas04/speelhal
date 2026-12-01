// Sommenrooster: elke rij en kolom heeft een eigen som; vul de cijfers.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var oplossing, bord, rijSom, kolSom, klaar = false, begintijd = 0, zetten = 0, gekozen = -1;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Vul elk vakje met 1 tot 9 zó dat elke rij en kolom de som haalt.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster); vlak.appendChild(knoppen);
  function idx(r, c) { return r * N + c; }

  function maak() {
    oplossing = []; rijSom = []; kolSom = [];
    for (var r = 0; r < N; r++) { oplossing.push([]); for (var c = 0; c < N; c++) oplossing[r][c] = 1 + Math.floor(Math.random() * 9); }
    for (var r2 = 0; r2 < N; r2++) { var s = 0; for (var c2 = 0; c2 < N; c2++) s += oplossing[r2][c2]; rijSom.push(s); }
    for (var c3 = 0; c3 < N; c3++) { var s2 = 0; for (var r3 = 0; r3 < N; r3++) s2 += oplossing[r3][c3]; kolSom.push(s2); }
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 46;
    rooster.style.gridTemplateColumns = "repeat(" + (N + 1) + ", " + m + "px)";
    rooster.style.gap = "2px";
    function blokje(tekst, bg, vet) {
      var d = document.createElement("div");
      d.style.cssText = "width:" + m + "px;height:" + m + "px;display:flex;align-items:center;justify-content:center;border-radius:3px;background:" + bg + ";font-weight:" + (vet ? "700" : "400") + ";";
      d.textContent = tekst; return d;
    }
    rooster.appendChild(blokje("", "#ffffff"));
    for (var c = 0; c < N; c++) rooster.appendChild(blokje(String(kolSom[c]), "#fff3d6", true));
    for (var r = 0; r < N; r++) {
      rooster.appendChild(blokje(String(rijSom[r]), "#fff3d6", true));
      for (var c2 = 0; c2 < N; c2++) {
        var cel = document.createElement("button");
        cel.type = "button"; cel.className = "knopje";
        cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:1.1rem;background:" + (bord[r][c2] > 0 ? "#eefaf0" : "#ffffff") + ";";
        if (idx(r, c2) === gekozen) cel.style.outline = "3px solid #2f6df6";
        cel.textContent = bord[r][c2] > 0 ? bord[r][c2] : "";
        (function (rr, cc) { cel.addEventListener("click", function () { kies(rr, cc); }); })(r, c2);
        rooster.appendChild(cel);
      }
    }
  }

  function kies(r, c) { if (klaar) return; gekozen = idx(r, c); teken(); }
  function vul(w) { if (klaar || gekozen < 0) return; var r = Math.floor(gekozen / N), c = gekozen % N; zetten++; bord[r][c] = bord[r][c] === w ? 0 : w; teken(); tel(); }

  function tel() {
    var gevuld = 0, goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] > 0) gevuld++;
    for (var r2 = 0; r2 < N; r2++) { var s = 0; for (var c2 = 0; c2 < N; c2++) s += bord[r2][c2]; if (s === rijSom[r2]) goed++; }
    for (var c3 = 0; c3 < N; c3++) { var s2 = 0; for (var r3 = 0; r3 < N; r3++) s2 += bord[r3][c3]; if (s2 === kolSom[c3]) goed++; }
    Speelhal.bezig(goed);
    if (gevuld === N * N && goed === 2 * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle rijen en kolommen kloppen" }); }
  }

  function nieuw() {
    maak(); bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r][c] = 0; }
    klaar = false; zetten = 0; gekozen = -1; begintijd = Date.now();
    knoppen.innerHTML = "";
    for (var w = 1; w <= 9; w++) (function (d) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein"; k.textContent = d;
      k.addEventListener("click", function () { vul(d); }); knoppen.appendChild(k);
    })(w);
    Speelhal.bezig(0); teken();
  }
  document.addEventListener("keydown", function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= 9) vul(n); });
  window.spelOpnieuw = nieuw; nieuw();
})();
