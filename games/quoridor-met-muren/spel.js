// Quoridor met muren: tien muren elk; loop naar de overkant voor de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 9;
  var bord, klaar, begin, zetten, muren, beurt;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 44px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function ix(a, b) { return (a >= 0 && a < N && b >= 0 && b < N) ? b * N + a : -1; }
  function buren(i) {
    var x = i % N, y = Math.floor(i / N), uit = [];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var s = ix(x + d[0], y + d[1]); if (s >= 0) uit.push(s); });
    return uit;
  }
  function padVan(b, van, doel) {
    var dist = {}, q = [van], i;
    dist[van] = 0;
    while (q.length) {
      var c = q.shift();
      if (doel(c)) return dist[c];
      buren(c).forEach(function (n) {
        if (b[n] === 3) return;
        if (dist[n] === undefined) { dist[n] = dist[c] + 1; q.push(n); }
      });
    }
    return 999;
  }
  function eersteStap(b, van, doel) {
    var dist = {}, q = [van], ouder = {}, i;
    dist[van] = 0;
    while (q.length) {
      var c = q.shift();
      if (doel(c)) { var k = c; while (ouder[k] !== undefined && ouder[k] !== van) k = ouder[k]; return k; }
      buren(c).forEach(function (n) { if (b[n] !== 3 && dist[n] === undefined) { dist[n] = dist[c] + 1; ouder[n] = c; q.push(n); } });
    }
    return -1;
  }
  function witDoel(i) { return Math.floor(i / N) === 0; }
  function zwartDoel(i) { return Math.floor(i / N) === N - 1; }

  function nieuw() {
    bord = new Array(N * N).fill(0);
    bord[(N - 1) * N + Math.floor(N / 2)] = 1; bord[Math.floor(N / 2)] = 2;
    klaar = false; begin = Date.now(); zetten = 0; muren = [10, 10]; beurt = 1;
    klad.textContent = "Jij bent blauw (onder). Klik naast je pion om te lopen, elders om een muur te zetten.";
    Speelhal.bezig(0);
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function klik(i) {
    if (klaar || beurt !== 1) return;
    var pion = bord.indexOf(1);
    if (bord[i] === 0) {
      if (buren(pion).indexOf(i) >= 0) {
        bord[pion] = 0; bord[i] = 1; zetten++; teken();
        if (witDoel(i)) return einde(true, "Je bereikte de overkant!");
        beurt = 2; setTimeout(zwart, 320); return;
      }
      if (muren[1] > 0) {
        bord[i] = 3; muren[1]--; zetten++; teken();
        beurt = 2; setTimeout(zwart, 320);
      }
    }
  }
  function zwart() {
    if (klaar || beurt !== 2) return;
    var pion = bord.indexOf(2);
    var eigenPad = padVan(bord, pion, zwartDoel), witPad = padVan(bord, bord.indexOf(1), witDoel);
    if (muren[0] > 0 && witPad <= eigenPad) {
      var beste = -1, kies = -1, i;
      for (i = 0; i < bord.length; i++) if (bord[i] === 0 && buren(bord.indexOf(1)).indexOf(i) < 0 && buren(pion).indexOf(i) < 0) {
        bord[i] = 3;
        var wr = padVan(bord, bord.indexOf(1), witDoel);
        bord[i] = 0;
        if (wr - witPad > beste) { beste = wr - witPad; kies = i; }
      }
      if (kies >= 0) { bord[kies] = 3; muren[0]--; zetten++; teken(); beurt = 1; return; }
    }
    var stap = eersteStap(bord, pion, zwartDoel);
    if (stap >= 0) { bord[pion] = 0; bord[stap] = 2; zetten++; }
    teken();
    if (zwartDoel(bord.indexOf(2))) return einde(false, "De computer bereikte de overkant.");
    beurt = 1;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var achter = bord[i] === 3 ? "#7a5230" : bord[i] === 1 ? "#2563eb" : bord[i] === 2 ? "#c0272d" : "#eef1f8";
      knop.style.cssText = "width:44px;height:44px;border-radius:8px;background:" + achter + ";border-color:#c9cdda;" +
        (bord[i] === 0 && buren(bord.indexOf(1)).indexOf(i) >= 0 && beurt === 1 ? "outline:2px solid #2563eb;" : "");
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
    klad.textContent = "Muren over: jij " + muren[1] + ", computer " + muren[0] + ". Klik naast je pion om te lopen.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
