// Lampen aansluiten: leg een draad van de stroombron naar elke lamp.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7, CEL = 60;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik op vakjes om draad te leggen; alle lampen moeten stroom krijgen.";
  vlak.appendChild(klad);

  var BRON = 3 * N + 0;
  var LAMPEN = [1 * N + 3, 3 * N + 6, 5 * N + 3];
  var MUREN = [0 * N + 4, 1 * N + 4, 2 * N + 4, 4 * N + 2, 5 * N + 2, 6 * N + 2, 3 * N + 4, 4 * N + 6, 2 * N + 6];
  var draad, klaar, zetten;

  function nieuw() {
    draad = [];
    for (var i = 0; i < N * N; i++) draad.push(false);
    klaar = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }
  function muur(i) { return MUREN.indexOf(i) >= 0; }
  function isBron(i) { return i === BRON; }
  function isLamp(i) { return LAMPEN.indexOf(i) >= 0; }
  function geleidt(i) { return isBron(i) || isLamp(i) || draad[i]; }

  function stroom() {
    var gezien = {}, stapel = [BRON];
    gezien[BRON] = true;
    while (stapel.length) {
      var i = stapel.pop();
      var x = i % N, y = Math.floor(i / N);
      var buren = [];
      if (x > 0) buren.push(i - 1);
      if (x < N - 1) buren.push(i + 1);
      if (y > 0) buren.push(i - N);
      if (y < N - 1) buren.push(i + N);
      buren.forEach(function (b) {
        if (!gezien[b] && geleidt(b) && !muur(b)) { gezien[b] = true; stapel.push(b); }
      });
    }
    return gezien;
  }

  function teken() {
    var aan = stroom();
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL, y = Math.floor(i / N) * CEL;
      if (muur(i)) { stift.fillStyle = "#2b3140"; }
      else if (isBron(i)) { stift.fillStyle = "#f59e0b"; }
      else if (isLamp(i)) { stift.fillStyle = aan[i] ? "#fde047" : "#cbd5e1"; }
      else if (draad[i]) { stift.fillStyle = aan[i] ? "#93c5fd" : "#dbeafe"; }
      else { stift.fillStyle = "#ffffff"; }
      stift.fillRect(x + 2, y + 2, CEL - 4, CEL - 4);
      stift.strokeStyle = "#e6e8f0"; stift.strokeRect(x + 2, y + 2, CEL - 4, CEL - 4);
      if (isBron(i)) { stift.fillStyle = "#111827"; stift.font = "bold 16px system-ui, sans-serif"; stift.fillText("bron", x + 12, y + 36); }
      if (isLamp(i)) { stift.fillStyle = aan[i] ? "#a16207" : "#6b7280"; stift.font = "bold 14px system-ui, sans-serif"; stift.fillText("lamp", x + 12, y + 36); }
    }
  }

  function klik(i) {
    if (klaar || muur(i) || isBron(i) || isLamp(i)) return;
    draad[i] = !draad[i];
    zetten++;
    Speelhal.bezig(LAMPEN.filter(function (l) { return stroom()[l]; }).length);
    teken();
    var aan = stroom();
    var alles = LAMPEN.every(function (l) { return aan[l]; });
    if (alles) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "alle lampen branden" });
    }
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (doek.width / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (doek.height / r.height);
    var x = Math.floor(cx / CEL), y = Math.floor(cy / CEL);
    if (x < 0 || y < 0 || x >= N || y >= N) return -1;
    return y * N + x;
  }
  doek.addEventListener("click", function (e) { var i = cel(e); if (i >= 0) klik(i); });
  doek.addEventListener("touchstart", function (e) { var i = cel(e); if (i >= 0) klik(i); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
