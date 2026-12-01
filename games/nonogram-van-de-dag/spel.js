// Nonogram van de dag: Elke dag één nieuwe.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 10, KLEUREN = ["#2f6df6"];
  var oplossing, bord, klaar = false, begintijd = 0, zetten = 0;
  var zaad = (function () { var d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); })(), rand;
  if (zaad) { rand = function () { zaad = (zaad * 1103515245 + 12345) & 0x7fffffff; return zaad / 0x7fffffff; }; for (var w = 0; w < 8; w++) rand(); }
  else rand = Math.random;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Klik vakjes zwart tot de rijen en kolommen kloppen.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster); vlak.appendChild(knoppen);
  function maakOplossing() {
    oplossing = [];
    for (var i = 0; i < N; i++) {
      oplossing.push([]);
      for (var j = 0; j < N; j++) oplossing[i].push(rand() < 0.55 ? Math.floor(rand() * KLEUREN.length) : -1);
    }
    var tel = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (oplossing[r][c] >= 0) tel++;
    if (tel < Math.max(3, N)) for (var k = 0; k < N; k++) oplossing[0][k] = 0;
    if (KLEUREN.length > 1) {
      var gebruikt = false;
      for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) if (oplossing[r2][c2] === 1) gebruikt = true;
      if (!gebruikt) oplossing[N - 1][N - 1] = 1;
    }
  }
  function rijenClues() {
    var uit = [];
    for (var i = 0; i < N; i++) {
      var runs = [], vorige = -2, t = 0;
      for (var j = 0; j < N; j++) {
        var v = oplossing[i][j];
        if (v >= 0 && v === vorige) t++;
        else { if (t > 0) runs.push({ kleur: vorige, n: t }); if (v >= 0) { vorige = v; t = 1; } else { vorige = -2; t = 0; } }
      }
      if (t > 0) runs.push({ kleur: vorige, n: t });
      uit.push(runs.length ? runs : [{ kleur: -1, n: 0 }]);
    }
    return uit;
  }
  function kolommenClues() {
    var uit = [];
    for (var j = 0; j < N; j++) {
      var runs = [], vorige = -2, t = 0;
      for (var i = 0; i < N; i++) {
        var v = oplossing[i][j];
        if (v >= 0 && v === vorige) t++;
        else { if (t > 0) runs.push({ kleur: vorige, n: t }); if (v >= 0) { vorige = v; t = 1; } else { vorige = -2; t = 0; } }
      }
      if (t > 0) runs.push({ kleur: vorige, n: t });
      uit.push(runs.length ? runs : [{ kleur: -1, n: 0 }]);
    }
    return uit;
  }
  function maat() { return N <= 10 ? 28 : (N <= 15 ? 24 : 20); }
  function teken() {
    rooster.innerHTML = "";
    var m = maat();
    rooster.style.gridTemplateColumns = "auto repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    var rc = rijenClues(), kc = kolommenClues();
    var hoek = document.createElement("div"); hoek.style.width = "auto"; rooster.appendChild(hoek);
    for (var j = 0; j < N; j++) {
      var kdc = document.createElement("div");
      kdc.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:flex-end;font-size:0.7rem;line-height:1;height:" + (m + 6) + "px;";
      kc[j].forEach(function (run) {
        var s = document.createElement("span"); s.textContent = run.n;
        if (run.kleur >= 0) s.style.color = KLEUREN[run.kleur];
        kdc.appendChild(s);
      });
      rooster.appendChild(kdc);
    }
    for (var i = 0; i < N; i++) {
      var rdc = document.createElement("div");
      rdc.style.cssText = "display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:0.7rem;padding-right:4px;";
      rc[i].forEach(function (run) {
        var s = document.createElement("span"); s.textContent = run.n;
        if (run.kleur >= 0) s.style.color = KLEUREN[run.kleur];
        rdc.appendChild(s);
      });
      rooster.appendChild(rdc);
      for (var j2 = 0; j2 < N; j2++) {
        var cel = document.createElement("button");
        cel.type = "button"; cel.className = "knopje";
        var v = bord[i][j2];
        cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;border-radius:3px;border:1px solid #c9d3e6;background:" + (v >= 0 ? KLEUREN[v] : "#ffffff") + ";";
        (function (r, k) { cel.addEventListener("click", function () { klik(r, k); }); })(i, j2);
        rooster.appendChild(cel);
      }
    }
  }
  function telGoed() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] === oplossing[r][c]) goed++;
    return goed;
  }
  function afronden(detail) {
    klaar = true;
    Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: detail });
  }
  function klik(i, j) {
    if (klaar) return;
    zetten++;
    var v = bord[i][j];
    if (KLEUREN.length === 1) bord[i][j] = v >= 0 ? -1 : 0;
    else { v++; if (v >= KLEUREN.length) v = -1; bord[i][j] = v; }
    teken();
    var goed = telGoed();
    Speelhal.bezig(goed);
    if (goed === N * N) afronden("Plaatje klaar");
  }
  function nieuw() {
    maakOplossing();
    bord = [];
    for (var a = 0; a < N; a++) { bord.push([]); for (var b = 0; b < N; b++) bord[a].push(-1); }
    klaar = false; zetten = 0; begintijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }
  var hint = document.createElement("button");
  hint.type = "button"; hint.className = "knopje klein"; hint.textContent = "Onthul één vakje";
  hint.addEventListener("click", function () {
    if (klaar) return;
    var leeg = [];
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] !== oplossing[r][c]) leeg.push([r, c]);
    if (!leeg.length) return;
    var p = leeg[Math.floor(Math.random() * leeg.length)];
    bord[p[0]][p[1]] = oplossing[p[0]][p[1]];
    teken();
    var goed = telGoed();
    Speelhal.bezig(goed);
    if (goed === N * N) afronden("Met hulp van hints");
  });
  if (false) knoppen.appendChild(hint);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
