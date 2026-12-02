// Tangram leggen: sleep de zeven stukken naar de passende plaats in het figuur.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 520, H = 480;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep elk stuk naar het lege vak met dezelfde vorm.";
  vlak.appendChild(klad);

  function driehoek(been) { return [[-been / 2, been / 2], [been / 2, been / 2], [-been / 2, -been / 2]]; }
  var STUKKEN = [
    { pts: driehoek(84), kleur: "#2563eb", tx: 150, ty: 210 },
    { pts: driehoek(84), kleur: "#dc2626", tx: 190, ty: 250 },
    { pts: driehoek(60), kleur: "#0f9d58", tx: 150, ty: 300 },
    { pts: driehoek(42), kleur: "#f59e0b", tx: 118, ty: 250 },
    { pts: driehoek(42), kleur: "#7c3aed", tx: 250, ty: 210 },
    { pts: [[-30, -30], [30, -30], [30, 30], [-30, 30]], kleur: "#0e7490", tx: 250, ty: 320 },
    { pts: [[-40, 20], [0, 20], [40, -20], [0, -20]], kleur: "#b45309", tx: 340, ty: 300 }
  ];
  var stukken, vast, sleep, klaar, zetten;

  function nieuw() {
    stukken = STUKKEN.map(function (s, i) {
      return { pts: s.pts, kleur: s.kleur, tx: s.tx, ty: s.ty, x: 70 + (i % 4) * 120, y: 400 + Math.floor(i / 4) * 60, thuis: true };
    });
    vast = 0; sleep = null; klaar = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function pad(pts, cx, cy, vul) {
    stift.beginPath();
    stift.moveTo(cx + pts[0][0], cy + pts[0][1]);
    for (var i = 1; i < pts.length; i++) stift.lineTo(cx + pts[i][0], cy + pts[i][1]);
    stift.closePath();
    if (vul) { stift.fillStyle = vul; stift.fill(); }
    else { stift.setLineDash([5, 4]); stift.stroke(); stift.setLineDash([]); }
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    stift.strokeStyle = "#94a3b8"; stift.lineWidth = 2;
    stukken.forEach(function (s) { if (!s.geplaatst) pad(s.pts, s.tx, s.ty); });
    stukken.forEach(function (s) {
      if (s.geplaatst) { pad(s.pts, s.tx, s.ty, s.kleur); }
      else { pad(s.pts, s.x, s.y, s.kleur); }
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Geplaatst " + vast + " van " + stukken.length, 16, 28);
  }

  function kies(e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (H / r.height);
    for (var i = stukken.length - 1; i >= 0; i--) {
      var s = stukken[i];
      if (s.geplaatst) continue;
      var minx = Math.min.apply(null, s.pts.map(function (p) { return p[0]; }));
      var maxx = Math.max.apply(null, s.pts.map(function (p) { return p[0]; }));
      var miny = Math.min.apply(null, s.pts.map(function (p) { return p[1]; }));
      var maxy = Math.max.apply(null, s.pts.map(function (p) { return p[1]; }));
      if (cx > s.x + minx - 4 && cx < s.x + maxx + 4 && cy > s.y + miny - 4 && cy < s.y + maxy + 4) { sleep = s; zetten++; return; }
    }
  }
  function beweeg(e) {
    if (!sleep) return;
    var r = doek.getBoundingClientRect();
    sleep.x = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    sleep.y = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (H / r.height);
    teken();
  }
  function los() {
    if (!sleep) return;
    if (Math.hypot(sleep.x - sleep.tx, sleep.y - sleep.ty) < 40) {
      sleep.x = sleep.tx; sleep.y = sleep.ty; sleep.geplaatst = true; vast++;
      if (vast === stukken.length) {
        klaar = true;
        Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "figuur compleet" });
      }
    }
    sleep = null; teken();
  }

  doek.addEventListener("mousedown", kies);
  doek.addEventListener("mousemove", beweeg);
  window.addEventListener("mouseup", los);
  doek.addEventListener("touchstart", function (e) { kies(e); e.preventDefault(); }, { passive: false });
  doek.addEventListener("touchmove", function (e) { beweeg(e); e.preventDefault(); }, { passive: false });
  window.addEventListener("touchend", los);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
