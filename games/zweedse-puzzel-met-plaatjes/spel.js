// Zweedse puzzel met plaatjes: elke omschrijving is een klein tekeningetje.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 11, CEL = 28;
  var WOORDEN = ["MOLEN", "HUIS", "BOOM", "ZON", "BOOT", "VIS", "SLEUTEL", "HART", "BLOEM", "APPEL", "KLOK", "STER", "VLAG", "MAAN", "TAART"];
  var oplossing, plekken, richting, ingevuld, actief, beginTijd, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;justify-content:center";
  vlak.appendChild(scherm);
  var bord = document.createElement("div");
  bord.className = "grid";
  scherm.appendChild(bord);
  var zij = document.createElement("div");
  zij.style.cssText = "display:flex;flex-direction:column;gap:6px";
  scherm.appendChild(zij);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function tekenPlaatje(woord) {
    var c = document.createElement("canvas");
    c.width = c.height = 40;
    c.style.cssText = "border:1px solid #e6e8f0;border-radius:6px;background:#fff";
    var s = c.getContext("2d");
    s.strokeStyle = "#2563eb"; s.fillStyle = "#c7d7ff"; s.lineWidth = 2.5; s.lineJoin = "round";
    var w = woord.toLowerCase();
    if (w === "molen") { s.beginPath(); s.moveTo(20,20); s.lineTo(6,8); s.moveTo(20,20); s.lineTo(34,8); s.moveTo(20,20); s.lineTo(6,32); s.moveTo(20,20); s.lineTo(34,32); s.stroke(); s.beginPath(); s.arc(20,20,3,0,7); s.fill();}
    else if (w === "huis") { s.beginPath(); s.moveTo(8,20); s.lineTo(20,8); s.lineTo(32,20); s.stroke(); s.strokeRect(12,20,16,14); }
    else if (w === "boom") { s.beginPath(); s.arc(20,15,9,0,7); s.fill(); s.strokeRect(18,22,4,12); }
    else if (w === "zon") { s.beginPath(); s.arc(20,20,8,0,7); s.fill(); for (var i=0;i<8;i++){var a=i*Math.PI/4; s.beginPath(); s.moveTo(20+Math.cos(a)*11,20+Math.sin(a)*11); s.lineTo(20+Math.cos(a)*17,20+Math.sin(a)*17); s.stroke();} }
    else if (w === "boot") { s.beginPath(); s.moveTo(6,26); s.lineTo(34,26); s.lineTo(28,34); s.lineTo(12,34); s.closePath(); s.fill(); s.stroke(); s.beginPath(); s.moveTo(20,26); s.lineTo(20,8); s.lineTo(30,24); s.closePath(); s.stroke();}
    else if (w === "vis") { s.beginPath(); s.ellipse(18,20,11,7,0,0,7); s.fill(); s.stroke(); s.beginPath(); s.moveTo(29,20); s.lineTo(37,14); s.lineTo(37,26); s.closePath(); s.stroke(); }
    else if (w === "sleutel") { s.beginPath(); s.arc(13,14,6,0,7); s.stroke(); s.beginPath(); s.moveTo(17,18); s.lineTo(30,31); s.moveTo(26,27); s.lineTo(30,23); s.moveTo(30,31); s.lineTo(34,27); s.stroke(); }
    else if (w === "hart") { s.beginPath(); s.moveTo(20,32); s.bezierCurveTo(4,20,8,8,20,16); s.bezierCurveTo(32,8,36,20,20,32); s.fill(); s.stroke(); }
    else if (w === "bloem") { s.beginPath(); s.arc(20,14,5,0,7); s.arc(14,20,5,0,7); s.arc(26,20,5,0,7); s.arc(20,26,5,0,7); s.fill(); s.stroke(); }
    else if (w === "appel") { s.beginPath(); s.arc(20,22,10,0,7); s.fill(); s.stroke(); s.beginPath(); s.moveTo(20,12); s.lineTo(24,6); s.stroke(); }
    else if (w === "klok") { s.beginPath(); s.arc(20,22,12,0,7); s.stroke(); s.beginPath(); s.moveTo(20,22); s.lineTo(20,14); s.moveTo(20,22); s.lineTo(26,24); s.stroke(); }
    else if (w === "ster") { for (var j=0;j<5;j++){var a1=j*4*Math.PI/5-Math.PI/2; s.beginPath(); s.moveTo(20,20); s.lineTo(20+Math.cos(a1)*14,20+Math.sin(a1)*14); s.stroke();} }
    else if (w === "vlag") { s.beginPath(); s.moveTo(10,6); s.lineTo(10,36); s.stroke(); s.beginPath(); s.moveTo(10,8); s.lineTo(34,14); s.lineTo(10,22); s.closePath(); s.fill(); s.stroke(); }
    else if (w === "maan") { s.beginPath(); s.arc(22,20,10,0,7); s.fill(); s.globalCompositeOperation = "destination-out"; s.beginPath(); s.arc(28,16,9,0,7); s.fill(); s.globalCompositeOperation = "source-over"; }
    else { s.beginPath(); s.arc(20,20,12,0,7); s.stroke(); s.fillText("?",16,25); }
    return c;
  }

  function maakRooster() {
    var g = new Array(N * N).fill("");
    var plek = [];
    var l = WOORDEN.slice().sort(function (a, b) { return b.length - a.length; });
    var mid = Math.floor(N / 2), e = l[0];
    var x0 = Math.max(0, mid - Math.floor(e.length / 2));
    if (x0 + e.length > N) x0 = N - e.length;
    for (var i = 0; i < e.length; i++) g[mid * N + x0 + i] = e.charAt(i);
    plek.push({ w: e, x: x0, y: mid, dx: 1, dy: 0 });
    for (var k = 1; k < l.length; k++) {
      var w = l[k], gelegd = false;
      for (var poging = 0; poging < 160 && !gelegd; poging++) {
        var anker = plek[Math.floor(Math.random() * plek.length)];
        var li = Math.floor(Math.random() * anker.w.length);
        var letter = anker.w.charAt(li), m = [];
        for (var q = 0; q < w.length; q++) if (w.charAt(q) === letter) m.push(q);
        if (!m.length) continue;
        var mi = m[Math.floor(Math.random() * m.length)];
        var ndx = anker.dy, ndy = anker.dx;
        var ax = anker.x + anker.dx * li, ay = anker.y + anker.dy * li;
        var sx = ax - ndx * mi, sy = ay - ndy * mi;
        var ex = sx + ndx * (w.length - 1), ey = sy + ndy * (w.length - 1);
        if (sx < 0 || sy < 0 || ex < 0 || ey < 0 || sx >= N || sy >= N || ex >= N || ey >= N) continue;
        var ok = true, s, cx, cy;
        for (s = 0; s < w.length; s++) { cx = sx + ndx * s; cy = sy + ndy * s; if (g[cy * N + cx] && g[cy * N + cx] !== w.charAt(s)) { ok = false; break; } }
        if (!ok) continue;
        if (ndx !== 0) { for (s = 0; s < w.length; s++) { cx = sx + s; cy = sy; if (!g[cy * N + cx]) { if (cy > 0 && g[(cy - 1) * N + cx]) { ok = false; break; } if (cy < N - 1 && g[(cy + 1) * N + cx]) { ok = false; break; } } } }
        else { for (s = 0; s < w.length; s++) { cx = sx; cy = sy + s; if (!g[cy * N + cx]) { if (cx > 0 && g[cy * N + cx - 1]) { ok = false; break; } if (cx < N - 1 && g[cy * N + cx + 1]) { ok = false; break; } } } }
        if (!ok) continue;
        var bx = sx - ndx, by = sy - ndy;
        if (bx >= 0 && by >= 0 && bx < N && by < N && g[by * N + bx]) continue;
        var fx = ex + ndx, fy = ey + ndy;
        if (fx >= 0 && fy >= 0 && fx < N && fy < N && g[fy * N + fx]) continue;
        for (s = 0; s < w.length; s++) g[(sy + ndy * s) * N + (sx + ndx * s)] = w.charAt(s);
        plek.push({ w: w, x: sx, y: sy, dx: ndx, dy: ndy });
        gelegd = true;
      }
    }
    return { oplossing: g, plekken: plek };
  }

  function nieuw() {
    var r = maakRooster();
    oplossing = r.oplossing; plekken = r.plekken;
    ingevuld = new Array(N * N).fill("");
    richting = new Array(N * N).fill(null);
    plekken.forEach(function (p) { for (var s = 0; s < p.w.length; s++) { var idx = (p.y + p.dy * s) * N + (p.x + p.dx * s); if (!richting[idx]) richting[idx] = { dx: p.dx, dy: p.dy }; } });
    actief = 0; while (actief < N * N && !oplossing[actief]) actief++;
    klaar = false; beginTijd = Date.now();
    klad.textContent = "Klik een vakje en typ de letters bij het plaatje.";
    Speelhal.bezig(0); teken();
  }
  function zet(letter) {
    if (klaar || !oplossing[actief]) return;
    ingevuld[actief] = letter;
    var r = richting[actief];
    if (r) { var nx = (actief % N) + r.dx, ny = Math.floor(actief / N) + r.dy; if (nx >= 0 && ny >= 0 && nx < N && ny < N && oplossing[ny * N + nx]) actief = ny * N + nx; }
    teken(); controleer();
  }
  function controleer() {
    var g = 0, t = 0;
    for (var i = 0; i < N * N; i++) if (oplossing[i]) { t++; if (ingevuld[i] === oplossing[i]) g++; }
    Speelhal.bezig(g);
    if (t && g === t) { klaar = true; var ms = Date.now() - beginTijd; klad.textContent = "Klaar!"; Speelhal.klaar({ score: Math.max(10, 1200 - Math.round(ms / 1000)), tijdMs: ms, gewonnen: true, detail: g + " letters" }); }
  }
  function teken() {
    bord.innerHTML = ""; bord.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)"; bord.style.gap = "2px";
    for (var i = 0; i < N * N; i++) {
      if (!oplossing[i]) { var leeg = document.createElement("div"); leeg.style.cssText = "width:" + CEL + "px;height:" + CEL + "px"; bord.appendChild(leeg); continue; }
      var vak = document.createElement("button"); vak.type = "button"; vak.className = "knopje";
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-weight:700;" + (actief === i ? "background:#c7d7ff;" : "");
      vak.textContent = ingevuld[i] || "";
      (function (index) { vak.addEventListener("click", function () { actief = index; teken(); }); })(i);
      bord.appendChild(vak);
    }
    zij.innerHTML = "";
    plekken.forEach(function (p) {
      var regel = document.createElement("div");
      regel.style.cssText = "display:flex;align-items:center;gap:8px";
      regel.appendChild(tekenPlaatje(p.w));
      var lab = document.createElement("span"); lab.style.fontSize = ".8rem";
      var kw = true;
      for (var s = 0; s < p.w.length; s++) { var idx = (p.y + p.dy * s) * N + (p.x + p.dx * s); if (ingevuld[idx] !== oplossing[idx]) { kw = false; break; } }
      lab.textContent = p.w.length + " letters" + (kw ? " \u2713" : "");
      lab.style.color = kw ? "#0f9d58" : "#6b7280";
      regel.appendChild(lab);
      zij.appendChild(regel);
    });
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (/^[a-z]$/.test(k)) zet(k.toUpperCase());
    else if (e.key === "Backspace" && oplossing[actief]) { ingevuld[actief] = ""; teken(); }
  });
  window.spelOpnieuw = nieuw; nieuw();
})();