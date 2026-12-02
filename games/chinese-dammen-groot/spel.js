// Chinese dammen groot: zeshoekig bord met verre sprongen naar de overkant.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R0 = 5, DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  var cellen = [], sleutel = {}, bord, gekozen, doelen, klaar, begin, zetten;
  var doek = document.createElement("canvas"), stift, maat = 28;
  doek.width = 620; doek.height = 480;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  (function bouw() {
    for (var q = -R0; q <= R0; q++) for (var r = -R0; r <= R0; r++) {
      if (Math.abs(q + r) > R0) continue;
      sleutel[q + "," + r] = cellen.length;
      cellen.push({ q: q, r: r, sx: 300 + maat * (q + r / 2), sy: 240 + maat * 0.87 * r });
    }
  })();
  function buur(q, r) {
    var uit = [];
    DIRS.forEach(function (d) { var s = sleutel[(q + d[0]) + "," + (r + d[1])]; if (s !== undefined) uit.push(s); });
    return uit;
  }
  var buren = cellen.map(function (c) { return buur(c.q, c.r); });

  function nieuw() {
    bord = new Array(cellen.length).fill(0);
    cellen.forEach(function (c, i) { if (c.q === -R0) bord[i] = 1; });
    gekozen = -1; doelen = []; klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Schuif of spring met je stukken naar de rechterkolom.";
    Speelhal.bezig(0);
    teken();
  }
  function bereik(i) {
    var seen = [], uit = [], q = [i];
    seen[i] = 1;
    while (q.length) {
      var c = q.shift();
      buren[c].forEach(function (n) {
        if (bord[n] === 0) { if (!seen[n]) { seen[n] = 1; uit.push(n); q.push(n); } }
        else {
          var j = sleutel[(2 * cellen[n].q - cellen[c].q) + "," + (2 * cellen[n].r - cellen[c].r)];
          if (j !== undefined && bord[j] === 0 && !seen[j]) { seen[j] = 1; uit.push(j); q.push(j); }
        }
      });
    }
    return uit;
  }
  function thuis() {
    var n = 0;
    cellen.forEach(function (c, i) { if (c.q === R0 && bord[i] === 1) n++; });
    return n === cellen.filter(function (c) { return c.q === -R0; }).length;
  }
  function klik(i) {
    if (klaar) return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      bord[i] = 1; bord[gekozen] = 0; zetten++; gekozen = -1; doelen = [];
      Speelhal.bezig(zetten); teken();
      if (thuis()) {
        klaar = true;
        Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, tijdMs: Date.now() - begin, detail: "Over in " + zetten + " zetten." });
      }
      return;
    }
    if (bord[i] === 1) { gekozen = i; doelen = bereik(i); }
    else { gekozen = -1; doelen = []; }
    teken();
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    var i, c;
    for (i = 0; i < cellen.length; i++) {
      c = cellen[i];
      stift.beginPath();
      stift.arc(c.sx, c.sy, c.q === -R0 ? 15 : c.q === R0 ? 15 : 13, 0, Math.PI * 2);
      stift.fillStyle = gekozen === i ? "#b8c9f7" : doelen.indexOf(i) >= 0 ? "#ffe7a3" : (c.q === R0 ? "#d9f2dd" : "#e2e6f0");
      stift.fill();
      stift.lineWidth = 2; stift.strokeStyle = "#b9bfd0"; stift.stroke();
      if (bord[i] === 1) { stift.beginPath(); stift.arc(c.sx, c.sy, 9, 0, Math.PI * 2); stift.fillStyle = "#2563eb"; stift.fill(); }
    }
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    var beste = -1, bd = 1e9;
    cellen.forEach(function (c, idx) { var d = Math.abs(c.sx - px) + Math.abs(c.sy - py); if (d < bd) { bd = d; beste = idx; } });
    if (bd < 22) klik(beste);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
