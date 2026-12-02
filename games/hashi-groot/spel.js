// // Hashi groot: Bruggen bouwen op een groot bord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"kol": 10, "rij": 8, "cel": 56};
  var KOL = CFG.kol || 8, RIJ = CFG.rij || 6, cel = CFG.cel || 64;
  var eilanden, edges, keren, afgelopen, startTijd, zetten;

  var doek = document.createElement("canvas");
  doek.style.cssText = "touch-action:none;cursor:pointer;";
  vlak.appendChild(doek);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik tussen twee eilanden om 0, 1 of 2 bruggen te leggen. Elk cijfer is het aantal bruggen.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function genereer() {
    eilanden = [];
    var bezet = {};
    var poging = 0;
    var doel = Math.max(6, Math.floor(KOL * RIJ / 6));
    while (eilanden.length < doel && poging++ < 400) {
      var r = Math.floor(Math.random() * RIJ), c = Math.floor(Math.random() * KOL);
      if (bezet[r + "," + c]) continue;
      // niet orthogonaal naast een eiland
      if ([[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].some(function (q) { return bezet[q[0] + "," + q[1]]; })) continue;
      bezet[r + "," + c] = true; eilanden.push({ r: r, c: c });
    }
    // kandidaat-bruggen
    edges = [];
    for (var i = 0; i < eilanden.length; i++) for (var j = i + 1; j < eilanden.length; j++) {
      var a = eilanden[i], b = eilanden[j];
      if (a.r === b.r) {
        var c1 = Math.min(a.c, b.c), c2 = Math.max(a.c, b.c);
        if (c2 - c1 < 2) continue;
        var vrij = true;
        for (var c = c1 + 1; c < c2; c++) if (bezet[a.r + "," + c]) { vrij = false; break; }
        if (vrij) edges.push({ a: i, b: j, horiz: true, r: a.r, c1: c1, c2: c2, count: 0 });
      } else if (a.c === b.c) {
        var r1 = Math.min(a.r, b.r), r2 = Math.max(a.r, b.r);
        if (r2 - r1 < 2) continue;
        var vrij2 = true;
        for (var rr = r1 + 1; rr < r2; rr++) if (bezet[rr + "," + a.c]) { vrij2 = false; break; }
        if (vrij2) edges.push({ a: i, b: j, horiz: false, c: a.c, r1: r1, r2: r2, count: 0 });
      }
    }
    // verbind componenten
    function vindp(parent, x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
    var parent = []; for (i = 0; i < eilanden.length; i++) parent.push(i);
    var geschud = edges.slice();
    for (i = geschud.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)); var t = geschud[i]; geschud[i] = geschud[k]; geschud[k] = t; }
    geschud.forEach(function (e) {
      var pa = vindp(parent, e.a), pb = vindp(parent, e.b);
      if (pa !== pb) { e.count = 1; parent[pa] = pb; }
    });
    // wat extra bruggen
    for (i = 0; i < edges.length; i++) if (Math.random() < 0.25 && edges[i].count === 1) edges[i].count = 2;
    // eilanden zonder brug weghalen
    var graad = graden();
    var hou = {};
    eilanden.forEach(function (e, ii) { if (graad[ii] > 0) hou[ii] = eilanden.length; });
  }

  function graden() {
    var g = new Array(eilanden.length).fill(0);
    edges.forEach(function (e) { g[e.a] += e.count; g[e.b] += e.count; });
    return g;
  }

  function midden(e) {
    if (e.horiz) return { x: (e.c1 + (e.c2 - e.c1) / 2 + 0.5) * cel, y: (e.r + 0.5) * cel };
    return { x: (e.c + 0.5) * cel, y: (e.r1 + (e.r2 - e.r1) / 2 + 0.5) * cel };
  }

  function teken() {
    var dpr = window.devicePixelRatio || 1;
    doek.width = KOL * cel * dpr; doek.height = RIJ * cel * dpr;
    doek.style.width = KOL * cel + "px"; doek.style.height = RIJ * cel + "px";
    var ctx = doek.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, KOL * cel, RIJ * cel);
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, KOL * cel, RIJ * cel);
    edges.forEach(function (e) {
      if (!e.count) return;
      var a = eilanden[e.a], b = eilanden[e.b];
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3;
      var n = e.count;
      for (var t = 0; t < n; t++) {
        var off = (t - (n - 1) / 2) * 7;
        ctx.beginPath();
        if (e.horiz) { ctx.moveTo((Math.min(a.c, b.c) + 0.5) * cel, (a.r + 0.5) * cel + off); ctx.lineTo((Math.max(a.c, b.c) + 0.5) * cel, (a.r + 0.5) * cel + off); }
        else { ctx.moveTo((a.c + 0.5) * cel + off, (Math.min(a.r, b.r) + 0.5) * cel); ctx.lineTo((a.c + 0.5) * cel + off, (Math.max(a.r, b.r) + 0.5) * cel); }
        ctx.stroke();
      }
    });
    eilanden.forEach(function (e, i) {
      var x = (e.c + 0.5) * cel, y = (e.r + 0.5) * cel;
      ctx.beginPath(); ctx.arc(x, y, cel * 0.34, 0, Math.PI * 2);
      ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#111827"; ctx.font = "bold " + Math.round(cel * 0.4) + "px system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("" + e.opgave, x, y + 1);
    });
  }

  function afstandTotSegment(px, py, e) {
    var m = midden(e);
    // eenvoudige afstand tot het lijnstuk
    var a = eilanden[e.a], b = eilanden[e.b];
    var x1, y1, x2, y2;
    if (e.horiz) { x1 = (Math.min(a.c, b.c) + 0.5) * cel; y1 = (a.r + 0.5) * cel; x2 = (Math.max(a.c, b.c) + 0.5) * cel; y2 = y1; }
    else { x1 = (a.c + 0.5) * cel; y1 = (Math.min(a.r, b.r) + 0.5) * cel; x2 = x1; y2 = (Math.max(a.r, b.r) + 0.5) * cel; }
    var dx = x2 - x1, dy = y2 - y1;
    var t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
    var cx = x1 + t * dx, cy = y1 + t * dy;
    return Math.hypot(px - cx, py - cy);
  }

  function klik(e) {
    if (afgelopen) return;
    var box = doek.getBoundingClientRect();
    var px = (e.clientX - box.left) * (doek.width / box.width) / (window.devicePixelRatio || 1);
    var py = (e.clientY - box.top) * (doek.height / box.height) / (window.devicePixelRatio || 1);
    var beste = -1, bd = 1e9;
    for (var i = 0; i < edges.length; i++) { var d = afstandTotSegment(px, py, edges[i]); if (d < bd) { bd = d; beste = i; } }
    if (beste < 0 || bd > cel * 0.4) return;
    edges[beste].count = (edges[beste].count + 1) % 3;
    zetten++;
    Speelhal.bezig(edges.reduce(function (s, x) { return s + x.count; }, 0));
    teken(); controleer();
  }
  doek.addEventListener("click", klik);

  function verbonden() {
    var parent = []; for (var i = 0; i < eilanden.length; i++) parent.push(i);
    function vind(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
    edges.forEach(function (e) { if (e.count) { var pa = vind(e.a), pb = vind(e.b); if (pa !== pb) parent[pa] = pb; } });
    var wortel = vind(0);
    for (i = 1; i < eilanden.length; i++) if (vind(i) !== wortel) return false;
    return true;
  }
  function kruist() {
    for (var i = 0; i < edges.length; i++) for (var j = i + 1; j < edges.length; j++) {
      var e = edges[i], f = edges[j];
      if (!e.count || !f.count || e.horiz === f.horiz) continue;
      var h = e.horiz ? e : f, v = e.horiz ? f : e;
      if (v.c > Math.min(h.c1, h.c2) && v.c < Math.max(h.c1, h.c2) && h.r > Math.min(v.r1, v.r2) && h.r < Math.max(v.r1, v.r2)) return true;
    }
    return false;
  }
  function controleer() {
    var g = graden();
    for (var i = 0; i < eilanden.length; i++) if (g[i] !== eilanden[i].opgave) return;
    if (kruist()) { meld.textContent = "Bruggen mogen elkaar niet kruisen."; return; }
    if (!verbonden()) return;
    afgelopen = true;
    meld.textContent = "Alle bruggen kloppen!";
    Speelhal.klaar({ score: Math.max(0, edges.length * 20 - Math.round((Date.now() - startTijd) / 1000)), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "hashi opgelost" });
    meld.style.color = "#0f9d58";
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; meld.textContent = ""; meld.style.color = "";
    for (var poging = 0; poging < 40; poging++) {
      genereer();
      if (eilanden.length >= 6 && edges.length >= eilanden.length) break;
    }
    var g = graden();
    eilanden.forEach(function (e, i) { e.opgave = g[i]; });
    // beginstand: geen bruggen
    edges.forEach(function (e) { e.count = 0; });
    Speelhal.bezig(0);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
