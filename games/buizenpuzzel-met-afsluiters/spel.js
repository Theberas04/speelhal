// Buizenpuzzel met afsluiters: draai de buizen en open de kranen zodat het water naar de uitgang komt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, CEL = 64;
  var UP = 1, RIGHT = 2, DOWN = 4, LEFT = 8;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(meld);
  var doel, rot, kraan, zetten, klaar, gezien, beginTijd;
  var BUUR = [[0, -1, UP, DOWN], [1, 0, RIGHT, LEFT], [0, 1, DOWN, UP], [-1, 0, LEFT, RIGHT]];

  function draaiMasker(m, r) {
    for (var k = 0; k < r; k++) {
      var n = 0;
      if (m & UP) n |= RIGHT;
      if (m & RIGHT) n |= DOWN;
      if (m & DOWN) n |= LEFT;
      if (m & LEFT) n |= UP;
      m = n;
    }
    return m;
  }
  function maskVan(i) { return kraan[i] !== null ? doel[i] : draaiMasker(doel[i], rot[i]); }
  function open(i) { return kraan[i] === null ? true : kraan[i]; }

  function stroom() {
    gezien = new Array(N * N).fill(false);
    if (!open(0)) return;
    gezien[0] = true;
    var rij = [0], stappen = 0;
    while (rij.length && stappen++ < 6000) {
      var c = rij.shift(), x = c % N, y = Math.floor(c / N), m = maskVan(c);
      for (var b = 0; b < 4; b++) {
        if (!(m & BUUR[b][2])) continue;
        var nx = x + BUUR[b][0], ny = y + BUUR[b][1];
        if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        var nc = ny * N + nx;
        if (!gezien[nc] && open(nc) && (maskVan(nc) & BUUR[b][3])) { gezien[nc] = true; rij.push(nc); }
      }
    }
  }

  function maakBoom() {
    doel = new Array(N * N).fill(0);
    var ouder = new Array(N * N).fill(-1);
    var gehad = new Array(N * N).fill(false);
    var stapel = [0];
    gehad[0] = true;
    var veilig = 0;
    while (stapel.length && veilig++ < 8000) {
      var c = stapel[stapel.length - 1], x = c % N, y = Math.floor(c / N), opties = [];
      for (var b = 0; b < 4; b++) {
        var nx = x + BUUR[b][0], ny = y + BUUR[b][1];
        if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        if (!gehad[ny * N + nx]) opties.push(b);
      }
      if (opties.length) {
        var b2 = opties[Math.floor(Math.random() * opties.length)];
        var nc = (y + BUUR[b2][1]) * N + (x + BUUR[b2][0]);
        doel[c] |= BUUR[b2][2];
        doel[nc] |= BUUR[b2][3];
        gehad[nc] = true;
        ouder[nc] = c;
        stapel.push(nc);
      } else stapel.pop();
    }
    var pad = [], wandel = N * N - 1, teller = 0;
    while (wandel !== -1 && teller++ < N * N) { pad.push(wandel); wandel = ouder[wandel]; }
    return pad;
  }

  function nieuw() {
    var pad = maakBoom();
    rot = [];
    for (var i = 0; i < N * N; i++) rot.push(Math.floor(Math.random() * 4));
    kraan = new Array(N * N).fill(null);
    var binnen = pad.filter(function (p) { return p !== 0 && p !== N * N - 1; });
    binnen.sort(function () { return Math.random() - 0.5; });
    for (var k = 0; k < 3 && k < binnen.length; k++) { kraan[binnen[k]] = false; rot[binnen[k]] = 0; }
    zetten = 0; klaar = false; beginTijd = Date.now();
    meld.textContent = "Klik een buis om te draaien en een kraan om open of dicht te zetten.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar || i < 0 || i >= N * N) return;
    if (kraan[i] !== null) kraan[i] = !kraan[i];
    else { rot[i] = (rot[i] + 1) % 4; }
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    stroom();
    if (gezien[N * N - 1]) {
      klaar = true;
      meld.textContent = "Het water stroomt naar de uitgang!";
      Speelhal.klaar({ score: Math.max(0, 600 - zetten * 2), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " draaien en kranen" });
    }
  }

  function teken() {
    stroom();
    var richt = [[UP, 0, -1], [RIGHT, 1, 0], [DOWN, 0, 1], [LEFT, -1, 0]];
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL, y = Math.floor(i / N) * CEL;
      stift.fillStyle = "#ffffff";
      stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2);
      if (i === 0) { stift.fillStyle = "#c7f0d8"; stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2); }
      else if (i === N * N - 1) { stift.fillStyle = "#ffe6b0"; stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2); }
      var m = maskVan(i), cx = x + CEL / 2, cy = y + CEL / 2;
      stift.strokeStyle = (gezien[i] && open(i)) ? "#2563eb" : "#9aa3bd";
      stift.lineWidth = 9; stift.lineCap = "round";
      for (var d = 0; d < 4; d++) {
        if (!(m & richt[d][0])) continue;
        stift.beginPath(); stift.moveTo(cx, cy);
        stift.lineTo(cx + richt[d][1] * CEL / 2, cy + richt[d][2] * CEL / 2); stift.stroke();
      }
      if (kraan[i] !== null) {
        stift.strokeStyle = kraan[i] ? "#0f9d58" : "#c0272d"; stift.lineWidth = 5;
        stift.beginPath(); stift.arc(cx, cy, CEL * 0.3, 0, Math.PI * 2); stift.stroke();
        stift.beginPath(); stift.moveTo(cx, cy); stift.lineTo(cx + CEL * 0.3 * (kraan[i] ? 1 : 0.35), cy); stift.stroke();
      } else {
        stift.fillStyle = "#1b1f2a"; stift.beginPath(); stift.arc(cx, cy, 5, 0, Math.PI * 2); stift.fill();
      }
    }
  }

  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) * (doek.width / r.width) / CEL);
    var y = Math.floor((e.clientY - r.top) * (doek.height / r.height) / CEL);
    if (x >= 0 && y >= 0 && x < N && y < N) klik(y * N + x);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();