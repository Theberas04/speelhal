// Nonogram in kleur: Nonogram in kleur: een vogel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 10, KLEUREN = ["#2f6df6", "#e03b3b"];
  var oplossing, bord, klaar = false, begintijd = 0, zetten = 0;
  var zaad = 144, rand;
  if (zaad) { rand = function () { zaad = (zaad * 1103515245 + 12345) & 0x7fffffff; return zaad / 0x7fffffff; }; for (var w = 0; w < 8; w++) rand(); }
  else rand = Math.random;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Kies een kleur en vul vakjes tot de getallen kloppen.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster); vlak.appendChild(knoppen);

  function maakOplossing() {
    oplossing = [];
    for (var i = 0; i < N; i++) {
      oplossing.push([]);
      for (var j = 0; j < N; j++) oplossing[i].push(rand() < 0.6 ? Math.floor(rand() * KLEUREN.length) : -1);
    }
    if (KLEUREN.length > 1) {
      var gebruikt = false;
      for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) if (oplossing[r2][c2] === 1) gebruikt = true;
      if (!gebruikt) oplossing[0][0] = 1;
    }
  }
  function runs(lijn) {
    var uit = [], vorige = -2, t = 0;
    for (var i = 0; i < lijn.length; i++) {
      var v = lijn[i];
      if (v >= 0 && v === vorige) t++;
      else { if (t > 0) uit.push({ kleur: vorige, n: t }); if (v >= 0) { vorige = v; t = 1; } else { vorige = -2; t = 0; } }
    }
    if (t > 0) uit.push({ kleur: vorige, n: t });
    return uit.length ? uit : [{ kleur: -1, n: 0 }];
  }
  function maat() { return N <= 10 ? 28 : (N <= 15 ? 24 : 20); }
  function teken() {
    rooster.innerHTML = "";
    var m = maat();
    rooster.style.gridTemplateColumns = "auto repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    var kc = [], rc = [], j, i;
    for (j = 0; j < N; j++) { var kk = []; for (i = 0; i < N; i++) kk.push(oplossing[i][j]); kc.push(runs(kk)); }
    for (i = 0; i < N; i++) rc.push(runs(oplossing[i]));
    var hoek = document.createElement("div"); rooster.appendChild(hoek);
    for (j = 0; j < N; j++) {
      var kdc = document.createElement("div");
      kdc.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:flex-end;font-size:0.7rem;line-height:1;height:" + (m + 6) + "px;";
      kc[j].forEach(function (run) {
        var s = document.createElement("span"); s.textContent = run.n;
        if (run.kleur >= 0) s.style.color = KLEUREN[run.kleur];
        kdc.appendChild(s);
      });
      rooster.appendChild(kdc);
    }
    for (i = 0; i < N; i++) {
      var rdc = document.createElement("div");
      rdc.style.cssText = "display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:0.7rem;padding-right:4px;";
      rc[i].forEach(function (run) {
        var s = document.createElement("span"); s.textContent = run.n;
        if (run.kleur >= 0) s.style.color = KLEUREN[run.kleur];
        rdc.appendChild(s);
      });
      rooster.appendChild(rdc);
      for (j = 0; j < N; j++) {
        var cel = document.createElement("button");
        cel.type = "button"; cel.className = "knopje";
        var v = bord[i][j];
        cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;border-radius:3px;border:1px solid #c9d3e6;background:" + (v >= 0 ? KLEUREN[v] : "#ffffff") + ";";
        (function (r, k) { cel.addEventListener("click", function () { klik(r, k); }); })(i, j);
        rooster.appendChild(cel);
      }
    }
  }
  function telGoed() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] === oplossing[r][c]) goed++;
    return goed;
  }
  function afronden() {
    klaar = true;
    Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "nonogram opgelost" });
  }
  function klik(i, j) {
    if (klaar) return;
    zetten++;
    var v = bord[i][j];
    v++; if (v >= KLEUREN.length) v = -1; bord[i][j] = v;
    teken();
    Speelhal.bezig(telGoed());
    if (telGoed() === N * N) afronden();
  }
  function nieuw() {
    maakOplossing();
    bord = [];
    for (var a = 0; a < N; a++) { bord.push([]); for (var b = 0; b < N; b++) bord[a].push(-1); }
    klaar = false; zetten = 0; begintijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();