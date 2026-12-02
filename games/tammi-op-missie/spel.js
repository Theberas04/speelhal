// Tammi op missie -- een zoekspel in het bos.
// Alles wordt met paden getekend (geen plaatjes, geen emoji in het doek) en het
// spel werkt zonder internet. Eigen tekenwerk, in het Nederlands.
(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  var DB = 960, DH = 600;

  var doek = document.createElement("canvas");
  doek.width = DB;
  doek.height = DH;
  doek.style.touchAction = "none";
  doek.style.display = "block";
  vlak.innerHTML = "";
  vlak.appendChild(doek);
  var s = doek.getContext("2d");

  // ---------------------------------------------------------------- hulpjes
  function rnd(zaad) {
    var a = zaad >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tussen(r, a, b) { return a + r() * (b - a); }
  function kies(r, lijst) { return lijst[Math.floor(r() * lijst.length) % lijst.length]; }
  function rond(x, y, bw, bh, straal) {
    s.beginPath();
    s.moveTo(x - bw + straal, y - bh);
    s.arcTo(x + bw, y - bh, x + bw, y + bh, straal);
    s.arcTo(x + bw, y + bh, x - bw, y + bh, straal);
    s.arcTo(x - bw, y + bh, x - bw, y - bh, straal);
    s.arcTo(x - bw, y - bh, x + bw, y - bh, straal);
    s.closePath();
  }
  function stip(x, y, straal, kleur) { s.fillStyle = kleur; s.beginPath(); s.arc(x, y, straal, 0, 7); s.fill(); }
  function eivorm(x, y, bw, bh, hoek, kleur) {
    s.save(); s.translate(x, y); s.rotate(hoek || 0);
    s.fillStyle = kleur; s.beginPath(); s.ellipse(0, 0, bw, bh, 0, 0, 7); s.fill(); s.restore();
  }
  function tekst(t, x, y, maat, kleur, dik, uitlijn) {
    s.font = (dik || 600) + " " + maat + "px system-ui, Segoe UI, Roboto, sans-serif";
    s.textAlign = uitlijn || "left"; s.textBaseline = "alphabetic";
    s.fillStyle = kleur; s.fillText(t, x, y);
  }
  function afstand(ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return Math.sqrt(dx * dx + dy * dy); }

  // ---------------------------------------------------------------- missies
  var MISSIES = [
    { naam: "Het mosbos", b: 1360, h: 980, schatten: 5, tijd: 75, bomen: 44, stronken: 8 },
    { naam: "De rotsenvallei", b: 1560, h: 1120, schatten: 6, tijd: 90, bomen: 52, stronken: 7 },
    { naam: "Het oude woud", b: 1760, h: 1240, schatten: 8, tijd: 110, bomen: 62, stronken: 11 }
  ];

  // ---------------------------------------------------------------- toestand
  var T = {
    stand: "start",        // start | spelen | gehaald | afgelopen
    mi: 0,                 // welke missie
    wereld: { b: 0, h: 0 },
    bodem: null,
    decor: [],
    schatten: [],
    tammi: { x: 0, y: 0, hoek: 0, loop: 0, vaart: 0, snuffel: false, graaf: 0 },
    gedaan: 0,
    tijd: 0,
    score: 0,
    totaal: 0,
    vonken: [],
    kluiten: [],
    sporen: [],
    cam: { x: 0, y: 0 },
    schud: 0,
    tint: 0                // knippertijd na een vondst
  };

  var toetsen = {};
  document.addEventListener("keydown", function (e) {
    toetsen[e.key.toLowerCase()] = true;
    if (e.key === " " || e.key === "Enter") {
      if (T.stand === "start") begin();
      else if (T.stand === "gehaald") volgende();
    }
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  // ---------------------------------------------------------------- de wereld
  function maakMissie(i) {
    var m = MISSIES[i];
    T.mi = i;
    T.wereld = { b: m.b, h: m.h };
    T.schatten = [];
    T.gedaan = 0;
    T.tijd = m.tijd;
    T.vonken = []; T.kluiten = []; T.sporen = [];
    T.tammi.x = m.b / 2; T.tammi.y = m.h / 2;
    T.tammi.hoek = 0; T.tammi.loop = 0; T.tammi.vaart = 0; T.tammi.graaf = 0;
    T.cam.x = T.tammi.x - DB / 2; T.cam.y = T.tammi.y - DH / 2;
    T.schud = 0; T.tint = 0;

    var r = rnd(1000 + i * 977);

    // schatten uit elkaar leggen, niet te dicht bij het startpunt
    var pogingen = 0;
    while (T.schatten.length < m.schatten && pogingen < 4000) {
      pogingen++;
      var x = tussen(r, 120, m.b - 120), y = tussen(r, 120, m.h - 120);
      if (afstand(x, y, m.b / 2, m.h / 2) < 220) continue;
      var bots = false;
      for (var k = 0; k < T.schatten.length; k++) {
        if (afstand(x, y, T.schatten[k].x, T.schatten[k].y) < 300) { bots = true; break; }
      }
      if (bots) continue;
      T.schatten.push({ x: x, y: y, soort: (T.schatten.length % 3), op: false, gat: 0, wiebel: tussen(r, 0, 6) });
    }

    // decor: bomen, stronken, rotsen, varens, paddenstoelen, bloemen, bosjes
    T.decor = [];
    for (var b = 0; b < m.bomen; b++) {
      T.decor.push({ t: "boom", x: tussen(r, 60, m.b - 60), y: tussen(r, 60, m.h - 60), g: tussen(r, 0.8, 1.35), soort: r() > 0.45 ? "den" : "loof" });
    }
    for (var st = 0; st < m.stronken; st++) {
      T.decor.push({ t: "strunk", x: tussen(r, 80, m.b - 80), y: tussen(r, 80, m.h - 80), a: tussen(r, -1, 1), l: tussen(r, 150, 260) });
    }
    for (var ro = 0; ro < 10 + i * 3; ro++) {
      T.decor.push({ t: "rots", x: tussen(r, 60, m.b - 60), y: tussen(r, 60, m.h - 60), g: tussen(r, 0.6, 1.3) });
    }
    for (var va = 0; va < 90 + i * 25; va++) {
      T.decor.push({ t: "varen", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20), g: tussen(r, 0.7, 1.2) });
    }
    for (var pa = 0; pa < 34; pa++) {
      T.decor.push({ t: "paddestoel", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20), g: tussen(r, 0.7, 1.2), rood: r() > 0.5 });
    }
    for (var bl = 0; bl < 70; bl++) {
      T.decor.push({ t: "bloem", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20), g: tussen(r, 0.7, 1.1), kleur: kies(r, ["#f7d54e", "#f28bb6", "#c58cf0", "#fff"]) });
    }
    for (var bo = 0; bo < 40; bo++) {
      T.decor.push({ t: "bosje", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20), g: tussen(r, 0.7, 1.25) });
    }
    T.decor.sort(function (a, b2) { return a.y - b2.y; });

    T.bodem = maakBodem(i, r);
    T.stand = "spelen";
    Speelhal.bezig(0);
  }

  // voorgerekende bosbodem: gras, mos, bladeren, zandpaadjes en zonnevlekken
  function maakBodem(i, r) {
    var c = document.createElement("canvas");
    c.width = T.wereld.b; c.height = T.wereld.h;
    var g = c.getContext("2d");
    g.fillStyle = ["#5d8a3c", "#567f38", "#638f41"][i % 3];
    g.fillRect(0, 0, c.width, c.height);

    // grote zachte vlekken mos en aarde
    for (var p = 0; p < 260; p++) {
      var x = tussen(r, 0, c.width), y = tussen(r, 0, c.height), rr = tussen(r, 40, 150);
      var grd = g.createRadialGradient(x, y, 0, x, y, rr);
      var kleuren = ["rgba(120,150,70,0.32)", "rgba(72,105,45,0.34)", "rgba(104,78,46,0.22)", "rgba(140,170,86,0.26)"];
      grd.addColorStop(0, kies(r, kleuren)); grd.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grd; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill();
    }
    // zand-/aarde door de bodem
    for (var pad = 0; pad < 5; pad++) {
      g.strokeStyle = "rgba(122,95,60,0.28)"; g.lineWidth = tussen(r, 26, 52); g.lineCap = "round";
      g.beginPath();
      var px = tussen(r, 0, c.width), py = tussen(r, 0, c.height);
      g.moveTo(px, py);
      for (var s2 = 0; s2 < 9; s2++) {
        px += tussen(r, -220, 220); py += tussen(r, -220, 220);
        g.quadraticCurveTo(px + tussen(r, -60, 60), py + tussen(r, -60, 60), px, py);
      }
      g.stroke();
    }
    // graspollen en kleine steentjes
    for (var q = 0; q < Math.round(c.width * c.height / 5200); q++) {
      var gx = tussen(r, 0, c.width), gy = tussen(r, 0, c.height);
      if (r() > 0.55) {
        g.strokeStyle = r() > 0.5 ? "rgba(96,140,58,0.75)" : "rgba(140,178,86,0.7)";
        g.lineWidth = 1.4;
        for (var h2 = -1; h2 <= 1; h2++) {
          g.beginPath(); g.moveTo(gx, gy); g.quadraticCurveTo(gx + h2 * 3, gy - 5, gx + h2 * 5, gy - 9); g.stroke();
        }
      } else {
        g.fillStyle = "rgba(120,110,96,0.5)";
        g.beginPath(); g.arc(gx, gy, tussen(r, 1, 2.6), 0, 7); g.fill();
      }
    }
    // bladerdek aan de randen
    for (var l = 0; l < Math.round((c.width + c.height) / 6); l++) {
      var lx = tussen(r, 0, c.width), ly = tussen(r, 0, c.height);
      if (Math.min(lx, ly, c.width - lx, c.height - ly) > 150) continue;
      g.save(); g.translate(lx, ly); g.rotate(tussen(r, 0, 3.14));
      g.fillStyle = "rgba(" + Math.round(tussen(r, 90, 150)) + "," + Math.round(tussen(r, 60, 100)) + ",40,0.5)";
      g.beginPath(); g.ellipse(0, 0, tussen(r, 4, 9), tussen(r, 2.5, 4.5), 0, 0, 7); g.fill();
      g.restore();
    }
    // zonnevlekken
    for (var z = 0; z < 26; z++) {
      var zx = tussen(r, 0, c.width), zy = tussen(r, 0, c.height), zr = tussen(r, 90, 240);
      var zg = g.createRadialGradient(zx, zy, 0, zx, zy, zr);
      zg.addColorStop(0, "rgba(255,246,190,0.16)"); zg.addColorStop(1, "rgba(255,246,190,0)");
      g.fillStyle = zg; g.beginPath(); g.arc(zx, zy, zr, 0, 7); g.fill();
    }
    return c;
  }

  // ---------------------------------------------------------------- decor
  function tekenBoom(d) {
    var g = d.g, loof = d.soort === "loof";
    s.save(); s.translate(d.x, d.y); s.scale(g, g);
    // schaduw naar beneden-rechts
    s.fillStyle = "rgba(30,50,20,0.22)";
    s.beginPath(); s.ellipse(12, 6, 46, 20, 0.2, 0, 7); s.fill();
    // stam met wortelvoet
    s.fillStyle = "#6b4a2c";
    s.beginPath();
    s.moveTo(-9, 2); s.quadraticCurveTo(-6, -48, -5, -96); s.lineTo(5, -96);
    s.quadraticCurveTo(6, -48, 9, 2); s.closePath(); s.fill();
    s.fillStyle = "rgba(255,255,255,0.12)";
    s.beginPath(); s.moveTo(-4, 2); s.quadraticCurveTo(-3, -48, -3, -96); s.lineTo(0, -96); s.lineTo(1, 2); s.closePath(); s.fill();

    if (loof) {
      // loofboom: drie overlappende bollen
      var groenL = ["#356b2c", "#417c33", "#4f923d"];
      for (var l2 = 0; l2 < 3; l2++) {
        s.fillStyle = groenL[l2];
        var lx = [-22, 0, 22][l2], ly = [-108, -126, -106][l2], lr = [30, 34, 29][l2];
        s.beginPath();
        for (var k2 = 0; k2 < 11; k2++) {
          var a2 = k2 / 11 * Math.PI * 2;
          var rr2 = lr * (0.82 + 0.24 * Math.sin(k2 * 1.9 + l2));
          var xx2 = lx + Math.cos(a2) * rr2, yy2 = ly + Math.sin(a2) * rr2 * 0.78;
          if (k2 === 0) s.moveTo(xx2, yy2); else s.lineTo(xx2, yy2);
        }
        s.closePath(); s.fill();
      }
      s.fillStyle = "rgba(255,255,210,0.14)";
      s.beginPath(); s.ellipse(-10, -134, 22, 12, -0.5, 0, 7); s.fill();
    } else {
      // den: drie lagen
      var groen = ["#2f5d2a", "#3c7433", "#4b8c3e"];
      for (var laag = 0; laag < 3; laag++) {
        s.fillStyle = groen[laag];
        var yc = -104 - laag * 16, straal = 44 - laag * 8;
        s.beginPath();
        for (var k = 0; k < 9; k++) {
          var a = k / 9 * Math.PI * 2;
          var rr = straal * (0.8 + 0.28 * Math.sin(k * 2.1 + laag));
          var xx = Math.cos(a) * rr, yy = yc + Math.sin(a) * rr * 0.72;
          if (k === 0) s.moveTo(xx, yy); else s.lineTo(xx, yy);
        }
        s.closePath(); s.fill();
      }
      s.fillStyle = "rgba(255,255,220,0.10)";
      s.beginPath(); s.ellipse(-14, -128, 20, 12, -0.5, 0, 7); s.fill();
    }
    s.restore();
  }

  function tekenStrunk(d) {
    s.save(); s.translate(d.x, d.y); s.rotate(d.a);
    var hl = d.l / 2;
    s.fillStyle = "rgba(30,50,20,0.2)";
    s.beginPath(); s.ellipse(4, 8, hl, 16, 0, 0, 7); s.fill();
    s.fillStyle = "#6d4a2b";
    rond(0, 0, hl, 13, 12); s.fill();
    s.fillStyle = "#7d5632";
    rond(0, -3, hl, 8, 8); s.fill();
    s.fillStyle = "rgba(46,86,36,0.8)"; // mos
    s.beginPath(); s.ellipse(-hl * 0.4, -6, hl * 0.22, 6, 0.1, 0, 7); s.fill();
    s.beginPath(); s.ellipse(hl * 0.25, -7, hl * 0.18, 5, -0.1, 0, 7); s.fill();
    s.fillStyle = "#54371f"; // kopse kant
    s.beginPath(); s.ellipse(-hl, 0, 7, 13, 0, 0, 7); s.fill();
    s.strokeStyle = "#3f2a16"; s.lineWidth = 2;
    s.beginPath(); s.ellipse(-hl, 0, 4, 8, 0, 0, 7); s.stroke();
    s.restore();
  }

  function tekenRots(d) {
    var g = d.g;
    s.save(); s.translate(d.x, d.y); s.scale(g, g);
    s.fillStyle = "rgba(30,50,20,0.22)";
    s.beginPath(); s.ellipse(5, 6, 30, 12, 0, 0, 7); s.fill();
    s.fillStyle = "#8d8f96";
    s.beginPath();
    s.moveTo(-26, 6); s.quadraticCurveTo(-30, -12, -12, -20);
    s.quadraticCurveTo(6, -30, 22, -14); s.quadraticCurveTo(30, -4, 24, 7);
    s.closePath(); s.fill();
    s.fillStyle = "#a7aab1";
    s.beginPath();
    s.moveTo(-18, 2); s.quadraticCurveTo(-18, -14, -4, -18);
    s.quadraticCurveTo(8, -22, 14, -10); s.closePath(); s.fill();
    s.fillStyle = "rgba(70,90,50,0.65)";
    s.beginPath(); s.ellipse(-8, -16, 11, 5, 0.3, 0, 7); s.fill();
    s.fillStyle = "rgba(255,255,255,0.22)";
    s.beginPath(); s.ellipse(-6, -18, 6, 3, 0.3, 0, 7); s.fill();
    s.restore();
  }

  function tekenVaren(d) {
    var g = d.g;
    s.save(); s.translate(d.x, d.y); s.scale(g, g);
    s.strokeStyle = "#3d7a34"; s.lineWidth = 2; s.lineCap = "round";
    for (var k = 0; k < 7; k++) {
      var a = -Math.PI / 2 + (k - 3) * 0.34;
      var lx = Math.cos(a) * 17, ly = Math.sin(a) * 17;
      s.beginPath(); s.moveTo(0, 2); s.quadraticCurveTo(lx * 0.6, ly * 0.6 - 4, lx, ly); s.stroke();
      s.fillStyle = "rgba(90,150,60,0.55)";
      s.beginPath(); s.ellipse(lx * 0.7, ly * 0.7, 3, 1.6, a, 0, 7); s.fill();
    }
    s.restore();
  }

  function tekenPaddestoel(d) {
    var g = d.g;
    s.save(); s.translate(d.x, d.y); s.scale(g, g);
    s.fillStyle = "rgba(30,50,20,0.18)";
    s.beginPath(); s.ellipse(1, 2, 7, 3, 0, 0, 7); s.fill();
    s.fillStyle = "#f4efe2";
    s.beginPath(); s.moveTo(-2.5, 1); s.lineTo(-2, -6); s.lineTo(2, -6); s.lineTo(2.5, 1); s.closePath(); s.fill();
    s.fillStyle = d.rood ? "#c8402f" : "#d9a25a";
    s.beginPath(); s.ellipse(0, -6, 8, 5, 0, Math.PI, 0); s.fill();
    s.fillStyle = "rgba(255,255,255,0.75)";
    stip(-3, -8, 1.4, "rgba(255,255,255,0.8)"); stip(3, -7.5, 1.1, "rgba(255,255,255,0.7)");
    s.restore();
  }

  function tekenBloem(d) {
    var g = d.g;
    s.save(); s.translate(d.x, d.y); s.scale(g, g);
    s.strokeStyle = "rgba(70,120,50,0.85)"; s.lineWidth = 1.4;
    s.beginPath(); s.moveTo(0, 0); s.lineTo(0, -5); s.stroke();
    s.fillStyle = d.kleur;
    for (var k = 0; k < 5; k++) {
      var a = k / 5 * Math.PI * 2;
      stip(Math.cos(a) * 2.6, -5 + Math.sin(a) * 2.6, 1.9, d.kleur);
    }
    stip(0, -5, 1.4, "#f2c14e");
    s.restore();
  }

  function tekenBosje(d) {
    var g = d.g;
    s.save(); s.translate(d.x, d.y); s.scale(g, g);
    s.fillStyle = "rgba(30,50,20,0.18)";
    s.beginPath(); s.ellipse(2, 3, 18, 6, 0, 0, 7); s.fill();
    s.fillStyle = "#3b7031";
    s.beginPath(); s.ellipse(-8, -4, 12, 9, 0, 0, 7); s.fill();
    s.beginPath(); s.ellipse(8, -5, 13, 10, 0, 0, 7); s.fill();
    s.fillStyle = "#4c8a3d";
    s.beginPath(); s.ellipse(0, -9, 14, 10, 0, 0, 7); s.fill();
    if (d.bes) { stip(-4, -8, 1.6, "#c8402f"); stip(5, -10, 1.6, "#c8402f"); }
    s.restore();
  }

  // ---------------------------------------------------------------- Tammi
  function tekenTammi() {
    var t = T.tammi;
    var loop = t.loop;
    s.save();
    s.translate(t.x, t.y);
    if (t.snuffel) s.scale(1, 1 + 0.02 * Math.sin(loop * 2));
    s.rotate(t.hoek);

    // schaduw
    s.fillStyle = "rgba(25,45,15,0.28)";
    s.beginPath(); s.ellipse(3, 8, 30, 22, 0, 0, 7); s.fill();

    // staart
    var kwispel = Math.sin(loop * 1.6) * (t.vaart > 6 ? 0.5 : 0.22);
    s.save();
    s.translate(0, 30); s.rotate(kwispel);
    var tg = s.createLinearGradient(0, 0, 0, 26);
    tg.addColorStop(0, "#e2b071"); tg.addColorStop(1, "#fff4e2");
    s.fillStyle = tg;
    s.beginPath();
    s.moveTo(-6, 2); s.quadraticCurveTo(-10, 16, -3, 26);
    s.quadraticCurveTo(0, 30, 3, 26); s.quadraticCurveTo(10, 16, 6, 2);
    s.closePath(); s.fill();
    s.restore();

    // poten (lopen)
    var zw = t.vaart > 6 ? 1 : 0;
    var poten = [[-14, -14, 0], [14, -14, Math.PI], [-14, 16, Math.PI], [14, 16, 0]];
    for (var p = 0; p < 4; p++) {
      var px = poten[p][0], py = poten[p][1] + Math.sin(loop * 1.5 + poten[p][2]) * 5 * zw;
      s.fillStyle = "#fff6e8";
      rond(px, py, 7.5, 10, 6); s.fill();
      s.fillStyle = "#e8cfa8";
      rond(px, py + 4, 6, 5, 5); s.fill();
    }

    // lijf
    var lg = s.createRadialGradient(-6, -8, 4, 0, 4, 38);
    lg.addColorStop(0, "#f6ddb4"); lg.addColorStop(0.55, "#dfa967"); lg.addColorStop(1, "#c58c4c");
    s.fillStyle = lg;
    s.beginPath(); s.ellipse(0, 2, 26, 34, 0, 0, 7); s.fill();

    // witte bef/hals
    s.fillStyle = "#fff8ec";
    s.beginPath(); s.ellipse(0, -16, 15, 12, 0, 0, 7); s.fill();

    // plukjes haar langs de flanken
    s.strokeStyle = "rgba(255,240,215,0.85)"; s.lineWidth = 2;
    for (var v = 0; v < 5; v++) {
      var vy = -14 + v * 9;
      s.beginPath(); s.moveTo(-25, vy); s.quadraticCurveTo(-33, vy + 3, -36, vy - 2); s.stroke();
      s.beginPath(); s.moveTo(25, vy); s.quadraticCurveTo(33, vy + 3, 36, vy - 2); s.stroke();
    }

    // hoofd
    var kg = s.createRadialGradient(-5, -29, 3, 0, -25, 24);
    kg.addColorStop(0, "#f6ddb4"); kg.addColorStop(1, "#cb9050");
    s.fillStyle = kg;
    s.beginPath(); s.arc(0, -25, 18, 0, 7); s.fill();

    // oren: soepel langs de kop gevouwen (echt hondenoren)
    for (var o = -1; o <= 1; o += 2) {
      var zwiep = Math.sin(loop * 1.5 + (o > 0 ? 0 : 1.2)) * 2.4 * zw;
      s.fillStyle = "#c98d4b";
      s.beginPath();
      s.moveTo(o * 12, -35);
      s.quadraticCurveTo(o * 27, -35 + zwiep, o * 25, -13 + zwiep);
      s.quadraticCurveTo(o * 14, -16 + zwiep, o * 12, -27);
      s.closePath(); s.fill();
      s.fillStyle = "#e9b98a";
      s.beginPath();
      s.moveTo(o * 14.5, -33);
      s.quadraticCurveTo(o * 23, -33 + zwiep, o * 21.5, -17 + zwiep);
      s.quadraticCurveTo(o * 15.5, -19 + zwiep, o * 14.5, -28);
      s.closePath(); s.fill();
    }

    // snuit: langer, zoals bij een hond
    s.fillStyle = "#f9ebd2";
    s.beginPath(); s.ellipse(0, -39, 9, 11.5, 0, 0, 7); s.fill();
    stip(0, -46, 3.6, "#3a2a20");
    stip(-1.2, -47, 1.2, "rgba(255,255,255,0.6)");
    s.strokeStyle = "rgba(120,80,50,0.55)"; s.lineWidth = 1.1;
    s.beginPath(); s.moveTo(0, -43); s.lineTo(0, -40); s.stroke();

    // ogen
    stip(-6.5, -28, 3.2, "#31241b"); stip(6.5, -28, 3.2, "#31241b");
    stip(-7.4, -29, 1.2, "#fff"); stip(5.6, -29, 1.2, "#fff");

    // tong bij het rennen of snuffelen
    if (t.vaart > 6 || t.snuffel) {
      s.fillStyle = "#e46a7e";
      s.beginPath(); s.ellipse(0, -48, 2.8, 4.6, 0, 0, 7); s.fill();
    }
    s.restore();

    // snuffelwolkjes voor de snuit
    if (t.snuffel) {
      var nx = t.x + Math.sin(t.hoek) * 34, ny = t.y - Math.cos(t.hoek) * 34;
      for (var w = 0; w < 3; w++) {
        var f = (loop * 0.6 + w * 0.33) % 1;
        s.globalAlpha = (1 - f) * 0.6;
        stip(nx + Math.sin(t.hoek) * f * 22 + (w - 1) * 5, ny - Math.cos(t.hoek) * f * 22, 2.4 + f * 3.4, "#eaf4ff");
        s.globalAlpha = 1;
      }
    }
  }

  // ---------------------------------------------------------------- schatten
  function tekenSchatVorm(x, y, soort, maat, inDoos) {
    s.save(); s.translate(x, y); s.scale(maat, maat);
    if (soort === 0) {                       // bot
      s.fillStyle = inDoos ? "#f4efe4" : "#fbf6ec";
      s.strokeStyle = "#d8cdb8"; s.lineWidth = 1.2;
      s.beginPath();
      s.moveTo(-11, 0); s.lineTo(9, 0); s.arc(9, -3, 3, 0, 7); s.arc(9, 3, 3, 0, 7);
      s.arc(-11, 3, 3, 0, 7); s.arc(-11, -3, 3, 0, 7);
      s.closePath(); s.fill(); s.stroke();
    } else if (soort === 1) {                // bal
      var bg = s.createRadialGradient(-4, -4, 1, 0, 0, 13);
      bg.addColorStop(0, "#fff2b0"); bg.addColorStop(1, "#e0a12a");
      s.fillStyle = bg; s.beginPath(); s.arc(0, 0, 13, 0, 7); s.fill();
      s.strokeStyle = "rgba(150,90,10,0.5)"; s.lineWidth = 1.4;
      s.beginPath(); s.arc(0, 0, 13, 0.6, 2.4); s.stroke();
      s.beginPath(); s.arc(0, 0, 13, 3.8, 5.6); s.stroke();
    } else {                                  // takje / bot met strik
      s.strokeStyle = "#a8763c"; s.lineWidth = 4; s.lineCap = "round";
      s.beginPath(); s.moveTo(-12, 4); s.quadraticCurveTo(0, -2, 12, 3); s.stroke();
      s.fillStyle = "#8a5f2e";
      s.beginPath(); s.arc(-13, 5, 3.4, 0, 7); s.fill();
      s.beginPath(); s.arc(13, 4, 3.4, 0, 7); s.fill();
    }
    s.restore();
  }

  function tekenGat(d) {
    var g = 1 + d.gat * 1.6;
    s.save(); s.translate(d.x, d.y);
    s.fillStyle = "rgba(45,32,18,0.55)";
    s.beginPath(); s.ellipse(0, 0, 16 * g, 10 * g, 0, 0, 7); s.fill();
    s.fillStyle = "rgba(28,20,10,0.85)";
    s.beginPath(); s.ellipse(0, 1, 11 * g, 6.5 * g, 0, 0, 7); s.fill();
    // aarden hoop
    s.fillStyle = "#7f5c36";
    s.beginPath(); s.ellipse(18 * g, -6 * g, 11 * g, 6 * g, 0.2, 0, 7); s.fill();
    s.fillStyle = "#966f42";
    s.beginPath(); s.ellipse(16 * g, -8 * g, 7 * g, 4 * g, 0.2, 0, 7); s.fill();
    s.restore();
  }

  // ---------------------------------------------------------------- tekenen
  function teken() {
    s.setTransform(1, 0, 0, 1, 0, 0);
    s.clearRect(0, 0, DB, DH);

    if (T.stand === "start") { tekenStart(); return; }

    var cx = Math.max(0, Math.min(T.wereld.b - DB, T.cam.x));
    var cy = Math.max(0, Math.min(T.wereld.h - DH, T.cam.y));
    var schudx = T.schud > 0 ? Math.sin(T.schud * 40) * T.schud * 6 : 0;
    var schudy = T.schud > 0 ? Math.cos(T.schud * 33) * T.schud * 6 : 0;

    s.save();
    s.translate(-cx + schudx, -cy + schudy);

    s.drawImage(T.bodem, 0, 0);

    // graafplekken
    for (var i = 0; i < T.schatten.length; i++) if (T.schatten[i].gat > 0) tekenGat(T.schatten[i]);

    // gloed bij de dichtstbijzijnde schat als Tammi snuffelt
    if (T.tammi.snuffel) {
      var dichtst = null, dd = 1e9;
      for (var k = 0; k < T.schatten.length; k++) {
        if (T.schatten[k].op) continue;
        var af = afstand(T.tammi.x, T.tammi.y, T.schatten[k].x, T.schatten[k].y);
        if (af < dd) { dd = af; dichtst = T.schatten[k]; }
      }
      if (dichtst && dd < 420) {
        var sterkte = 1 - dd / 420;
        var gl = s.createRadialGradient(dichtst.x, dichtst.y, 0, dichtst.x, dichtst.y, 60 + sterkte * 40);
        gl.addColorStop(0, "rgba(255,214,120," + (0.16 + sterkte * 0.44).toFixed(3) + ")");
        gl.addColorStop(0.6, "rgba(255,190,90," + (0.06 + sterkte * 0.2).toFixed(3) + ")");
        gl.addColorStop(1, "rgba(255,190,90,0)");
        s.fillStyle = gl;
        s.beginPath(); s.arc(dichtst.x, dichtst.y, 60 + sterkte * 40, 0, 7); s.fill();
        s.strokeStyle = "rgba(255,236,180," + (0.25 + sterkte * 0.5).toFixed(3) + ")";
        s.lineWidth = 2;
        s.beginPath(); s.arc(dichtst.x, dichtst.y, 22 + Math.sin(T.tammi.loop * 3) * 4, 0, 7); s.stroke();
      }
    }

    // aarde dat opvliegt
    for (var kl = 0; kl < T.kluiten.length; kl++) {
      var K = T.kluiten[kl];
      stip(K.x, K.y, K.r, "rgba(" + K.k + ",0.9)");
    }

    // decor en spelers op volgorde van diepte
    var tekenLijst = [];
    for (var d2 = 0; d2 < T.decor.length; d2++) tekenLijst.push({ y: T.decor[d2].y, d: T.decor[d2] });
    for (var sc = 0; sc < T.schatten.length; sc++) {
      var S = T.schatten[sc];
      if (!S.op) tekenLijst.push({ y: S.y, schat: S });
    }
    tekenLijst.push({ y: T.tammi.y, tammi: true });
    tekenLijst.sort(function (a, b3) { return a.y - b3.y; });

    for (var t2 = 0; t2 < tekenLijst.length; t2++) {
      var it = tekenLijst[t2];
      if (it.tammi) { tekenTammi(); continue; }
      if (it.schat) {
        var wig = Math.sin(T.tammi.loop * 2 + it.schat.wiebel) * 0.06;
        s.save(); s.translate(it.schat.x, it.schat.y);
        s.fillStyle = "rgba(30,50,20,0.2)";
        s.beginPath(); s.ellipse(1, 3, 14, 6, 0, 0, 7); s.fill();
        s.restore();
        tekenSchatVorm(it.schat.x, it.schat.y, it.schat.soort, 1, false);
        if (wig > 0.05) { stip(it.schat.x - 10, it.schat.y - 10, 1.6, "rgba(255,255,255,0.65)"); }
        continue;
      }
      var D = it.d;
      if (D.t === "boom") tekenBoom(D);
      else if (D.t === "strunk") tekenStrunk(D);
      else if (D.t === "rots") tekenRots(D);
      else if (D.t === "varen") tekenVaren(D);
      else if (D.t === "paddestoel") tekenPaddestoel(D);
      else if (D.t === "bloem") tekenBloem(D);
      else if (D.t === "bosje") tekenBosje(D);
    }

    // vonken bij een vondst
    for (var vk = 0; vk < T.vonken.length; vk++) {
      var V = T.vonken[vk];
      s.globalAlpha = Math.max(0, V.leven);
      stip(V.x, V.y, V.r, V.kleur);
      s.globalAlpha = 1;
    }

    // snuffelsporen in de lucht (warmer = dichterbij)
    for (var sp = 0; sp < T.sporen.length; sp++) {
      var SP = T.sporen[sp];
      s.globalAlpha = Math.max(0, SP.leven) * 0.7;
      stip(SP.x, SP.y, SP.r, SP.kleur);
      s.globalAlpha = 1;
    }

    s.restore();

    // zachte verdonkering aan de randen, dat geeft het bos diepte
    var vg = s.createRadialGradient(DB / 2, DH / 2, DH * 0.34, DB / 2, DH / 2, DH * 0.9);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(8,18,6,0.34)");
    s.fillStyle = vg; s.fillRect(0, 0, DB, DH);

    // naargevoel van een vondst
    if (T.tint > 0) {
      s.fillStyle = "rgba(255,240,180," + (T.tint * 0.35).toFixed(3) + ")";
      s.fillRect(0, 0, DB, DH);
    }

    tekenHud();
    if (T.stand === "gehaald") tekenGehaald();
    if (T.stand === "afgelopen") tekenAfgelopen();
  }

  function tekenHud() {
    var m = MISSIES[T.mi];
    // tijdstraf bovenaan
    var deel = Math.max(0, T.tijd / m.tijd);
    s.fillStyle = "rgba(20,26,18,0.35)";
    rond(DB / 2, 22, DB / 2 - 30, 7, 7); s.fill();
    s.fillStyle = deel > 0.35 ? "#7fd14f" : deel > 0.18 ? "#f0b429" : "#e2564a";
    rond(DB / 2, 22, (DB / 2 - 30) * deel, 7, 7); s.fill();

    // linkerboven: missie + schatten
    s.fillStyle = "rgba(18,24,16,0.55)";
    rond(168, 46, 150, 26, 12); s.fill();
    tekst(m.naam, 26, 40, 17, "#f2f6ea", 700);
    tekst("Schat " + T.gedaan + " / " + m.schatten, 26, 62, 13, "#cfe0bd", 500);
    var startx = 132;
    for (var i = 0; i < m.schatten; i++) {
      var op = i < T.gedaan;
      s.globalAlpha = op ? 1 : 0.3;
      tekenSchatVorm(startx + i * 32, 42, i % 3, 0.95, op);
      s.globalAlpha = 1;
    }

    // rechterboven: tijd en score
    s.fillStyle = "rgba(18,24,16,0.55)";
    rond(DB - 118, 46, 96, 26, 12); s.fill();
    tekst("Tijd " + Math.ceil(T.tijd) + " s", DB - 200, 40, 15, "#f2f6ea", 700);
    tekst("Punten " + T.score, DB - 200, 62, 13, "#cfe0bd", 500);

    // graafbalk bij het graven
    if (T.tammi.graaf > 0 && T.tammi.graaf < 1) {
      var bx = T.tammi.x, by = T.tammi.y - 56;
      s.save(); s.translate(-Math.max(0, Math.min(T.wereld.b - DB, T.cam.x)) + (T.schud > 0 ? Math.sin(T.schud * 40) * T.schud * 6 : 0),
                 -Math.max(0, Math.min(T.wereld.h - DH, T.cam.y)) + (T.schud > 0 ? Math.cos(T.schud * 33) * T.schud * 6 : 0));
      s.fillStyle = "rgba(0,0,0,0.35)"; rond(bx, by, 26, 6, 6); s.fill();
      s.fillStyle = "#e9c46a"; rond(bx, by, 26 * T.tammi.graaf, 6, 6); s.fill();
      s.restore();
    }

    // hint onderaan
    tekst("Pijltjes of WASD: lopen   .   Spatie: snuffelen   .   E: graven", DB / 2, DH - 16, 13, "rgba(240,246,232,0.8)", 500, "center");

    // knoppen voor de telefoon
    tekenKnoppen();
  }

  var knopSnuffel = { x: DB - 84, y: DH - 70, r: 42 };
  var knopGraaf = { x: DB - 186, y: DH - 60, r: 35 };
  function tekenKnoppen() {
    for (var i = 0; i < 2; i++) {
      var k = i === 0 ? knopSnuffel : knopGraaf;
      var aan = (i === 0 && T.tammi.snuffel) || (i === 1 && T.tammi.graaf > 0);
      s.fillStyle = aan ? "rgba(127,209,79,0.95)" : "rgba(18,24,16,0.6)";
      s.beginPath(); s.arc(k.x, k.y, k.r, 0, 7); s.fill();
      s.strokeStyle = "rgba(240,246,232,0.75)"; s.lineWidth = 2.5;
      s.beginPath(); s.arc(k.x, k.y, k.r, 0, 7); s.stroke();
      // klein teken boven het woord
      s.strokeStyle = "#fff"; s.lineWidth = 2; s.lineCap = "round";
      if (i === 0) {
        s.beginPath(); s.arc(k.x, k.y - 10, 7, 0.15 * Math.PI, 0.85 * Math.PI); s.stroke();
        stip(k.x - 5, k.y - 14, 1.6, "#fff"); stip(k.x + 5, k.y - 14, 1.6, "#fff");
      } else {
        s.beginPath(); s.moveTo(k.x, k.y - 18); s.lineTo(k.x, k.y - 4); s.stroke();
        s.beginPath(); s.moveTo(k.x - 6, k.y - 4); s.lineTo(k.x + 6, k.y - 4); s.stroke();
      }
      tekst(i === 0 ? "SNUFFEL" : "GRAAF", k.x, k.y + 18, 13, "#fff", 700, "center");
    }
    // stuurbesturing links (alleen zichtbaar tekenen als gebruikt)
    if (T.stuur && T.stuur.aan) {
      var sx = T.stuur.bx, sy = T.stuur.by;
      s.strokeStyle = "rgba(255,255,255,0.55)"; s.lineWidth = 2;
      s.beginPath(); s.arc(sx, sy, 44, 0, 7); s.stroke();
      s.fillStyle = "rgba(255,255,255,0.4)";
      s.beginPath(); s.arc(sx + T.stuur.dx * 34, sy + T.stuur.dy * 34, 18, 0, 7); s.fill();
    }
  }

  function tekenStart() {
    // achtergrond met zachte boskleuren
    var bg = s.createLinearGradient(0, 0, 0, DH);
    bg.addColorStop(0, "#eaf6e2"); bg.addColorStop(1, "#cfe6c3");
    s.fillStyle = bg; s.fillRect(0, 0, DB, DH);
    for (var i = 0; i < 9; i++) {
      var x = 60 + i * 110, yy = DH - 30 - (i % 3) * 30;
      s.fillStyle = "rgba(60,110,60," + (0.06 + (i % 3) * 0.03) + ")";
      s.beginPath(); s.arc(x, yy, 90, Math.PI, 0); s.fill();
    }
    // groot portret van Tammi
    s.save();
    s.translate(DB / 2, 300); s.scale(2.3, 2.3);
    s.fillStyle = "rgba(35,55,25,0.16)";
    s.beginPath(); s.ellipse(3, 26, 34, 12, 0, 0, 7); s.fill();
    tekenPortret();
    s.restore();

    tekst("Tammi op missie", DB / 2, 92, 52, "#20401f", 800, "center");
    tekst("Snuffel, graaf en vind alle schatten voordat de tijd om is", DB / 2, 126, 19, "#3c5a37", 500, "center");

    s.fillStyle = "#2e6b2a";
    rond(DB / 2, 470, 108, 26, 14); s.fill();
    tekst("Begin", DB / 2, 478, 20, "#fff", 700, "center");
    tekst("of druk op de spatiebalk", DB / 2, 512, 14, "#4c6a47", 500, "center");

    tekst("Pijltjes of WASD: lopen   .   Spatie: snuffelen (gloed = dichtbij)   .   E: graven",
      DB / 2, 552, 15, "#3c5a37", 500, "center");
    tekst("Drie missies: Het mosbos, De rotsenvallei, Het oude woud",
      DB / 2, 578, 14, "#5a7755", 500, "center");
  }

  // groot, netjes getekend portret van Tammi voor het startscherm
  function tekenPortret() {
    // lijf
    var lg = s.createRadialGradient(-6, -4, 6, 0, 10, 40);
    lg.addColorStop(0, "#f8e2bd"); lg.addColorStop(0.6, "#e0aa68"); lg.addColorStop(1, "#c28949");
    s.fillStyle = lg;
    s.beginPath(); s.ellipse(0, 12, 30, 26, 0, 0, 7); s.fill();
    s.fillStyle = "#fff8ec";
    s.beginPath(); s.ellipse(0, 6, 17, 16, 0, 0, 7); s.fill();
    // poten
    s.fillStyle = "#fff6e8";
    rond(-13, 32, 8, 9, 6); s.fill();
    rond(13, 32, 8, 9, 6); s.fill();
    // hoofd
    var kg = s.createRadialGradient(-5, -20, 3, 0, -16, 24);
    kg.addColorStop(0, "#f6ddb6"); kg.addColorStop(1, "#cd9350");
    s.fillStyle = kg;
    s.beginPath(); s.arc(0, -16, 19, 0, 7); s.fill();
    // oren: langs de kop gevouwen
    for (var o = -1; o <= 1; o += 2) {
      s.fillStyle = "#c98d4b";
      s.beginPath();
      s.moveTo(o * 14, -26);
      s.quadraticCurveTo(o * 30, -26, o * 28, -4);
      s.quadraticCurveTo(o * 16, -7, o * 14, -18);
      s.closePath(); s.fill();
      s.fillStyle = "#eaba88";
      s.beginPath();
      s.moveTo(o * 16.5, -24);
      s.quadraticCurveTo(o * 26, -24, o * 24.5, -8);
      s.quadraticCurveTo(o * 17.5, -10, o * 16.5, -19);
      s.closePath(); s.fill();
    }
    // snuit + neus
    s.fillStyle = "#f9ebd2";
    s.beginPath(); s.ellipse(0, -31, 10, 12, 0, 0, 7); s.fill();
    stip(0, -38, 4.2, "#3a2a20"); stip(-1.3, -39, 1.4, "rgba(255,255,255,0.6)");
    // ogen
    stip(-7, -19, 3.4, "#31241b"); stip(7, -19, 3.4, "#31241b");
    stip(-7.8, -20, 1.3, "#fff"); stip(6.2, -20, 1.3, "#fff");
    // glimlach
    s.strokeStyle = "#8a5a34"; s.lineWidth = 1.6;
    s.beginPath(); s.arc(0, -26, 6, 0.25 * Math.PI, 0.75 * Math.PI); s.stroke();
    s.fillStyle = "#e46a7e";
    s.beginPath(); s.ellipse(0, -23, 3, 4, 0, 0, 7); s.fill();
  }

  function tekenGehaald() {
    s.fillStyle = "rgba(14,26,14,0.55)"; s.fillRect(0, 0, DB, DH);
    s.fillStyle = "#f2f6ea";
    rond(DB / 2, DH / 2 - 10, 250, 120, 16); s.fill();
    var laatste = T.mi >= MISSIES.length - 1;
    tekst(laatste ? "Alle missies gehaald!" : "Missie gehaald!", DB / 2, DH / 2 - 56, 30, "#20401f", 800, "center");
    tekst("Schatten " + T.gedaan + " / " + MISSIES[T.mi].schatten + "   .   Punten " + T.score, DB / 2, DH / 2 - 18, 18, "#3c5a37", 600, "center");
    s.fillStyle = "#2e6b2a";
    rond(DB / 2, DH / 2 + 52, 130, 24, 13); s.fill();
    tekst(laatste ? "Afronden" : "Volgende missie", DB / 2, DH / 2 + 60, 18, "#fff", 700, "center");
  }

  function tekenAfgelopen() {
    s.fillStyle = "rgba(40,14,14,0.55)"; s.fillRect(0, 0, DB, DH);
    s.fillStyle = "#f6eeea";
    rond(DB / 2, DH / 2 - 10, 250, 110, 16); s.fill();
    tekst("De tijd is om", DB / 2, DH / 2 - 52, 30, "#7a2020", 800, "center");
    tekst("Je vond " + T.gedaan + " van de " + MISSIES[T.mi].schatten + " schatten.", DB / 2, DH / 2 - 14, 18, "#5b3a3a", 600, "center");
    s.fillStyle = "#8c2f2f";
    rond(DB / 2, DH / 2 + 46, 130, 24, 13); s.fill();
    tekst("Opnieuw", DB / 2, DH / 2 + 54, 18, "#fff", 700, "center");
  }

  // ---------------------------------------------------------------- spelbesturing
  var laatste = 0;
  function stap(nu) {
    var dt = Math.min(0.05, (nu - laatste) / 1000 || 0);
    laatste = nu;
    if (T.stand === "spelen" || T.stand === "gehaald") spelStap(dt);
    werkBij(dt);
    teken();
    requestAnimationFrame(stap);
  }

  var stappen = 0;
  function spelStap(dt) {
    stappen++;
    if (T.stand === "gehaald") return;
    var t = T.tammi;

    // richting
    var dx = 0, dy = 0;
    if (toetsen["arrowleft"] || toetsen["a"]) dx -= 1;
    if (toetsen["arrowright"] || toetsen["d"]) dx += 1;
    if (toetsen["arrowup"] || toetsen["w"]) dy -= 1;
    if (toetsen["arrowdown"] || toetsen["s"]) dy += 1;
    if (T.stuur && T.stuur.aan) { dx += T.stuur.dx; dy += T.stuur.dy; }
    var len = Math.sqrt(dx * dx + dy * dy);
    var snuffel = !!(toetsen[" "] || (T.stuur && T.stuur.snuffel));
    var graag = !!(toetsen["e"] || (T.stuur && T.stuur.graaf));
    t.snuffel = snuffel && len < 0.1;

    if (len > 0.1) {
      dx /= len; dy /= len;
      var vaart = 232;
      t.x += dx * vaart * dt;
      t.y += dy * vaart * dt;
      t.hoek = Math.atan2(dy, dx) + Math.PI / 2;
      t.vaart = vaart;
      t.loop += dt * 9;
      t.graaf = 0;
    } else {
      t.vaart = 0;
      t.loop += dt * 1.6;
    }
    t.x = Math.max(16, Math.min(T.wereld.b - 16, t.x));
    t.y = Math.max(16, Math.min(T.wereld.h - 16, t.y));

    // camera volgt met vertraging
    T.cam.x += (t.x - DB / 2 - T.cam.x) * Math.min(1, dt * 6);
    T.cam.y += (t.y - DH / 2 - T.cam.y) * Math.min(1, dt * 6);

    // tijd
    T.tijd -= dt;
    if (T.tijd <= 0) {
      T.tijd = 0;
      T.stand = "afgelopen";
      Speelhal.klaar({ score: T.totaal + T.score, tijdMs: 0, zetten: T.gedaan, gewonnen: false, detail: "Tijd om in " + MISSIES[T.mi].naam });
      return;
    }

    // graven
    if (graag && t.vaart === 0) {
      var doel = null, dd = 1e9;
      for (var i = 0; i < T.schatten.length; i++) {
        var S = T.schatten[i];
        if (S.op) continue;
        var af = afstand(t.x, t.y, S.x, S.y);
        if (af < 52 && af < dd) { dd = af; doel = S; }
      }
      if (doel) {
        t.graaf += dt * 0.85;
        if (stappen % 3 === 0) {
          T.kluiten.push({ x: doel.x + tussen(Math.random, -12, 12), y: doel.y + tussen(Math.random, -8, 8),
            vx: tussen(Math.random, -40, 40), vy: tussen(Math.random, -90, -30),
            r: tussen(Math.random, 1.6, 3.6), k: kies(Math.random, ["132,96,52", "158,118,68", "110,80,44"]), leven: 1 });
        }
        doel.gat = Math.min(1, doel.gat + dt * 0.85);
        if (t.graaf >= 1) {
          doel.op = true;
          T.gedaan++;
          var punten = 100 + Math.round(T.tijd);
          T.score += punten;
          Speelhal.bezig(T.totaal + T.score);
          T.schud = 0.35; T.tint = 0.6;
          for (var v = 0; v < 26; v++) {
            var a = v / 26 * Math.PI * 2;
            T.vonken.push({ x: doel.x, y: doel.y, vx: Math.cos(a) * tussen(Math.random, 60, 190),
              vy: Math.sin(a) * tussen(Math.random, 60, 190) - 40, r: tussen(Math.random, 1.6, 3.4),
              kleur: kies(Math.random, ["#fff3b0", "#ffd166", "#a8e06a", "#ffffff"]), leven: 1 });
          }
          t.graaf = 0;
          if (T.gedaan >= MISSIES[T.mi].schatten) {
            var rest = Math.round(T.tijd);
            T.score += rest * 2;
            T.stand = "gehaald";
            if (T.mi >= MISSIES.length - 1) {
              T.totaal += T.score;
              Speelhal.klaar({ score: T.totaal, tijdMs: 0, zetten: 0, gewonnen: true,
                detail: "Alle missies gehaald met " + T.totaal + " punten" });
            }
          }
        }
      } else {
        t.graaf = 0;
      }
    } else {
      t.graaf = 0;
    }

    // snuffelsporen
    if (t.snuffel && stappen % 4 === 0) {
      var dichtst = null, d3 = 1e9;
      for (var k = 0; k < T.schatten.length; k++) {
        if (T.schatten[k].op) continue;
        var a2 = afstand(t.x, t.y, T.schatten[k].x, T.schatten[k].y);
        if (a2 < d3) { d3 = a2; dichtst = T.schatten[k]; }
      }
      if (dichtst) {
        var hoek = Math.atan2(dichtst.y - t.y, dichtst.x - t.x);
        var wijd = Math.min(1, d3 / 420);
        T.sporen.push({ x: t.x + Math.cos(hoek) * 30, y: t.y + Math.sin(hoek) * 30,
          vx: Math.cos(hoek) * (40 + (1 - wijd) * 90), vy: Math.sin(hoek) * (40 + (1 - wijd) * 90),
          r: 2 + (1 - wijd) * 2.4, leven: 1,
          kleur: wijd < 0.35 ? "#ffd166" : wijd < 0.7 ? "#cfe0bd" : "#cfe0ff" });
      }
    }
  }

  function werkBij(dt) {
    var i;
    for (i = T.vonken.length - 1; i >= 0; i--) {
      var V = T.vonken[i];
      V.x += V.vx * dt; V.y += V.vy * dt; V.vy += 320 * dt;
      V.leven -= dt * 1.1;
      if (V.leven <= 0) T.vonken.splice(i, 1);
    }
    for (i = T.kluiten.length - 1; i >= 0; i--) {
      var K = T.kluiten[i];
      K.x += K.vx * dt; K.y += K.vy * dt; K.vy += 420 * dt;
      K.leven -= dt * 0.9;
      if (K.leven <= 0) T.kluiten.splice(i, 1);
    }
    for (i = T.sporen.length - 1; i >= 0; i--) {
      var SP = T.sporen[i];
      SP.x += SP.vx * dt; SP.y += SP.vy * dt;
      SP.leven -= dt * 1.3;
      if (SP.leven <= 0) T.sporen.splice(i, 1);
    }
    if (T.vonken.length > 260) T.vonken.splice(0, T.vonken.length - 260);
    if (T.kluiten.length > 160) T.kluiten.splice(0, T.kluiten.length - 160);
    if (T.sporen.length > 120) T.sporen.splice(0, T.sporen.length - 120);
    if (T.schud > 0) T.schud = Math.max(0, T.schud - dt * 1.2);
    if (T.tint > 0) T.tint = Math.max(0, T.tint - dt * 1.1);
  }

  // ---------------------------------------------------------------- aanraking
  var stuur = null;
  function doekPunt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (DB / r.width), y: (e.clientY - r.top) * (DH / r.height) };
  }
  function knopGeraakt(k, p) { return afstand(k.x, k.y, p.x, p.y) < k.r + 12; }

  doek.addEventListener("pointerdown", function (e) {
    doek.setPointerCapture && doek.setPointerCapture(e.pointerId);
    var p = doekPunt(e);
    if (T.stand === "start") { begin(); return; }
    if (T.stand === "gehaald") { volgende(); return; }
    if (T.stand === "afgelopen") { window.spelOpnieuw(); return; }
    if (knopGeraakt(knopSnuffel, p)) { T.stuur = { aan: false, snuffel: true }; return; }
    if (knopGeraakt(knopGraaf, p)) { T.stuur = { aan: false, graaf: true }; return; }
    T.stuur = { aan: true, bx: p.x, by: p.y, dx: 0, dy: 0, id: e.pointerId };
  });
  doek.addEventListener("pointermove", function (e) {
    if (!T.stuur || !T.stuur.aan || T.stuur.id !== e.pointerId) return;
    var p = doekPunt(e);
    var dx = p.x - T.stuur.bx, dy = p.y - T.stuur.by;
    var l = Math.sqrt(dx * dx + dy * dy) || 1;
    var m = Math.min(1, l / 44);
    T.stuur.dx = dx / l * m; T.stuur.dy = dy / l * m;
  });
  doek.addEventListener("pointerup", function () {
    T.stuur = null;
  });
  doek.addEventListener("pointercancel", function () { T.stuur = null; });
  doek.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  // ---------------------------------------------------------------- start/verder
  function begin() {
    T.score = 0; T.totaal = 0;
    maakMissie(0);
  }
  function volgende() {
    if (T.mi >= MISSIES.length - 1) { window.spelOpnieuw(); return; }
    var bewaard = T.totaal + T.score;
    maakMissie(T.mi + 1);
    T.totaal = bewaard;
    T.score = 0;
    Speelhal.bezig(T.totaal);
  }

  window.spelOpnieuw = function () {
    T.score = 0; T.totaal = 0;
    T.stand = "start";
    laatste = 0;
  };

  // Alleen voor het maken van beeldmateriaal (opnamen en schermafbeeldingen):
  // hiermee kan een script de stand uitlezen. Het spel zelf gebruikt dit niet.
  window.TammiOpname = {
    stand: function () { return T; },
    schatten: function () { return T.schatten; },
    missie: function () { return MISSIES[T.mi]; }
  };

  laatste = performance.now();
  requestAnimationFrame(stap);
})();
