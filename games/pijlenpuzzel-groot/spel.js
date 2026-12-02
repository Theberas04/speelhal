// Pijlenpuzzel groot: draai elke pijl zodat hij naar de dichtstbijzijnde rand wijst.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7, CEL = 56;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var pijlen, doel, zetten, klaar, beginTijd;
  var DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // 0 boven, 1 rechts, 2 onder, 3 links

  function doelRichting(x, y) {
    var af = [y, N - 1 - x, N - 1 - y, x];
    var beste = 0;
    for (var i = 1; i < 4; i++) if (af[i] < af[beste]) beste = i;
    return beste;
  }
  function nieuw() {
    pijlen = []; doel = [];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var d = doelRichting(x, y);
      doel[y * N + x] = d;
      pijlen[y * N + x] = Math.floor(Math.random() * 4);
    }
    // zorg dat het niet direct goed staat
    var keer = 0;
    while (goed() && keer++ < 50) for (var i = 0; i < N * N; i++) pijlen[i] = (pijlen[i] + 1) % 4;
    zetten = 0; klaar = false; beginTijd = Date.now();
    meld.textContent = "Elke pijl moet naar de dichtstbijzijnde rand wijzen. Klik om te draaien.";
    Speelhal.bezig(0); teken();
  }
  function goed() { for (var i = 0; i < N * N; i++) if (pijlen[i] !== doel[i]) return false; return true; }
  function klik(i) {
    if (klaar || i < 0 || i >= N * N) return;
    pijlen[i] = (pijlen[i] + 1) % 4;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (goed()) {
      klaar = true;
      meld.textContent = "Alle pijlen wijzen goed! (" + zetten + " draaien)";
      Speelhal.klaar({ score: Math.max(10, 1000 - zetten), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " draaien" });
    }
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL, y = Math.floor(i / N) * CEL, cx = x + CEL / 2, cy = y + CEL / 2;
      stift.strokeStyle = "#e6e8f0"; stift.lineWidth = 1; stift.strokeRect(x + 1, y + 1, CEL - 2, CEL - 2);
      var d = DIRS[pijlen[i]];
      stift.strokeStyle = "#2563eb"; stift.lineWidth = 7; stift.lineCap = "round"; stift.lineJoin = "round";
      stift.beginPath(); stift.moveTo(cx - d[0] * 12, cy - d[1] * 12); stift.lineTo(cx + d[0] * 12, cy + d[1] * 12); stift.stroke();
      var ax = cx + d[0] * 12, ay = cy + d[1] * 12;
      stift.beginPath();
      stift.moveTo(ax, ay);
      stift.lineTo(ax - d[0] * 10 - d[1] * 8, ay - d[1] * 10 - d[0] * 8);
      stift.lineTo(ax - d[0] * 10 + d[1] * 8, ay - d[1] * 10 + d[0] * 8);
      stift.closePath(); stift.fillStyle = "#2563eb"; stift.fill();
    }
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) * (doek.width / r.width) / CEL);
    var y = Math.floor((e.clientY - r.top) * (doek.height / r.height) / CEL);
    if (x >= 0 && y >= 0 && x < N && y < N) klik(y * N + x);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();