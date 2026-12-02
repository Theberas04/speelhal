// Magisch vierkant 5×5: vul de lege vakjes zodat elke rij, kolom en diagonaal 65 is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, CEL = 56, SOM = 65;
  var veld, vast, palet, keuze, zetten, klaar, beginTijd;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center";
  vlak.appendChild(sch);
  var bord = document.createElement("div"); bord.className = "grid"; sch.appendChild(bord);
  var pal = document.createElement("div"); pal.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:340px"; sch.appendChild(pal);
  var meld = document.createElement("p"); meld.className = "klad"; vlak.appendChild(meld);

  function siamese() {
    var g = [];
    for (var i = 0; i < N * N; i++) g.push(0);
    var r = 0, c = Math.floor(N / 2);
    for (var n = 1; n <= N * N; n++) {
      g[r * N + c] = n;
      var nr = (r - 1 + N) % N, nc = (c + 1) % N;
      if (g[nr * N + nc]) { nr = (r + 1) % N; nc = c; }
      r = nr; c = nc;
    }
    return g;
  }
  function nieuw() {
    var vol = siamese();
    veld = vol.slice();
    vast = [];
    var leeg = [];
    for (var i = 0; i < N * N; i++) leeg.push(i);
    leeg.sort(function () { return Math.random() - 0.5; });
    var weg = leeg.slice(0, 8);
    palet = [];
    weg.forEach(function (i) { vast[i] = false; palet.push(veld[i]); veld[i] = 0; });
    for (var j = 0; j < N * N; j++) if (vast[j] === undefined) vast[j] = true;
    palet.sort(function (a, b) { return a - b; });
    keuze = -1; zetten = 0; klaar = false; beginTijd = Date.now();
    meld.textContent = "Kies een getal en klik een leeg vakje. Klik een gevuld vakje om het terug te leggen.";
    Speelhal.bezig(0); teken();
  }
  function klaarBord() {
    for (var r = 0; r < N; r++) { var s = 0; for (var c = 0; c < N; c++) s += veld[r * N + c]; if (s !== SOM) return false; }
    for (var c2 = 0; c2 < N; c2++) { var s2 = 0; for (var r2 = 0; r2 < N; r2++) s2 += veld[r2 * N + c2]; if (s2 !== SOM) return false; }
    var d1 = 0, d2 = 0;
    for (var k = 0; k < N; k++) { d1 += veld[k * N + k]; d2 += veld[k * N + (N - 1 - k)]; }
    return d1 === SOM && d2 === SOM;
  }
  function zet(i) {
    if (klaar) return;
    if (!vast[i]) {
      if (veld[i]) { palet.push(veld[i]); palet.sort(function (a, b) { return a - b; }); veld[i] = 0; teken(); return; }
      if (keuze < 0) { meld.textContent = "Kies eerst een getal uit de lijst."; return; }
      veld[i] = keuze;
      palet.splice(palet.indexOf(keuze), 1);
      keuze = -1;
      zetten++;
      Speelhal.bezig(zetten);
      teken();
      if (palet.length === 0 && klaarBord()) {
        klaar = true;
        meld.textContent = "Magisch! Alles telt op tot " + SOM + ".";
        Speelhal.klaar({ score: Math.max(10, 500 - zetten), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " geplaatst" });
      }
    } else { meld.textContent = "Dit getal staat alvast."; }
  }
  function teken() {
    bord.innerHTML = ""; bord.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)"; bord.style.gap = "4px";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button"); vak.type = "button"; vak.className = "knopje";
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-weight:700;font-size:1.2rem;background:" + (vast[i] ? "#f1f2f7" : "#e8efff") + ";";
      vak.textContent = veld[i] || "";
      (function (index) { vak.addEventListener("click", function () { zet(index); }); })(i);
      bord.appendChild(vak);
    }
    pal.innerHTML = "";
    palet.forEach(function (n) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:44px;font-weight:700" + (keuze === n ? ";background:#c7d7ff" : "");
      b.textContent = n;
      b.addEventListener("click", function () { keuze = n; teken(); });
      pal.appendChild(b);
    });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();