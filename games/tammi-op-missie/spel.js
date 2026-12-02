// Tammi op missie -- een zoekspel in het bos.
// Alles wordt met paden getekend (geen plaatjes, geen emoji in het doek) en het
// spel werkt zonder internet. Eigen tekenwerk, in het Nederlands.
(function () {
  "use strict";

  var vlak = document.getElementById("vlak");

  // Het spel past zich aan het scherm aan: op een telefoon tekenen we op een
  // kleiner doek, zodat de teksten en knoppen groot genoeg blijven om te lezen.
  // De schil laat een vast vak over; daarbinnen maken we het doek zo groot
  // mogelijk, zodat de teksten op ware grootte leesbaar blijven.
  var vakB = Math.round(vlak.clientWidth || window.innerWidth || 960);
  var vakH = Math.round(vlak.clientHeight || 620);
  var DB = Math.max(300, Math.min(1000, vakB - 16));
  var DH = Math.max(360, Math.min(620, vakH - 16));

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
  function tekstPassend(t, x, y, maat, kleur, dik, maxBreedte) {
    var mt = maat;
    s.font = (dik || 600) + " " + mt + "px system-ui, Segoe UI, Roboto, sans-serif";
    while (mt > 9 && s.measureText(t).width > maxBreedte) {
      mt -= 1;
      s.font = (dik || 600) + " " + mt + "px system-ui, Segoe UI, Roboto, sans-serif";
    }
    s.textAlign = "center"; s.textBaseline = "alphabetic";
    s.fillStyle = kleur; s.fillText(t, x, y);
  }
  function afstand(ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return Math.sqrt(dx * dx + dy * dy); }

  // ---------------------------------------------------------------- missies
  // 250 missies in 10 hoofdstukken van 25. Elk hoofdstuk begint rustig en wordt
  // naar het einde toe zwaarder: meer bos, meer schatten, meer bomen en meer
  // zoektijd, maar de tijd per schat wordt krapper.
  var HOOFDSTUKKEN = [
    "Het mosbos", "De varenvallei", "De rotsenpas", "Het dennenscherm", "De beekzoom",
    "Het nachtegalenbos", "De paddestoelenkring", "De oude eik", "De nevelvlakte", "Het hart van het woud"
  ];
  var MISSIES = (function () {
    var uit = [];
    for (var i = 0; i < 250; i++) {
      var hs = Math.floor(i / 25), nr = i % 25;
      var t = hs / 10 + (nr / 24) * 0.1;                 // 0 helemaal makkelijk, 1 het lastigst
      uit.push({
        naam: HOOFDSTUKKEN[hs] + " " + (nr + 1),
        hoofdstuk: hs,
        b: Math.round(1200 + t * 1100),                  // wereldbreedte
        h: Math.round(880 + t * 820),                    // wereldhoogte
        bomen: Math.round(34 + t * 58),
        stronken: Math.round(4 + t * 9),
        schatten: Math.round(5 + t * 10),                // 5 tot 15 schatten
        tijd: Math.round(85 + t * 150),                  // 85 tot 235 seconden
        mayra: (i + 1 >= 150 && i + 1 <= 175)            // rond missie 150 loopt Mayra mee
      });
    }
    return uit;
  })();

  // ---------------------------------------------------------------- toestand
  var T = {
    stand: "start",        // start | spelen | gehaald | afgelopen
    mi: 0,                 // welke missie
    wereld: { b: 0, h: 0 },
    bodem: null,
    decor: [],
    schatten: [],
    tammi: { x: 0, y: 0, hoek: 0, kijk: 1, loop: 0, vaart: 0, snuffel: false, graaf: 0 },
    gedaan: 0,
    gekozen: 0,             // welke missie op het startscherm gekozen is
    tijd: 0,
    score: 0,
    totaal: 0,
    vonken: [],
    kluiten: [],
    sporen: [],
    cam: { x: 0, y: 0 },
    moten: [],
    lagen: [],
    meisje: null,          // Mayra, als ze in deze missie meeloopt
    hint: 0,               // seconden dat Mayra de weg wijst
    schud: 0,
    tint: 0                // knippertijd na een vondst
  };

  var toetsen = {};
  function kiesStap(n) {
    var a = MISSIES.length;
    T.gekozen = ((T.gekozen + n) % a + a) % a;
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    toetsen[k] = true;
    if (T.stand === "start") {
      if (k === "arrowleft" || k === "a") { kiesStap(-1); return; }
      if (k === "arrowright" || k === "d") { kiesStap(1); return; }
      if (k === "arrowup" || k === "w") { kiesStap(-10); return; }
      if (k === "arrowdown" || k === "s") { kiesStap(10); return; }
    }
    if (e.key === " " || e.key === "Enter") {
      if (T.stand === "start") begin();
      else if (T.stand === "gehaald") volgende();
    }
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  // ---------------------------------------------------------------- de wereld
  function maakMissie(i) {
    var m = MISSIES[i];
    T.gekozen = i;
    T.mi = i;
    T.wereld = { b: m.b, h: m.h };
    T.schatten = [];
    T.gedaan = 0;
    T.tijd = m.tijd;
    T.vonken = []; T.kluiten = []; T.sporen = [];
    T.tammi.x = m.b / 2; T.tammi.y = m.h / 2;
    T.tammi.hoek = 0; T.tammi.kijk = 1; T.tammi.loop = 0; T.tammi.vaart = 0; T.tammi.graaf = 0;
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

    // decor: bomen, stronken, rotsen, varens, paddenstoelen, bloemen, bosjes.
    // De plaatjes worden één keer voorgerekend; daarna is het alleen nog neerzetten.
    T.decor = [];
    var dicht = Math.round(m.b * m.h / 16000);      // hoeveel klein grut er staat
    var sprBoom = [], sprStrunk = [], sprRots = [], sprVaren = [], sprPad = [], sprBloem = [], sprBosje = [];
    for (var sb = 0; sb < 6; sb++) sprBoom.push(boomSprite(sb));
    for (var ss = 0; ss < 4; ss++) sprStrunk.push(strunkSprite(ss));
    for (var sr = 0; sr < 4; sr++) sprRots.push(rotsSprite(sr));
    for (var sv = 0; sv < 3; sv++) sprVaren.push(varenSprite(sv));
    for (var sp2 = 0; sp2 < 2; sp2++) sprPad.push(padSprite(sp2));
    for (var sbl = 0; sbl < 4; sbl++) sprBloem.push(bloemSprite(sbl));
    for (var sbo = 0; sbo < 2; sbo++) sprBosje.push(bosjeSprite(sbo));

    for (var b = 0; b < m.bomen; b++) {
      T.decor.push({ t: "boom", x: tussen(r, 70, m.b - 70), y: tussen(r, 70, m.h - 70),
        g: tussen(r, 0.85, 1.3), spr: kies(r, sprBoom) });
    }
    for (var st = 0; st < m.stronken; st++) {
      T.decor.push({ t: "strunk", x: tussen(r, 90, m.b - 90), y: tussen(r, 90, m.h - 90),
        a: tussen(r, -1, 1), g: tussen(r, 0.8, 1.1), spr: kies(r, sprStrunk) });
    }
    for (var ro = 0; ro < Math.round(dicht / 6); ro++) {
      T.decor.push({ t: "rots", x: tussen(r, 60, m.b - 60), y: tussen(r, 60, m.h - 60),
        g: tussen(r, 0.6, 1.3), spr: kies(r, sprRots) });
    }
    for (var va = 0; va < dicht; va++) {
      T.decor.push({ t: "varen", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20),
        g: tussen(r, 0.7, 1.2), spr: kies(r, sprVaren) });
    }
    for (var pa = 0; pa < Math.round(dicht / 3); pa++) {
      T.decor.push({ t: "paddestoel", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20),
        g: tussen(r, 0.7, 1.2), spr: kies(r, sprPad) });
    }
    for (var bl = 0; bl < Math.round(dicht / 1.5); bl++) {
      T.decor.push({ t: "bloem", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20),
        g: tussen(r, 0.7, 1.1), spr: kies(r, sprBloem) });
    }
    for (var bo = 0; bo < Math.round(dicht / 2.5); bo++) {
      T.decor.push({ t: "bosje", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20),
        g: tussen(r, 0.7, 1.25), spr: kies(r, sprBosje) });
    }
    T.decor.sort(function (a, b2) { return a.y - b2.y; });

    // stofjes in het licht (in het scherm zelf, dus onafhankelijk van de camera)
    T.moten = [];
    for (var mo = 0; mo < 70; mo++) {
      T.moten.push({ x: tussen(r, 0, DB), y: tussen(r, 0, DH), r: tussen(r, 0.7, 1.9),
        vx: tussen(r, -6, 6), vy: tussen(r, -9, -2), a: tussen(r, 0.15, 0.5) });
    }

    T.bodem = maakBodem(i, r);

    // Mayra staat ergens in het bos; kom je bij haar, dan wijst ze de schatten aan.
    T.meisje = null;
    T.hint = 0;
    if (m.mayra) {
      for (var poging = 0; poging < 40; poging++) {
        var mx = tussen(r, 160, m.b - 160), my = tussen(r, 160, m.h - 160);
        if (afstand(mx, my, T.tammi.x, T.tammi.y) < 300) continue;
        if (afstand(mx, my, m.b / 2, m.h / 2) < 120) continue;
        T.meisje = { x: mx, y: my, gehad: false, praat: 0 };
        break;
      }
    }

    // Alle sieraden en schatten staan al op volgorde van diepte. Die lijst maken we
    // één keer; elke beeldronde hoeft er dan alleen nog maar doorheen gelopen te worden.
    T.lagen = [];
    for (var d3 = 0; d3 < T.decor.length; d3++) T.lagen.push({ y: T.decor[d3].y, d: T.decor[d3] });
    for (var sc2 = 0; sc2 < T.schatten.length; sc2++) {
      T.lagen.push({ y: T.schatten[sc2].y, schat: T.schatten[sc2] });
    }
    if (T.meisje) T.lagen.push({ y: T.meisje.y, meisje: T.meisje });
    T.lagen.sort(function (a, b4) { return a.y - b4.y; });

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
  // Elk sieraad wordt één keer voorgerekend en daarna als plaatje neergezet.
  // Daardoor kan er veel meer detail in zitten zonder dat het spel langzamer wordt.
  function sprite(b, h, fn) {
    var c = document.createElement("canvas");
    c.width = b; c.height = h;
    var oud = s;
    s = c.getContext("2d");
    fn();
    s = oud;
    return c;
  }

  function grasPol(len, dik, kleur) {
    s.strokeStyle = kleur; s.lineWidth = dik; s.lineCap = "round";
    for (var i = 0; i < len; i++) {
      var bx = (i - (len - 1) / 2) * 2.3;
      s.beginPath(); s.moveTo(bx, 0);
      s.quadraticCurveTo(bx + 2, -7, bx + 4.5, -13); s.stroke();
    }
  }

  var BOOMB = 210, BOOMH = 272, BOOMX = 105, BOOMY = 238;

  function boomSprite(i) {
    var den = i < 3;
    return sprite(BOOMB, BOOMH, function () {
      s.translate(BOOMX, BOOMY);
      // zachte schaduw op de grond, zon van linksboven
      s.fillStyle = "rgba(24,38,14,0.30)";
      s.beginPath(); s.ellipse(18, 1, 56, 17, 0.16, 0, 7); s.fill();
      // stam met nerf
      var stam = s.createLinearGradient(-11, 0, 11, 0);
      stam.addColorStop(0, "#4f371f"); stam.addColorStop(0.34, "#7d5733"); stam.addColorStop(1, "#422c19");
      s.fillStyle = stam;
      s.beginPath();
      s.moveTo(-11, 2); s.quadraticCurveTo(-7, -44, -5, -84); s.lineTo(5, -84);
      s.quadraticCurveTo(7, -44, 11, 2); s.closePath(); s.fill();
      s.strokeStyle = "rgba(52,36,21,0.5)"; s.lineWidth = 1.1;
      for (var n = 0; n < 4; n++) {
        var nx = -7 + n * 4.6;
        s.beginPath(); s.moveTo(nx, 0); s.quadraticCurveTo(nx + 1.5, -44, nx - 1, -82); s.stroke();
      }
      s.strokeStyle = "rgba(255,235,200,0.10)"; s.lineWidth = 2.4;
      s.beginPath(); s.moveTo(-7, 0); s.quadraticCurveTo(-5, -44, -4, -82); s.stroke();
      // mos aan de voet
      s.fillStyle = "rgba(88,124,54,0.92)";
      s.beginPath(); s.ellipse(-8, 0, 15, 8, 0.15, 0, 7); s.fill();
      s.beginPath(); s.ellipse(10, 1, 10, 6, -0.15, 0, 7); s.fill();
      s.fillStyle = "rgba(146,182,90,0.65)";
      s.beginPath(); s.ellipse(-10, -2.5, 8, 4, 0.1, 0, 7); s.fill();

      if (den) {
        var la = [["#245021", 48, -88], ["#2f6629", 38, -110], ["#3d7d33", 27, -132]];
        for (var k = 0; k < la.length; k++) {
          var kleur = la[k][0], str = la[k][1], yc = la[k][2];
          s.fillStyle = kleur;
          s.beginPath();
          for (var t = 0; t <= 12; t++) {
            var aa = t / 12 * Math.PI * 2;
            var rr = str * (0.78 + 0.3 * Math.sin(t * 2.3 + k));
            var xx = Math.cos(aa) * rr, yy = yc + Math.sin(aa) * rr * 0.66;
            if (t === 0) s.moveTo(xx, yy); else s.lineTo(xx, yy);
          }
          s.closePath(); s.fill();
          // lichtrand van de zon
          s.strokeStyle = "rgba(226,244,170,0.30)"; s.lineWidth = 2;
          s.beginPath();
          for (var t2 = 4; t2 <= 8; t2++) {
            var a2 = t2 / 12 * Math.PI * 2;
            var r2 = str * (0.78 + 0.3 * Math.sin(t2 * 2.3 + k));
            var x2 = Math.cos(a2) * r2, y2 = yc + Math.sin(a2) * r2 * 0.66;
            if (t2 === 4) s.moveTo(x2, y2); else s.lineTo(x2, y2);
          }
          s.stroke();
        }
        s.fillStyle = "rgba(255,250,200,0.20)";
        s.beginPath(); s.ellipse(-12, -138, 16, 8, -0.5, 0, 7); s.fill();
      } else {
        var lb = [[-20, -92, 27, "#2b5726"], [1, -108, 30, "#356b2c"], [21, -90, 26, "#417c33"]];
        for (var q = 0; q < lb.length; q++) {
          var lx = lb[q][0], ly = lb[q][1], lr = lb[q][2];
          s.fillStyle = lb[q][3];
          s.beginPath();
          for (var t3 = 0; t3 <= 14; t3++) {
            var a3 = t3 / 14 * Math.PI * 2;
            var r3 = lr * (0.82 + 0.24 * Math.sin(t3 * 1.7 + q));
            var x3 = lx + Math.cos(a3) * r3, y3 = ly + Math.sin(a3) * r3 * 0.8;
            if (t3 === 0) s.moveTo(x3, y3); else s.lineTo(x3, y3);
          }
          s.closePath(); s.fill();
        }
        // losse blaadjes als textuur
        var rl = rnd(7 + i * 31);
        s.fillStyle = "rgba(120,170,80,0.5)";
        for (var lf = 0; lf < 26; lf++) {
          var fx = tussen(rl, -40, 40), fy = tussen(rl, -126, -74);
          s.beginPath(); s.ellipse(fx, fy, tussen(rl, 2, 4), tussen(rl, 1.2, 2.4), tussen(rl, 0, 3.14), 0, 7); s.fill();
        }
        s.fillStyle = "rgba(255,250,205,0.22)";
        s.beginPath(); s.ellipse(-14, -122, 20, 10, -0.5, 0, 7); s.fill();
      }
    });
  }

  function strunkSprite(i) {
    var r = rnd(90 + i * 17);
    return sprite(300, 96, function () {
      s.translate(150, 56);
      s.fillStyle = "rgba(24,38,14,0.28)";
      s.beginPath(); s.ellipse(4, 12, 132, 15, 0, 0, 7); s.fill();
      var lg = s.createLinearGradient(0, -20, 0, 20);
      lg.addColorStop(0, "#7d5733"); lg.addColorStop(0.45, "#6a4728"); lg.addColorStop(1, "#4a3220");
      s.fillStyle = lg;
      rond(0, 0, 130, 20, 18); s.fill();
      // nerven over de lengte
      s.strokeStyle = "rgba(48,32,18,0.4)"; s.lineWidth = 1.2;
      for (var n = 0; n < 6; n++) {
        var ny = -14 + n * 5.6;
        s.beginPath(); s.moveTo(-124, ny); s.lineTo(118, ny + tussen(r, -2, 2)); s.stroke();
      }
      // mosplekken en barsten
      s.fillStyle = "rgba(88,124,54,0.85)";
      for (var m = 0; m < 5; m++) {
        var mx = tussen(r, -110, 100);
        s.beginPath(); s.ellipse(mx, tussen(r, -12, -4), tussen(r, 12, 26), tussen(r, 4, 7), tussen(r, -0.2, 0.2), 0, 7); s.fill();
      }
      s.fillStyle = "rgba(148,184,92,0.5)";
      for (var m2 = 0; m2 < 4; m2++) {
        s.beginPath(); s.ellipse(tussen(r, -100, 90), tussen(r, -13, -6), tussen(r, 7, 14), tussen(r, 2, 4), 0, 0, 7); s.fill();
      }
      // kopse kant met jaarringen
      s.fillStyle = "#54371f";
      s.beginPath(); s.ellipse(-130, 0, 11, 20, 0, 0, 7); s.fill();
      s.strokeStyle = "rgba(30,20,10,0.6)"; s.lineWidth = 1.4;
      for (var jr = 1; jr <= 3; jr++) {
        s.beginPath(); s.ellipse(-130, 0, jr * 3, jr * 5.4, 0, 0, 7); s.stroke();
      }
    });
  }

  function rotsSprite(i) {
    var r = rnd(300 + i * 23);
    return sprite(120, 96, function () {
      s.translate(60, 84);
      s.fillStyle = "rgba(24,38,14,0.28)";
      s.beginPath(); s.ellipse(6, 2, 42, 12, 0, 0, 7); s.fill();
      var rg = s.createLinearGradient(-20, -60, 24, 0);
      rg.addColorStop(0, "#b3b6bd"); rg.addColorStop(0.5, "#8d8f96"); rg.addColorStop(1, "#6d6f77");
      s.fillStyle = rg;
      s.beginPath();
      s.moveTo(-38, 4); s.quadraticCurveTo(-42, -22, -22, -38);
      s.quadraticCurveTo(-2, -54, 22, -40); s.quadraticCurveTo(40, -28, 34, 4);
      s.closePath(); s.fill();
      // lichte vlakken en spikkels
      s.fillStyle = "rgba(255,255,255,0.22)";
      s.beginPath();
      s.moveTo(-24, -6); s.quadraticCurveTo(-26, -26, -8, -34);
      s.quadraticCurveTo(8, -40, 14, -20); s.closePath(); s.fill();
      s.fillStyle = "rgba(70,72,80,0.35)";
      for (var sp = 0; sp < 16; sp++) {
        s.beginPath(); s.arc(tussen(r, -28, 26), tussen(r, -34, -2), tussen(r, 1, 2.4), 0, 7); s.fill();
      }
      // mos op de noordkant
      s.fillStyle = "rgba(88,124,54,0.8)";
      s.beginPath(); s.ellipse(-14, -30, 16, 8, 0.4, 0, 7); s.fill();
      s.beginPath(); s.ellipse(6, -38, 11, 6, 0.2, 0, 7); s.fill();
      s.fillStyle = "rgba(150,186,94,0.6)";
      s.beginPath(); s.ellipse(-16, -32, 9, 4, 0.4, 0, 7); s.fill();
    });
  }

  function varenSprite(i) {
    var r = rnd(500 + i * 13);
    return sprite(70, 52, function () {
      s.translate(35, 48);
      s.strokeStyle = "#3d7a34"; s.lineWidth = 1.8; s.lineCap = "round";
      for (var k = 0; k < 9; k++) {
        var a = -Math.PI / 2 + (k - 4) * 0.3;
        var lx = Math.cos(a) * 22, ly = Math.sin(a) * 22;
        s.beginPath(); s.moveTo(0, 2); s.quadraticCurveTo(lx * 0.6, ly * 0.6 - 5, lx, ly); s.stroke();
        s.fillStyle = "rgba(96,150,62,0.6)";
        s.beginPath(); s.ellipse(lx * 0.68, ly * 0.68, tussen(r, 2.6, 3.6), 1.6, a, 0, 7); s.fill();
      }
      s.fillStyle = "rgba(150,190,96,0.5)";
      s.beginPath(); s.ellipse(-6, -14, 5, 2.6, -0.7, 0, 7); s.fill();
    });
  }

  function padSprite(i) {
    var rood = i % 2 === 0;
    return sprite(34, 38, function () {
      s.translate(17, 34);
      s.fillStyle = "rgba(24,38,14,0.24)";
      s.beginPath(); s.ellipse(1, 1, 9, 3.4, 0, 0, 7); s.fill();
      var st = s.createLinearGradient(-3, 0, 3, 0);
      st.addColorStop(0, "#fffaf0"); st.addColorStop(1, "#ded6c4");
      s.fillStyle = st;
      s.beginPath(); s.moveTo(-3, 0); s.quadraticCurveTo(-3.4, -9, -2.6, -13);
      s.lineTo(2.6, -13); s.quadraticCurveTo(3.4, -9, 3, 0); s.closePath(); s.fill();
      var hg = s.createLinearGradient(-8, -22, 8, -10);
      hg.addColorStop(0, rood ? "#e35b45" : "#e0ab63"); hg.addColorStop(1, rood ? "#a7301f" : "#b07c3c");
      s.fillStyle = hg;
      s.beginPath(); s.moveTo(-10, -13); s.quadraticCurveTo(-9, -25, 0, -25);
      s.quadraticCurveTo(9, -25, 10, -13); s.closePath(); s.fill();
      s.fillStyle = "rgba(255,255,255,0.8)";
      stip(-3.6, -18, 1.6, "rgba(255,255,255,0.85)");
      stip(3.2, -17, 1.2, "rgba(255,255,255,0.7)");
      stip(0.4, -21.5, 1.1, "rgba(255,255,255,0.6)");
    });
  }

  function bloemSprite(i) {
    var kleuren = ["#f7d54e", "#f28bb6", "#c58cf0", "#ffffff"];
    var kleur = kleuren[i % 4];
    return sprite(24, 28, function () {
      s.translate(12, 26);
      s.strokeStyle = "rgba(74,124,52,0.9)"; s.lineWidth = 1.4;
      s.beginPath(); s.moveTo(0, 0); s.quadraticCurveTo(2, -4, 0, -8); s.stroke();
      s.fillStyle = "rgba(96,150,62,0.85)";
      s.beginPath(); s.ellipse(-3, -3, 3, 1.6, -0.5, 0, 7); s.fill();
      for (var k = 0; k < 5; k++) {
        var a = k / 5 * Math.PI * 2 + i * 0.4;
        stip(Math.cos(a) * 3.4, -9 + Math.sin(a) * 3.4, 2.4, kleur);
      }
      stip(0, -9, 1.8, "#e8a92a");
    });
  }

  function bosjeSprite(i) {
    var metBes = i % 2 === 0;
    return sprite(84, 60, function () {
      s.translate(42, 56);
      s.fillStyle = "rgba(24,38,14,0.24)";
      s.beginPath(); s.ellipse(2, 1, 30, 8, 0, 0, 7); s.fill();
      var groen = ["#2f6127", "#3b7031", "#498239"];
      for (var k = 0; k < 5; k++) {
        var bx = [-20, -9, 4, 15, 0][k], by = [-10, -18, -12, -8, -24][k], br = [14, 15, 13, 12, 14][k];
        s.fillStyle = groen[k % 3];
        s.beginPath();
        for (var t = 0; t <= 10; t++) {
          var a = t / 10 * Math.PI * 2;
          var rr = br * (0.8 + 0.26 * Math.sin(t * 2.1 + k));
          var xx = bx + Math.cos(a) * rr, yy = by + Math.sin(a) * rr * 0.8;
          if (t === 0) s.moveTo(xx, yy); else s.lineTo(xx, yy);
        }
        s.closePath(); s.fill();
      }
      s.fillStyle = "rgba(150,190,96,0.42)";
      s.beginPath(); s.ellipse(-12, -26, 12, 5, -0.4, 0, 7); s.fill();
      if (metBes) {
        stip(-8, -20, 2, "#c8402f"); stip(4, -24, 2, "#c8402f"); stip(10, -12, 2, "#c8402f");
      }
    });
  }

  function tekenBoom(d) {
    s.drawImage(d.spr, d.x - BOOMX * d.g, d.y - BOOMY * d.g, BOOMB * d.g, BOOMH * d.g);
  }
  function tekenStrunk(d) {
    s.save(); s.translate(d.x, d.y); s.rotate(d.a);
    s.drawImage(d.spr, -d.spr.width / 2, -d.spr.height + 14);
    s.restore();
  }
  function tekenRots(d) {
    s.drawImage(d.spr, d.x - d.spr.width * d.g / 2, d.y - d.spr.height * d.g + 8 * d.g,
      d.spr.width * d.g, d.spr.height * d.g);
  }
  function tekenKlein(d) {
    s.drawImage(d.spr, d.x - d.spr.width * d.g / 2, d.y - d.spr.height * d.g + 2,
      d.spr.width * d.g, d.spr.height * d.g);
  }

  // ---------------------------------------------------------------- Tammi
  // Tammi van de zijkant gezien (zo leest ze als een hond). Ze kijkt naar links
  // of naar rechts; bij stilstaan blijft ze de laatst gekozen kant op kijken.
  function tekenTammi() {
    var t = T.tammi;
    var loop = t.loop;
    var kijk = t.kijk || 1;
    var stap = t.vaart > 6 ? 1 : 0;
    var loopf = stap ? loop : 0;
    var M = DB < 620 ? 1.05 : 1.3;          // op een klein doek iets kleinere hond

    s.save();
    s.translate(t.x, t.y);
    s.fillStyle = "rgba(25,45,15,0.28)";
    s.beginPath(); s.ellipse(0, 1, 31 * M, 9 * M, 0, 0, 7); s.fill();
    s.scale(kijk * M, M);
    tekenHondLijf(loopf, stap, t.snuffel);
    s.restore();

    // snuffelwolkjes bij de snuit
    if (t.snuffel) {
      var nx = t.x + kijk * 44 * M, ny = t.y - 28 * M;
      for (var w = 0; w < 3; w++) {
        var f = (loop * 0.6 + w * 0.33) % 1;
        s.globalAlpha = (1 - f) * 0.6;
        stip(nx + kijk * f * 20 * M + (w - 1) * 4, ny - f * 8 * M, (2.4 + f * 3.2) * M, "#eaf4ff");
        s.globalAlpha = 1;
      }
    }
  }

  // Het lijf van Tammi, los tekenbaar zodat het startscherm hetzelfde dier toont.
  // Getekend met de neus naar rechts; de aanroeper draait of spiegelt zelf.
  function tekenHondLijf(loopf, stap, snuffel) {
    var GOUD = "#e3a25c", GOUD_D = "#cd8640", GOUD_L = "#f2c28c", CREME = "#fdf6ea";

    // staart: pluim met een witte punt
    var kwispel = Math.sin(loopf * 1.2) * (stap ? 0.5 : 0.28);
    s.save();
    s.translate(-21, -24); s.rotate(-2.3 + kwispel);
    var tg = s.createLinearGradient(0, 0, 0, -30);
    tg.addColorStop(0, GOUD_D); tg.addColorStop(0.55, GOUD); tg.addColorStop(1, CREME);
    s.fillStyle = tg;
    s.beginPath();
    s.moveTo(-5, 0);
    s.quadraticCurveTo(-10, -14, -3, -26);
    s.quadraticCurveTo(1, -31, 5, -26);
    s.quadraticCurveTo(10, -14, 5, 0);
    s.closePath(); s.fill();
    s.strokeStyle = "rgba(255,240,220,0.7)"; s.lineWidth = 1.2; s.lineCap = "round";
    for (var q = 0; q < 4; q++) {
      s.beginPath(); s.moveTo(-3 + q * 2.2, -6 - q * 4);
      s.quadraticCurveTo(-6.5 + q * 2.4, -12 - q * 4, -3 + q * 2.2, -18 - q * 4); s.stroke();
    }
    s.restore();

    // vier poten: de voorpoten zijn wit, de achterpoten goud met witte voetjes
    var poten = [[13, Math.PI], [7, 0], [-11, 0], [-17, Math.PI]];
    for (var p = 0; p < 4; p++) {
      var ph = stap ? Math.sin(loopf * 1.6 + poten[p][1]) * 3.5 : 0;
      var px = poten[p][0] + ph;
      var voor = p < 2;
      s.fillStyle = voor ? CREME : GOUD_L;
      rond(px, -6, 4.6, 7.5, 4); s.fill();
      s.fillStyle = voor ? "#f2e8d6" : "#e7b075";
      rond(px + 0.6, -3, 3.7, 3, 3); s.fill();
      s.strokeStyle = "rgba(170,140,100,0.45)"; s.lineWidth = 0.9;
      s.beginPath(); s.moveTo(px - 2.4, -8.4); s.quadraticCurveTo(px, -9.8, px + 2.4, -8.4); s.stroke();
    }

    // lijf: goudbruin met een dikke witte bef
    var lg = s.createRadialGradient(-2, -26, 4, -1, -18, 32);
    lg.addColorStop(0, GOUD_L); lg.addColorStop(0.5, GOUD); lg.addColorStop(1, GOUD_D);
    s.fillStyle = lg;
    s.beginPath(); s.ellipse(0, -19, 23, 13.5, 0, 0, 7); s.fill();
    s.strokeStyle = "rgba(140,90,40,0.35)"; s.lineWidth = 1.4;
    s.beginPath(); s.ellipse(0, -19, 23, 13.5, 0, 0, 7); s.stroke();
    s.strokeStyle = "rgba(255,240,210,0.5)"; s.lineWidth = 2.6; s.lineCap = "round";
    s.beginPath(); s.moveTo(-19, -25); s.quadraticCurveTo(-6, -33, 11, -29); s.stroke();

    // witte bef en borst
    s.fillStyle = CREME;
    s.beginPath();
    s.moveTo(7, -31);
    s.quadraticCurveTo(20, -27, 21, -15);
    s.quadraticCurveTo(20, -3, 8, -4);
    s.quadraticCurveTo(1, -12, 3, -25);
    s.closePath(); s.fill();
    s.strokeStyle = "rgba(205,185,155,0.6)"; s.lineWidth = 1.1; s.lineCap = "round";
    for (var b2 = 0; b2 < 6; b2++) {
      s.beginPath();
      s.moveTo(9 + b2 * 1.6, -27 + b2 * 1.1);
      s.quadraticCurveTo(18 + b2 * 0.5, -21 + b2 * 1.3, 16 + b2 * 0.7, -8 + b2 * 0.5);
      s.stroke();
    }

    // vachtplukken op de rug
    s.strokeStyle = "rgba(255,232,196,0.45)"; s.lineWidth = 1.5; s.lineCap = "round";
    for (var v = 0; v < 5; v++) {
      var vx = -17 + v * 7;
      s.beginPath(); s.moveTo(vx, -28.5 + 1.2 * Math.sin(v * 1.3));
      s.quadraticCurveTo(vx + 4, -32.4, vx + 8, -30.6); s.stroke();
    }
    s.strokeStyle = "rgba(160,105,50,0.35)"; s.lineWidth = 1.2;
    for (var v2 = 0; v2 < 6; v2++) {
      var wx = -17 + v2 * 5.4;
      s.beginPath(); s.moveTo(wx, -8); s.quadraticCurveTo(wx + 1, -3, wx + 3, -1.5); s.stroke();
    }

    // kop
    var kg = s.createRadialGradient(22, -36, 3, 24, -31, 18);
    kg.addColorStop(0, GOUD_L); kg.addColorStop(1, GOUD_D);
    s.fillStyle = kg;
    s.beginPath(); s.arc(23, -31, 12, 0, 7); s.fill();
    s.strokeStyle = "rgba(140,90,40,0.3)"; s.lineWidth = 1.3;
    s.beginPath(); s.arc(23, -31, 12, 0, 7); s.stroke();
    // de witte bles over het voorhoofd naar de snuit
    s.fillStyle = CREME;
    s.beginPath();
    s.moveTo(27, -42.5);
    s.quadraticCurveTo(35, -40, 40, -34);
    s.quadraticCurveTo(35, -30, 26, -32.5);
    s.quadraticCurveTo(24.5, -38, 27, -42.5);
    s.closePath(); s.fill();

    // oor: lange golvende lap langs de kop
    var flap = stap ? Math.sin(loopf * 1.6) * 2.2 : 0;
    var og = s.createLinearGradient(0, -46, 0, -18);
    og.addColorStop(0, "#dd9a52"); og.addColorStop(1, "#c37c38");
    s.fillStyle = og;
    s.beginPath();
    s.moveTo(20, -43);
    s.quadraticCurveTo(9, -40, 7.5, -30 + flap);
    s.quadraticCurveTo(7, -23 + flap, 12, -19 + flap);
    s.quadraticCurveTo(15.5, -25 + flap, 17, -31);
    s.quadraticCurveTo(18.5, -39, 22.5, -41);
    s.closePath(); s.fill();
    s.strokeStyle = "rgba(255,225,185,0.65)"; s.lineWidth = 1.3; s.lineCap = "round";
    for (var e2 = 0; e2 < 5; e2++) {
      s.beginPath();
      s.moveTo(19 - e2 * 1.5, -40 + e2 * 1.4);
      s.quadraticCurveTo(10 - e2 * 0.3, -33 + e2 * 2.2, 12.5 - e2 * 0.1, -22 + e2 * 0.7 + flap);
      s.stroke();
    }

    // snuit, neus, bek en snorharen
    s.fillStyle = CREME;
    s.beginPath(); s.ellipse(35, -28, 10, 7.5, 0, 0, 7); s.fill();
    s.strokeStyle = "rgba(200,175,140,0.5)"; s.lineWidth = 1.1;
    s.beginPath(); s.ellipse(35, -28, 10, 7.5, 0, 0, 7); s.stroke();
    stip(41.5, -30.5, 3.4, "#2e2622");
    stip(40.5, -31.7, 1.2, "rgba(255,255,255,0.7)");
    s.strokeStyle = "rgba(120,80,50,0.55)"; s.lineWidth = 1.1;
    s.beginPath(); s.moveTo(39.5, -27.5); s.quadraticCurveTo(36, -24.6, 31.5, -25.6); s.stroke();
    s.strokeStyle = "rgba(120,90,60,0.4)"; s.lineWidth = 0.8;
    for (var sn = -1; sn <= 1; sn++) {
      s.beginPath(); s.moveTo(38, -26 + sn * 1.4);
      s.quadraticCurveTo(43, -25 + sn * 2.6, 46, -24.4 + sn * 3.3); s.stroke();
    }

    // groot, glanzend oog met wenkbrauwplukje
    s.fillStyle = "#2b2119";
    s.beginPath(); s.ellipse(28, -35, 3.1, 3.6, 0, 0, 7); s.fill();
    stip(26.9, -36.7, 1.3, "rgba(255,255,255,0.95)");
    stip(29.3, -33.9, 0.7, "rgba(255,255,255,0.5)");
    s.strokeStyle = "rgba(150,95,45,0.8)"; s.lineWidth = 1.7; s.lineCap = "round";
    s.beginPath(); s.moveTo(24.5, -40); s.quadraticCurveTo(27.5, -41.7, 30.5, -40.2); s.stroke();

    // tong bij het rennen of snuffelen
    if (stap || snuffel) {
      s.fillStyle = "#e46a7e";
      s.beginPath(); s.ellipse(38, -23, 2.6, 4.2, 0.2, 0, 7); s.fill();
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

  // Mayra: het meisje uit de paddestoelenkring. Ze staat rustig te wachten en
  // zwaait even als Tammi langskomt.
  // Mayra, naar het voorbeeld: lang steil blond haar, blauwe ogen, een groene
  // gebreide trui onder een open donkerblauw fleecejasje, een wijdere spijkerbroek
  // en lichte schoenen. Ze staat rustig rechtop met haar armen langs het lijf.
  function tekenMeisje(m) {
    s.save();
    s.translate(m.x, m.y);
    s.fillStyle = "rgba(25,45,20,0.24)";
    s.beginPath(); s.ellipse(0, 0, 28, 9, 0, 0, 7); s.fill();

    s.save();
    s.translate(Math.sin(T.tijd * 2.2) * 1.1, 0);

    // ---- benen: spijkerbroek die naar onderen uitwaaiert
    var jeans = s.createLinearGradient(-18, 0, 18, 0);
    jeans.addColorStop(0, "#3c5f8e"); jeans.addColorStop(0.45, "#527aa9"); jeans.addColorStop(1, "#345682");
    s.fillStyle = jeans;
    s.beginPath();
    s.moveTo(-13, -78);
    s.quadraticCurveTo(-15, -56, -12, -42);
    s.quadraticCurveTo(-16, -28, -17, -15);
    s.lineTo(-4, -15);
    s.quadraticCurveTo(-6, -30, -4, -44);
    s.quadraticCurveTo(-3, -60, -2, -78);
    s.closePath(); s.fill();
    s.beginPath();
    s.moveTo(2, -78);
    s.quadraticCurveTo(3, -60, 4, -44);
    s.quadraticCurveTo(6, -30, 4, -15);
    s.lineTo(17, -15);
    s.quadraticCurveTo(16, -28, 12, -42);
    s.quadraticCurveTo(15, -56, 13, -78);
    s.closePath(); s.fill();
    s.strokeStyle = "rgba(28,48,80,0.5)"; s.lineWidth = 1.1; s.lineCap = "round";
    s.beginPath(); s.moveTo(-16, -18); s.lineTo(-5, -18); s.stroke();
    s.beginPath(); s.moveTo(5, -18); s.lineTo(16, -18); s.stroke();
    s.beginPath(); s.moveTo(-2, -78); s.quadraticCurveTo(-2.5, -68, -3, -58); s.stroke();
    s.beginPath(); s.moveTo(2, -78); s.quadraticCurveTo(2.5, -68, 3, -58); s.stroke();

    // ---- lichte gymschoenen
    s.fillStyle = "#e6e1d6";
    rond(-10, -8, 12, 6.5, 5); s.fill();
    rond(10, -8, 12, 6.5, 5); s.fill();
    s.fillStyle = "#c9c2b2";
    rond(-10, -3, 12.5, 2.6, 3); s.fill();
    rond(10, -3, 12.5, 2.6, 3); s.fill();
    s.fillStyle = "rgba(255,255,255,0.75)";
    rond(-10, -11.5, 9, 2.4, 3); s.fill();
    rond(10, -11.5, 9, 2.4, 3); s.fill();

    // ---- groene gebreide trui, zichtbaar tussen het open jasje
    var gt = s.createLinearGradient(-12, 0, 12, 0);
    gt.addColorStop(0, "#5d6e3f"); gt.addColorStop(0.5, "#7d8f52"); gt.addColorStop(1, "#586939");
    s.fillStyle = gt;
    s.beginPath();
    s.moveTo(-12, -121); s.lineTo(12, -121);
    s.quadraticCurveTo(11, -96, 10, -78);
    s.lineTo(-10, -78);
    s.quadraticCurveTo(-11, -96, -12, -121);
    s.closePath(); s.fill();
    s.strokeStyle = "rgba(46,56,30,0.32)"; s.lineWidth = 1;
    for (var r2 = 0; r2 < 7; r2++) {
      s.beginPath(); s.moveTo(-9 + r2 * 3, -119); s.lineTo(-8.4 + r2 * 3, -80); s.stroke();
    }

    // ---- donkerblauw fleecejasje, open aan de voorkant
    var jg = s.createLinearGradient(-24, 0, 24, 0);
    jg.addColorStop(0, "#1b2440"); jg.addColorStop(0.5, "#2b3659"); jg.addColorStop(1, "#182038");
    s.fillStyle = jg;
    s.beginPath();
    s.moveTo(-13, -123);
    s.quadraticCurveTo(-25, -116, -24, -95);
    s.quadraticCurveTo(-23, -80, -21, -76);
    s.lineTo(-7, -77);
    s.lineTo(-8, -121);
    s.closePath(); s.fill();
    s.beginPath();
    s.moveTo(13, -123);
    s.quadraticCurveTo(25, -116, 24, -95);
    s.quadraticCurveTo(23, -80, 21, -76);
    s.lineTo(7, -77);
    s.lineTo(8, -121);
    s.closePath(); s.fill();
    // donzige rand langs de buitenkant
    s.strokeStyle = "#46547a"; s.lineWidth = 1.5; s.lineCap = "round";
    var kant;
    for (kant = 0; kant < 2; kant++) {
      for (var f2 = 0; f2 < 20; f2++) {
        var fa2 = kant === 0 ? Math.PI * (0.52 + f2 / 19 * 0.96) : Math.PI * (-0.48 + f2 / 19 * 0.96);
        var fx2 = Math.cos(fa2) * 22, fy2 = -99 + Math.sin(fa2) * 24;
        s.beginPath(); s.moveTo(fx2, fy2);
        s.lineTo(fx2 * 1.07, fy2 + (Math.sin(fa2) > 0 ? 1.2 : -1.2)); s.stroke();
      }
    }
    // rits langs de binnenranden
    s.strokeStyle = "#727ea0"; s.lineWidth = 1.5;
    s.beginPath(); s.moveTo(-6.5, -119); s.lineTo(-6, -78); s.stroke();
    s.beginPath(); s.moveTo(6.5, -119); s.lineTo(6, -78); s.stroke();
    // kraag
    s.fillStyle = "#38446c";
    s.beginPath();
    s.moveTo(-12, -125); s.quadraticCurveTo(0, -114, 12, -125);
    s.quadraticCurveTo(0, -130, -12, -125);
    s.closePath(); s.fill();

    // ---- onderarmen en handen, onder de mouwen vandaan
    s.fillStyle = "#f4d0b2";
    rond(-20, -78, 4.4, 9, 4); s.fill();
    rond(20, -78, 4.4, 9, 4); s.fill();
    stip(-20, -70, 5.4, "#f4d0b2");
    stip(20, -70, 5.4, "#f4d0b2");
    s.strokeStyle = "rgba(196,146,114,0.55)"; s.lineWidth = 1.1; s.lineCap = "round";
    for (var hg = -1; hg <= 1; hg++) {
      s.beginPath(); s.moveTo(-20 + hg * 1.6, -76);
      s.quadraticCurveTo(-20.6 + hg * 1.6, -71, -20 + hg * 1.6, -67.5); s.stroke();
      s.beginPath(); s.moveTo(20 + hg * 1.6, -76);
      s.quadraticCurveTo(20.6 + hg * 1.6, -71, 20 + hg * 1.6, -67.5); s.stroke();
    }

    // ---- hals en hoofd
    s.fillStyle = "#eec6a4";
    rond(0, -124, 6, 7, 4); s.fill();
    s.fillStyle = "#f7d9bd";
    s.beginPath(); s.arc(0, -138, 15.5, 0, 7); s.fill();

    // ---- lang steil haar met een scheiding in het midden
    s.fillStyle = "#dcb85f";
    s.beginPath();
    s.moveTo(-15, -140);
    s.quadraticCurveTo(-24, -120, -21, -96);
    s.quadraticCurveTo(-20, -86, -17, -80);
    s.lineTo(-8, -84);
    s.quadraticCurveTo(-15, -102, -13, -130);
    s.closePath(); s.fill();
    s.beginPath();
    s.moveTo(15, -140);
    s.quadraticCurveTo(24, -120, 21, -96);
    s.quadraticCurveTo(20, -86, 17, -80);
    s.lineTo(8, -84);
    s.quadraticCurveTo(15, -102, 13, -130);
    s.closePath(); s.fill();
    s.fillStyle = "#eac97a";
    s.beginPath();
    s.moveTo(-16, -137);
    s.quadraticCurveTo(-17, -155, 0, -155);
    s.quadraticCurveTo(17, -155, 16, -137);
    s.quadraticCurveTo(12, -146, 0, -147);
    s.quadraticCurveTo(-12, -146, -16, -137);
    s.closePath(); s.fill();
    s.strokeStyle = "rgba(188,152,78,0.8)"; s.lineWidth = 1.2;
    s.beginPath(); s.moveTo(0, -154.5); s.lineTo(0, -146.5); s.stroke();
    s.strokeStyle = "rgba(255,240,190,0.7)"; s.lineWidth = 2.6; s.lineCap = "round";
    s.beginPath(); s.moveTo(-11, -149); s.quadraticCurveTo(-2, -155, 8, -150); s.stroke();
    // lokken die recht voor de schouders langs vallen
    s.fillStyle = "#e6c169";
    s.beginPath();
    s.moveTo(-14, -138); s.quadraticCurveTo(-19, -120, -18, -100);
    s.quadraticCurveTo(-17, -88, -15, -82);
    s.lineTo(-9, -84);
    s.quadraticCurveTo(-12, -98, -11, -118);
    s.quadraticCurveTo(-11, -130, -9, -137);
    s.closePath(); s.fill();
    s.beginPath();
    s.moveTo(14, -138); s.quadraticCurveTo(19, -120, 18, -100);
    s.quadraticCurveTo(17, -88, 15, -82);
    s.lineTo(9, -84);
    s.quadraticCurveTo(12, -98, 11, -118);
    s.quadraticCurveTo(11, -130, 9, -137);
    s.closePath(); s.fill();

    // ---- gezicht
    s.fillStyle = "#ffffff";
    s.beginPath(); s.ellipse(-5.6, -139, 3.2, 3.8, 0, 0, 7); s.fill();
    s.beginPath(); s.ellipse(5.6, -139, 3.2, 3.8, 0, 0, 7); s.fill();
    s.fillStyle = "#4a86ad";
    s.beginPath(); s.arc(-5.4, -138.6, 2.5, 0, 7); s.fill();
    s.beginPath(); s.arc(5.8, -138.6, 2.5, 0, 7); s.fill();
    stip(-5.2, -138.6, 1.35, "#1c2733");
    stip(6, -138.6, 1.35, "#1c2733");
    stip(-6.2, -139.6, 0.85, "rgba(255,255,255,0.95)");
    stip(5.0, -139.6, 0.85, "rgba(255,255,255,0.95)");
    s.strokeStyle = "#3a3128"; s.lineWidth = 1.3; s.lineCap = "round";
    s.beginPath(); s.arc(-5.4, -139.2, 3.4, Math.PI * 1.08, Math.PI * 1.92); s.stroke();
    s.beginPath(); s.arc(5.8, -139.2, 3.4, Math.PI * 1.08, Math.PI * 1.92); s.stroke();
    s.strokeStyle = "#bb9155"; s.lineWidth = 1.5;
    s.beginPath(); s.moveTo(-8.6, -145); s.quadraticCurveTo(-5.6, -146.8, -2.8, -145.4); s.stroke();
    s.beginPath(); s.moveTo(8.6, -145); s.quadraticCurveTo(5.8, -146.8, 3.0, -145.4); s.stroke();
    stip(-9, -133.6, 3, "rgba(238,150,140,0.32)");
    stip(9, -133.6, 3, "rgba(238,150,140,0.32)");
    s.strokeStyle = "rgba(202,154,120,0.75)"; s.lineWidth = 1.1;
    s.beginPath(); s.moveTo(0.4, -136.6); s.quadraticCurveTo(1.6, -134.6, 0.2, -134.2); s.stroke();
    // glimlach met een strook tanden
    s.fillStyle = "#8e3f52";
    s.beginPath();
    s.moveTo(-3.6, -131.6);
    s.quadraticCurveTo(0.4, -126.2, 4.4, -131.6);
    s.quadraticCurveTo(0.4, -129.4, -3.6, -131.6);
    s.closePath(); s.fill();
    s.fillStyle = "#ffffff";
    s.beginPath();
    s.moveTo(-3.4, -131.5);
    s.quadraticCurveTo(0.4, -129.3, 4.2, -131.5);
    s.quadraticCurveTo(0.4, -130.2, -3.4, -131.5);
    s.closePath(); s.fill();

    s.restore();

    // naamkaartje en praatwolkje
    s.fillStyle = "rgba(18,24,16,0.5)";
    rond(0, -176, 31, 12, 8); s.fill();
    tekst("Mayra", 0, -172, 13, "#fff6dc", 700, "center");

    if (m.praat > 0) {
      s.globalAlpha = Math.min(1, m.praat);
      s.fillStyle = "rgba(255,255,246,0.96)";
      rond(42, -216, 94, 22, 11); s.fill();
      s.beginPath();
      s.moveTo(6, -200); s.lineTo(-4, -190); s.lineTo(16, -193); s.closePath(); s.fill();
      tekst("Dag Tammi! Ik wijs je de schatten.", 42, -209, 12, "#2c3a24", 600, "center");
      s.globalAlpha = 1;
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

    // decor, schatten en Tammi op volgorde van diepte. De lijst ligt al klaar; alleen
    // Tammi schuift, dus zij wordt op de juiste plek tussen de rest geschoven. Wat
    // buiten beeld staat slaan we over, zodat ook de grootste missie soepel blijft.
    var tammiGehad = false;
    for (var t2 = 0; t2 < T.lagen.length; t2++) {
      var it = T.lagen[t2];
      if (!tammiGehad && T.tammi.y <= it.y) { tekenTammi(); tammiGehad = true; }
      if (it.meisje) {
        if (it.meisje.x > cx - 160 && it.meisje.x < cx + DB + 160 &&
            it.meisje.y > cy - 200 && it.meisje.y < cy + DH + 120) tekenMeisje(it.meisje);
        continue;
      }
      if (it.d) {
        var D = it.d;
        var gr = (D.g || 1) * 250;
        if (D.x < cx - gr || D.x > cx + DB + gr || D.y < cy - gr || D.y > cy + DH + gr) continue;
        if (D.t === "boom") tekenBoom(D);
        else if (D.t === "strunk") tekenStrunk(D);
        else if (D.t === "rots") tekenRots(D);
        else tekenKlein(D);
      } else {
        var SK = it.schat;
        if (SK.x < cx - 60 || SK.x > cx + DB + 60 || SK.y < cy - 90 || SK.y > cy + DH + 60) continue;
        s.save(); s.translate(SK.x, SK.y);
        s.fillStyle = "rgba(30,50,20,0.2)";
        s.beginPath(); s.ellipse(1, 3, 14, 6, 0, 0, 7); s.fill();
        s.restore();
        tekenSchatVorm(SK.x, SK.y, SK.soort, 1, false);
        if (Math.sin(T.tammi.loop * 2 + SK.wiebel) > 0.05) {
          stip(SK.x - 10, SK.y - 10, 1.6, "rgba(255,255,255,0.65)");
        }
      }
    }
    if (!tammiGehad) tekenTammi();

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

    // zonnebundels die door het bladerdak vallen (zon van linksboven)
    s.save();
    s.globalCompositeOperation = "lighter";
    for (var bnd = 0; bnd < 5; bnd++) {
      var bx2 = ((bnd * 230 + T.tijd * 6) % (DB + 460)) - 300;
      var bg2 = s.createLinearGradient(bx2, 0, bx2 + 150, DH);
      bg2.addColorStop(0, "rgba(255,240,180,0.115)");
      bg2.addColorStop(0.55, "rgba(255,240,180,0.05)");
      bg2.addColorStop(1, "rgba(255,240,180,0)");
      s.fillStyle = bg2;
      s.beginPath();
      s.moveTo(bx2, -10); s.lineTo(bx2 + 80, -10);
      s.lineTo(bx2 + 250, DH + 10); s.lineTo(bx2 + 130, DH + 10);
      s.closePath(); s.fill();
    }
    s.restore();

    // stofjes die in het licht zweven
    for (var dm = 0; dm < T.moten.length; dm++) {
      var MO = T.moten[dm];
      s.globalAlpha = MO.a;
      stip(MO.x, MO.y, MO.r, "#fff8d8");
      s.globalAlpha = 1;
    }

    // warme kleurtoon over het geheel
    s.fillStyle = "rgba(255,198,110,0.055)";
    s.fillRect(0, 0, DB, DH);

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

    // twee vakken bovenin, elk de helft van de breedte, en de schatten op een rij eronder
    var marge = 16, gat = 10;
    var vakB = (DB - 2 * marge - gat) / 2;
    var lx = marge, rx = marge + vakB + gat;
    var klein = vakB < 230;
    s.fillStyle = "rgba(18,24,16,0.55)";
    rond(lx + vakB / 2, 46, vakB / 2, 27, 12); s.fill();
    rond(rx + vakB / 2, 46, vakB / 2, 27, 12); s.fill();
    tekst(m.naam, lx + 10, 40, klein ? 14 : 17, "#f2f6ea", 700);
    tekst("Schat " + T.gedaan + " / " + m.schatten, lx + 10, 62, 13, "#cfe0bd", 500);
    tekst("Tijd " + Math.ceil(T.tijd) + " s", rx + 10, 40, klein ? 14 : 15, "#f2f6ea", 700);
    tekst("Punten " + T.score, rx + 10, 62, 13, "#cfe0bd", 500);

    var maat = Math.min(0.95, (DB - 64) / (m.schatten * 32));
    for (var i = 0; i < m.schatten; i++) {
      var op = i < T.gedaan;
      s.globalAlpha = op ? 1 : 0.3;
      tekenSchatVorm(34 + i * 32 * maat, 86, i % 3, 0.9 * maat, op);
      s.globalAlpha = 1;
    }

    // graafbalk bij het graven
    if (T.tammi.graaf > 0 && T.tammi.graaf < 1) {
      var bx = T.tammi.x, by = T.tammi.y - 56;
      s.save(); s.translate(-Math.max(0, Math.min(T.wereld.b - DB, T.cam.x)) + (T.schud > 0 ? Math.sin(T.schud * 40) * T.schud * 6 : 0),
                 -Math.max(0, Math.min(T.wereld.h - DH, T.cam.y)) + (T.schud > 0 ? Math.cos(T.schud * 33) * T.schud * 6 : 0));
      s.fillStyle = "rgba(0,0,0,0.35)"; rond(bx, by, 26, 6, 6); s.fill();
      s.fillStyle = "#e9c46a"; rond(bx, by, 26 * T.tammi.graaf, 6, 6); s.fill();
      s.restore();
    }

    // hint onderaan (alleen als er ruimte voor is)
    if (DH >= 430) tekstPassend("Pijltjes of WASD lopen  .  Shift snuffelen  .  E graven", DB / 2, DH - 6, 13, "rgba(240,246,232,0.85)", 500, DB - 16);

    // Mayra's aanwijzer: een gouden pijl naar de dichtstbijzijnde schat
    if (T.hint > 0) {
      var dichtb = null, db2 = 1e9;
      for (var hb = 0; hb < T.schatten.length; hb++) {
        if (T.schatten[hb].op) continue;
        var ab = afstand(T.tammi.x, T.tammi.y, T.schatten[hb].x, T.schatten[hb].y);
        if (ab < db2) { db2 = ab; dichtb = T.schatten[hb]; }
      }
      if (dichtb) {
        s.globalAlpha = Math.min(1, T.hint / 2);
        s.save();
        s.translate(DB / 2, 136);
        s.rotate(Math.atan2(dichtb.y - T.tammi.y, dichtb.x - T.tammi.x));
        s.fillStyle = "#ffd166";
        s.beginPath(); s.moveTo(15, 0); s.lineTo(-9, -9); s.lineTo(-9, 9); s.closePath(); s.fill();
        s.strokeStyle = "rgba(90,60,10,0.6)"; s.lineWidth = 1.4; s.stroke();
        s.restore();
        tekst("Mayra wijst: " + Math.round(db2 / 10) + " stappen", DB / 2, 162, 13, "#fff6dc", 700, "center");
        s.globalAlpha = 1;
      }
    }

    // knoppen voor de telefoon
    tekenKnoppen();
  }

  var KR = DH < 440 ? 32 : 42;                 // knoppen kleiner op een kort doek
  var knopSnuffel = { x: DB - 16 - KR, y: DH - 16 - KR, r: KR };
  var knopGraaf = { x: Math.round(DB - 30 - KR * 3.1), y: Math.round(DH - 16 - KR * 0.86), r: Math.round(KR * 0.84) };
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
        // geurspoortjes die van de neus af waaien
        for (var g2 = -1; g2 <= 1; g2++) {
          s.beginPath();
          s.moveTo(k.x - 4, k.y - 12 + g2 * 3);
          s.quadraticCurveTo(k.x + 2, k.y - 15 + g2 * 3, k.x + 7, k.y - 12 + g2 * 3);
          s.stroke();
        }
        stip(k.x - 6, k.y - 5, 2.2, "#fff");
      } else {
        // schepje
        s.beginPath(); s.moveTo(k.x, k.y - 19); s.lineTo(k.x, k.y - 6); s.stroke();
        s.beginPath(); s.moveTo(k.x - 6, k.y - 5); s.lineTo(k.x + 6, k.y - 5); s.stroke();
        s.beginPath(); s.moveTo(k.x - 5, k.y - 19); s.lineTo(k.x + 5, k.y - 19); s.stroke();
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

  // Op het startscherm kies je zelf een missie: met de pijltjes, of met een tik op
  // de balk. Alles wat je verder op het scherm aantikt begint meteen. De indeling
  // schuift mee met de hoogte van het doek, zodat alles ook op een telefoon past.
  function kiesHoogte() { return Math.round(DH * 0.62); }

  function tekenStart() {
    var bg = s.createLinearGradient(0, 0, 0, DH);
    bg.addColorStop(0, "#eaf6e2"); bg.addColorStop(1, "#cfe6c3");
    s.fillStyle = bg; s.fillRect(0, 0, DB, DH);
    for (var i = 0; i < 9; i++) {
      var x = 60 + i * 110, yy = DH - 30 - (i % 3) * 30;
      s.fillStyle = "rgba(60,110,60," + (0.06 + (i % 3) * 0.03) + ")";
      s.beginPath(); s.arc(x, yy, 90, Math.PI, 0); s.fill();
    }

    var m = MISSIES[T.gekozen];
    var titelY = Math.round(DH * 0.14);
    var ondY = titelY + 26;
    var kiesY = kiesHoogte();
    var beginY = Math.min(kiesY + 112, DH - 40);

    // groot portret van Tammi, precies passend tussen de tekst en de keuzebalk
    var bandBoven = ondY + 10, bandOnder = kiesY - 42;
    var bandH = Math.max(60, bandOnder - bandBoven);
    var pm = Math.max(0.8, Math.min(2.3, bandH / 70));
    s.save();
    s.translate(DB / 2, Math.round(bandBoven + 52 * pm + (bandH - 56 * pm) / 2));
    s.scale(pm, pm);
    s.fillStyle = "rgba(35,55,25,0.16)";
    s.beginPath(); s.ellipse(2, 3, 34, 11, 0, 0, 7); s.fill();
    tekenHondLijf(0, 0, false);
    s.restore();

    tekstPassend("Tammi op missie", DB / 2, titelY, Math.min(52, DH * 0.09), "#20401f", 800, DB - 20);
    tekstPassend("Snuffel, graaf en vind alle schatten voordat de tijd om is", DB / 2, ondY, 15, "#3c5a37", 500, DB - 24);

    // missiekeuze
    var halfB = Math.min(DB / 2 - 14, 190);
    s.fillStyle = "rgba(255,255,255,0.82)";
    rond(DB / 2, kiesY, halfB, 30, 14); s.fill();
    tekst("<", DB / 2 - halfB + 20, kiesY + 9, 26, "#2e6b2a", 800, "center");
    tekst(">", DB / 2 + halfB - 20, kiesY + 9, 26, "#2e6b2a", 800, "center");
    tekst("Missie " + (T.gekozen + 1) + " van " + MISSIES.length, DB / 2, kiesY - 10, 13, "#5a7755", 600, "center");
    tekstPassend(m.naam, DB / 2, kiesY + 17, Math.min(21, DB / 18), "#20401f", 800, halfB * 2 - 60);
    tekst(m.schatten + " schatten  .  " + m.tijd + " seconden", DB / 2, kiesY + 44, 13, "#4c6a47", 500, "center");
    if (m.mayra && kiesY + 64 < beginY - 16) {
      tekst("Mayra loopt hier rond - zoek haar op!", DB / 2, kiesY + 64, 12.5, "#8a6a12", 700, "center");
    }
    if (kiesY + 84 < beginY - 16) {
      tekst("pijltjes links en rechts kiezen, omhoog en omlaag tien verder", DB / 2, kiesY + 64 + (m.mayra ? 20 : 0), 12, "#6b8567", 500, "center");
    }

    // beginnen
    s.fillStyle = "#2e6b2a";
    rond(DB / 2, beginY, 108, 26, 14); s.fill();
    tekst("Begin", DB / 2, beginY + 8, 20, "#fff", 700, "center");
    if (beginY + 40 < DH - 26) tekst("of druk op de spatiebalk", DB / 2, beginY + 40, 13, "#4c6a47", 500, "center");

    tekstPassend("Pijltjes of WASD: lopen  .  Shift: snuffelen  .  E: graven", DB / 2, DH - 10, 13, "#3c5a37", 500, DB - 16);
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
    var snuffel = !!(toetsen["shift"] || toetsen[" "] || (T.stuur && T.stuur.snuffel));
    var graag = !!(toetsen["e"] || (T.stuur && T.stuur.graaf));
    t.snuffel = snuffel && len < 0.1;

    if (len > 0.1) {
      dx /= len; dy /= len;
      var vaart = 232;
      t.x += dx * vaart * dt;
      t.y += dy * vaart * dt;
      t.hoek = Math.atan2(dy, dx) + Math.PI / 2;
      if (dx > 0.08) t.kijk = 1; else if (dx < -0.08) t.kijk = -1;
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
    // Mayra tegenkomen: ze wijst tien seconden lang de schatten aan
    if (T.meisje && !T.meisje.gehad && afstand(t.x, t.y, T.meisje.x, T.meisje.y) < 64) {
      T.meisje.gehad = true;
      T.meisje.praat = 6;
      T.hint = 10;
      T.score += 50;
      T.tijd += 12;
      T.tint = 1;
      for (var vg = 0; vg < 26; vg++) {
        var va = Math.random() * Math.PI * 2, vs = 40 + Math.random() * 150;
        T.vonken.push({ x: T.meisje.x, y: T.meisje.y - 60, vx: Math.cos(va) * vs, vy: Math.sin(va) * vs - 60,
          r: 1.4 + Math.random() * 1.8, leven: 1, kleur: vg % 3 ? "#ffd166" : "#fff4c2" });
      }
      Speelhal.bezig(T.totaal + T.score);
    }
    if (T.meisje && T.meisje.praat > 0) T.meisje.praat = Math.max(0, T.meisje.praat - dt);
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
    for (i = 0; i < T.moten.length; i++) {
      var MO2 = T.moten[i];
      MO2.x += MO2.vx * dt; MO2.y += MO2.vy * dt;
      if (MO2.y < -6) { MO2.y = DH + 6; MO2.x = Math.random() * DB; }
      if (MO2.x < -6) MO2.x = DB + 6;
      if (MO2.x > DB + 6) MO2.x = -6;
    }
    if (T.hint > 0) T.hint = Math.max(0, T.hint - dt);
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
    if (T.stand === "start") {
      if (Math.abs(p.y - kiesHoogte()) < 34) { kiesStap(p.x < DB / 2 ? -1 : 1); return; }
      begin(); return;
    }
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
    maakMissie(T.gekozen);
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
    missie: function () { return MISSIES[T.mi]; },
    missies: function () { return MISSIES.length; },
    zet: function (n) { T.gekozen = Math.max(0, Math.min(MISSIES.length - 1, n | 0)); }
  };

  laatste = performance.now();
  requestAnimationFrame(stap);
})();
