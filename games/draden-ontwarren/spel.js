// Draden ontwarren: verbind elk gekleurd punt met zijn partner zonder te kruisen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, CEL = 72;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  meld.textContent = "Sleep van een punt naar zijn partner; draden mogen niet kruisen.";
  vlak.appendChild(meld);

  var KLEUREN = ["#2563eb", "#dc2626", "#0f9d58"];
  var eindpunt, paden, actief, klaar, zetten;

  function nieuw() {
    eindpunt = {};
    eindpunt[0] = 0; eindpunt[4] = 0;
    eindpunt[20] = 1; eindpunt[24] = 1;
    eindpunt[12] = 2; eindpunt[2] = 2;
    paden = [[], [], []];
    actief = -1; klaar = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function xy(i) { return [i % N, Math.floor(i / N)]; }
  function buur(a, b) {
    var p = xy(a), q = xy(b);
    return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) === 1;
  }
  function inPad(c) {
    for (var k = 0; k < 3; k++) if (paden[k].indexOf(c) >= 0) return k;
    return -1;
  }
  function verbonden(k) {
    var p = paden[k];
    if (p.length < 2) return false;
    var a = p[0], b = p[p.length - 1];
    return eindpunt[a] === k && eindpunt[b] === k && a !== b;
  }

  function kies(i) {
    if (eindpunt[i] !== undefined) { actief = eindpunt[i]; paden[actief] = [i]; return; }
    var k = inPad(i);
    if (k >= 0) { actief = k; paden[k] = paden[k].slice(0, paden[k].indexOf(i) + 1); }
  }

  function sleep(i) {
    if (actief < 0 || klaar) return;
    var p = paden[actief], laatste = p[p.length - 1];
    if (i === laatste || !buur(i, laatste)) return;
    if (i === p[p.length - 2]) { p.pop(); teken(); return; }
    if (eindpunt[i] !== undefined && eindpunt[i] !== actief) return;
    if (inPad(i) >= 0) return;
    p.push(i);
    teken();
    controleer();
  }

  function controleer() {
    var alles = true;
    for (var k = 0; k < 3; k++) if (!verbonden(k)) alles = false;
    if (alles && !klaar) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "alle draden verbonden" });
    }
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    stift.strokeStyle = "#e6e8f0"; stift.lineWidth = 1;
    for (var i = 0; i <= N; i++) {
      stift.beginPath(); stift.moveTo(i * CEL, 0); stift.lineTo(i * CEL, N * CEL); stift.stroke();
      stift.beginPath(); stift.moveTo(0, i * CEL); stift.lineTo(N * CEL, i * CEL); stift.stroke();
    }
    for (var k = 0; k < 3; k++) {
      var p = paden[k];
      stift.strokeStyle = KLEUREN[k]; stift.lineWidth = 10; stift.lineCap = "round";
      if (p.length > 1) {
        stift.beginPath();
        for (var j = 0; j < p.length; j++) {
          var c = xy(p[j]);
          var cx = c[0] * CEL + CEL / 2, cy = c[1] * CEL + CEL / 2;
          if (j === 0) stift.moveTo(cx, cy); else stift.lineTo(cx, cy);
        }
        stift.stroke();
      }
    }
    for (var e in eindpunt) {
      var c = xy(Number(e));
      stift.fillStyle = KLEUREN[eindpunt[e]];
      stift.beginPath(); stift.arc(c[0] * CEL + CEL / 2, c[1] * CEL + CEL / 2, 13, 0, Math.PI * 2); stift.fill();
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

  doek.addEventListener("mousedown", function (e) { var i = cel(e); if (i >= 0) { zetten++; kies(i); teken(); } });
  doek.addEventListener("mousemove", function (e) { if (actief >= 0) sleep(cel(e)); });
  window.addEventListener("mouseup", function () { actief = -1; });
  doek.addEventListener("touchstart", function (e) { var i = cel(e); if (i >= 0) { zetten++; kies(i); teken(); } e.preventDefault(); }, { passive: false });
  doek.addEventListener("touchmove", function (e) { if (actief >= 0) sleep(cel(e)); e.preventDefault(); }, { passive: false });
  window.addEventListener("touchend", function () { actief = -1; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
