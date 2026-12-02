// Hashi: verbind de eilandjes met bruggen tot elke brugwaarde klopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var EILANDEN = [[0, 0, 2], [2, 0, 2], [0, 2, 2], [2, 2, 2]];
  var cv = document.createElement("canvas");
  cv.width = 360; cv.height = 360;
  cv.style.touchAction = "none";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik twee eilandjes aan om een brug te leggen (nogmaals voor dubbel).";
  vlak.appendChild(klad);
  var bruggen, keuze, klaar, begin;

  function pos(i) {
    return { x: 40 + EILANDEN[i][0] * 70, y: 40 + EILANDEN[i][1] * 70 };
  }
  function ingelijnd(a, b) {
    var A = EILANDEN[a], B = EILANDEN[b];
    if (A[0] === B[0]) {
      var lo = Math.min(A[1], B[1]), hi = Math.max(A[1], B[1]);
      for (var i = 0; i < EILANDEN.length; i++) {
        if (i !== a && i !== b && EILANDEN[i][0] === A[0] && EILANDEN[i][1] > lo && EILANDEN[i][1] < hi) return false;
      }
      return true;
    }
    if (A[1] === B[1]) {
      var lo2 = Math.min(A[0], B[0]), hi2 = Math.max(A[0], B[0]);
      for (var j = 0; j < EILANDEN.length; j++) {
        if (j !== a && j !== b && EILANDEN[j][1] === A[1] && EILANDEN[j][0] > lo2 && EILANDEN[j][0] < hi2) return false;
      }
      return true;
    }
    return false;
  }
  function sleutel(a, b) { return Math.min(a, b) + "-" + Math.max(a, b); }
  function graad(i) {
    var s = 0;
    for (var k in bruggen) {
      var d = k.split("-");
      if (Number(d[0]) === i || Number(d[1]) === i) s += bruggen[k];
    }
    return s;
  }
  function nieuw() {
    bruggen = {}; keuze = -1; klaar = false; begin = performance.now();
    Speelhal.bezig(0);
    teken();
  }
  function tik(x, y) {
    if (klaar) return;
    var dichtst = -1, dd = 1e9;
    for (var i = 0; i < EILANDEN.length; i++) {
      var p = pos(i);
      var af = Math.hypot(x - p.x, y - p.y);
      if (af < dd) { dd = af; dichtst = i; }
    }
    if (dd > 34) { keuze = -1; teken(); return; }
    if (keuze === -1) { keuze = dichtst; teken(); return; }
    if (keuze === dichtst) { keuze = -1; teken(); return; }
    if (!ingelijnd(keuze, dichtst)) { keuze = dichtst; teken(); return; }
    var k = sleutel(keuze, dichtst);
    var oud = bruggen[k] || 0;
    var nieuw2 = (oud + 1) % 3;
    if (nieuw2 === 0) delete bruggen[k]; else bruggen[k] = nieuw2;
    if (graad(keuze) > EILANDEN[keuze][2] || graad(dichtst) > EILANDEN[dichtst][2]) {
      if (nieuw2 === 0) delete bruggen[k];
      else bruggen[k] = oud;
      klad.textContent = "Dat past niet bij de getallen.";
    } else {
      klad.textContent = "Bruggen gelegd.";
    }
    keuze = -1;
    teken();
    controleer();
  }
  function controleer() {
    for (var i = 0; i < EILANDEN.length; i++) if (graad(i) !== EILANDEN[i][2]) return;
    klaar = true;
    var ms = Math.round(performance.now() - begin);
    klad.textContent = "Alle eilandjes zijn verbonden!";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, gewonnen: true, detail: "alle bruggen kloppen" });
  }
  function teken() {
    ctx.clearRect(0, 0, 360, 360);
    for (var k in bruggen) {
      var d = k.split("-");
      var a = pos(Number(d[0])), b = pos(Number(d[1]));
      var n = bruggen[k];
      var dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y);
      for (var t = 0; t < n; t++) {
        var off = n === 2 ? (t === 0 ? -5 : 5) : 0;
        ctx.beginPath();
        ctx.moveTo(a.x + off * dy, a.y + off * dx);
        ctx.lineTo(b.x + off * dy, b.y + off * dx);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#2563eb";
        ctx.stroke();
      }
    }
    for (var i = 0; i < EILANDEN.length; i++) {
      var p = pos(i);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 22, 0, Math.PI * 2);
      ctx.fillStyle = i === keuze ? "#2563eb" : "#eef1f9";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#1b1f2a";
      ctx.stroke();
      ctx.fillStyle = i === keuze ? "#fff" : "#1b1f2a";
      ctx.font = "700 20px system-ui";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(EILANDEN[i][2]), p.x, p.y + 1);
    }
  }
  function tel(e) {
    var r = cv.getBoundingClientRect();
    tik(Math.round((e.clientX - r.left) / r.width * 360), Math.round((e.clientY - r.top) / r.height * 360));
  }
  cv.addEventListener("pointerdown", tel);
  window.spelOpnieuw = nieuw;
  nieuw();
})();