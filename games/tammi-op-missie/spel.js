// Tammi op missie -- een zoekspel in het bos.
// Alles wordt met paden getekend (geen plaatjes, geen emoji in het doek) en het
// spel werkt zonder internet. Eigen tekenwerk, in het Nederlands.
(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  // De kleurlaag (stijl.js) past niet bij de natuur van dit bos.
  // Door data-eigen-stijl te zetten op #vlak slaat stijl.js dit spel over.
  if (vlak) vlak.setAttribute("data-eigen-stijl", "");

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

  // ---------------------------------------------------------------- beelden
  // Het spel gebruikt beelden in 3D-filmpjesstijl, zoals de voorbeeldfoto's. Ze
  // staan in de map "beelden" naast dit bestand, dus er is geen internet nodig.
  var BEELDEN = {};
  var BEELDNAMEN = [
    "tammi-loop", "tammi-snuffel", "tammi-front", "mayra",
    "boom-loof", "boom-den", "strunk", "rots", "varen", "paddestoel", "bosje", "bloem",
    "schat-bot", "schat-bal", "schat-speelgoed", "bodem",
  ];
  // hoe hoog elk beeld in de wereld hoort te zijn
  var HOOGTE = {
    "boom-loof": 232, "boom-den": 252, "strunk": 64, "rots": 52,
    "varen": 46, "paddestoel": 30, "bosje": 40, "bloem": 26,
  };
  var beeldMap = (function () {
    // Gebruik window.location zodat dit altijd klopt, ook via Cloudflare of
    // andere CDN-wrappers die document.currentScript.src kunnen veranderen.
    var pad = window.location.pathname.replace(/\/?$/, "/");
    return window.location.origin + pad;
  })();
  var teLaden = BEELDNAMEN.length, klaarMetLaden = false;
  var beeldLaadStart = performance.now();
  var beeldenOk = 0, beeldenFout = 0;
  // Bewaar alle Image-objecten zodat Chrome ze niet voortijdig opruimt.
  var beeldObjecten = [];
  function zetKlaar() { klaarMetLaden = true; }
  // Vangnet: na 20 seconden gaan we door, ook als een beeld blijft hangen.
  setTimeout(zetKlaar, 20000);
  (function laad() {
    var vooraf = window.TAMMI_BEELDEN || {};
    var aantalVooraf = Object.keys(vooraf).length;
    for (var i = 0; i < BEELDNAMEN.length; i++) {
      (function (naam) {
        var ext = naam === "bodem" ? "jpg" : "png";
        var dataUri = vooraf[naam];
        var beeld = new Image();
        beeldObjecten.push(beeld);
        var eenmalig = false;
        function beeldKlaar() {
          if (eenmalig) return; eenmalig = true;
          BEELDEN[naam] = beeld; beeldenOk++; teLaden--; if (teLaden <= 0) zetKlaar();
        }
        function beeldFout() {
          if (eenmalig) return; eenmalig = true;
          beeldenFout++; teLaden--; if (teLaden <= 0) zetKlaar();
        }
        beeld.onload = beeldKlaar;
        beeld.onerror = beeldFout;
        if (dataUri) {
          // Zet data-URI om naar Blob-URL — betrouwbaarder in alle browsers
          try {
            var deel = dataUri.split(",");
            var mime = deel[0].split(":")[1].split(";")[0];
            var binStr = atob(deel[1]);
            var arr = new Uint8Array(binStr.length);
            for (var j = 0; j < binStr.length; j++) arr[j] = binStr.charCodeAt(j);
            var blob = new Blob([arr], { type: mime });
            beeld.src = URL.createObjectURL(blob);
          } catch (e) {
            beeld.src = dataUri; // terugval op data-URI als Blob mislukt
          }
        } else {
          beeld.src = beeldMap + "beelden/" + naam + "." + ext;
        }
        if (beeld.complete) {
          if (beeld.naturalWidth > 0) beeldKlaar(); else beeldFout();
        }
      })(BEELDNAMEN[i]);
    }
    window._tammiDebug = { vooraf: aantalVooraf };
  })();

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
        bomen: Math.round(13 + t * 20),
        stronken: Math.round(3 + t * 7),
        schatten: Math.round(5 + t * 10),                // 5 tot 15 schatten
        tijd: Math.round(85 + t * 150),                  // 85 tot 235 seconden
        mayra: true                                         // Mayra loopt altijd mee als vaste metgezel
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

    // decor: bomen, stronken, rotsen, varens, paddenstoelen, bloemen en bosjes
    T.decor = [];
    var dicht = Math.round(m.b * m.h / 26000);      // hoeveel klein grut er staat
    function maat(naam, speling) {
      if (!BEELDEN[naam]) return 1;
      return (HOOGTE[naam] / BEELDEN[naam].height) * tussen(r, 1 - speling, 1 + speling);
    }
    for (var b = 0; b < m.bomen; b++) {
      var soortBoom = r() > 0.45 ? "boom-den" : "boom-loof";
      T.decor.push({ t: "boom", x: tussen(r, 70, m.b - 70), y: tussen(r, 70, m.h - 70),
        g: maat(soortBoom, 0.22), spr: BEELDEN[soortBoom] });
    }
    for (var st = 0; st < m.stronken; st++) {
      T.decor.push({ t: "strunk", x: tussen(r, 90, m.b - 90), y: tussen(r, 90, m.h - 90),
        a: tussen(r, -1, 1), g: maat("strunk", 0.2), spr: BEELDEN["strunk"] });
    }
    for (var ro = 0; ro < Math.round(dicht / 6); ro++) {
      T.decor.push({ t: "rots", x: tussen(r, 60, m.b - 60), y: tussen(r, 60, m.h - 60),
        g: maat("rots", 0.3), spr: BEELDEN["rots"] });
    }
    for (var va = 0; va < dicht; va++) {
      T.decor.push({ t: "varen", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20),
        g: maat("varen", 0.25), spr: BEELDEN["varen"] });
    }
    for (var pa = 0; pa < Math.round(dicht / 3); pa++) {
      T.decor.push({ t: "paddestoel", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20),
        g: maat("paddestoel", 0.3), spr: BEELDEN["paddestoel"] });
    }
    for (var bl = 0; bl < Math.round(dicht / 1.5); bl++) {
      T.decor.push({ t: "bloem", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20),
        g: maat("bloem", 0.3), spr: BEELDEN["bloem"] });
    }
    for (var bo = 0; bo < Math.round(dicht / 2.5); bo++) {
      T.decor.push({ t: "bosje", x: tussen(r, 20, m.b - 20), y: tussen(r, 20, m.h - 20),
        g: maat("bosje", 0.25), spr: BEELDEN["bosje"] });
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
      // Mayra begint pal naast Tammi en loopt de hele missie mee.
      T.meisje = { x: T.tammi.x + 62, y: T.tammi.y + 10, gehad: true, praat: 0 };
      T.hint = 9999; // ze wijst altijd de weg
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
    // Zet data-eigen-stijl zodat ook dit offline canvas door stijl.js wordt overgeslagen.
    c.setAttribute("data-eigen-stijl", "");
    c.width = T.wereld.b; c.height = T.wereld.h;
    var g = c.getContext("2d");
    var bodembeeld = BEELDEN["bodem"];
    if (bodembeeld) {
      // de bosgrond als tegel: hij wordt iets verkleind zodat het gras fijn blijft
      var k = 300 / bodembeeld.width;
      g.save();
      g.translate(-(i * 53 % 300), -(i * 97 % 300));
      g.scale(k, k);
      g.fillStyle = g.createPattern(bodembeeld, "repeat");
      g.fillRect(0, 0, c.width / k + 620, c.height / k + 620);
      g.restore();
    } else {
      g.fillStyle = ["#5d8a3c", "#567f38", "#638f41"][i % 3];
      g.fillRect(0, 0, c.width, c.height);
    }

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
  // De sieraden komen uit de map "beelden": dezelfde stijl als de voorbeeldfoto's.
  // Ze worden met drawImage neergezet, geschaald naar de maat die bij het stuk bos past.
  function schaduw(x, y, b, h, sterkte) {
    s.fillStyle = "rgba(24,40,18," + (sterkte || 0.22) + ")";
    s.beginPath(); s.ellipse(x, y, b, h, 0, 0, 7); s.fill();
  }
  function tekenBoom(d) {
    if (!d.spr) return;
    var b = d.spr.width * d.g, h = d.spr.height * d.g;
    schaduw(d.x + b * 0.06, d.y + 2, b * 0.34, b * 0.1, 0.2);
    s.drawImage(d.spr, d.x - b / 2, d.y - h + 5 * d.g, b, h);
  }
  function tekenStrunk(d) {
    if (!d.spr) return;
    var bb = d.spr.width * d.g, hh = d.spr.height * d.g;
    schaduw(d.x, d.y + 1, bb * 0.42, bb * 0.08, 0.2);
    s.save();
    s.translate(d.x, d.y);
    s.rotate(d.a * 0.2);
    var b = d.spr.width * d.g, h = d.spr.height * d.g;
    s.drawImage(d.spr, -b / 2, -h + 4, b, h);
    s.restore();
  }
  function tekenRots(d) {
    if (!d.spr) return;
    var b = d.spr.width * d.g, h = d.spr.height * d.g;
    schaduw(d.x, d.y + 1, b * 0.46, b * 0.15, 0.2);
    s.drawImage(d.spr, d.x - b / 2, d.y - h + 3, b, h);
  }
  function tekenKlein(d) {
    if (!d.spr) return;
    var b = d.spr.width * d.g, h = d.spr.height * d.g;
    if (h > 30) schaduw(d.x, d.y + 1, b * 0.42, b * 0.13, 0.18);
    s.drawImage(d.spr, d.x - b / 2, d.y - h + 2, b, h);
  }

  // ---------------------------------------------------------------- Tammi
  // Tammi is een echt beeld geworden. Ze loopt naar rechts; het snuffelbeeld kijkt
  // de andere kant op, dus dat wordt gespiegeld als ze naar rechts kijkt.
  var TAMMI_HOOG = 82;                     // hoe hoog Tammi in de wereld is

  function tammiBeeld() {
    return T.tammi.snuffel ? BEELDEN["tammi-snuffel"] : BEELDEN["tammi-loop"];
  }

  function tekenTammi() {
    var t = T.tammi;
    var beeld = tammiBeeld();
    var hoog = TAMMI_HOOG;
    var kijk = t.kijk || 1;
    var loop = t.loop;
    var wip = (t.vaart > 6 ? Math.sin(loop * 1.5) * 1.8 : 0);

    s.save();
    s.translate(t.x, t.y + wip);
    // Schaduw
    s.fillStyle = "rgba(25,45,15,0.26)";
    s.beginPath(); s.ellipse(0, 1, 28, 8, 0, 0, 7); s.fill();

    if (!beeld) {
      // Noodtekening: eenvoudig hondje als de beelden er niet zijn
      var keer2 = kijk;
      if (keer2 < 0) s.scale(-1, 1);
      // lichaam
      s.fillStyle = "#d4a86e"; s.beginPath(); s.ellipse(0, -20, 22, 13, 0, 0, Math.PI * 2); s.fill();
      // hoofd
      s.beginPath(); s.arc(20, -34, 11, 0, Math.PI * 2); s.fill();
      // oor
      s.fillStyle = "#b8864e"; s.beginPath(); s.ellipse(26, -27, 5, 9, 0.5, 0, Math.PI * 2); s.fill();
      // oog
      s.fillStyle = "#2a1a08"; s.beginPath(); s.arc(24, -36, 2, 0, Math.PI * 2); s.fill();
      // neus
      s.fillStyle = "#6b3a1f"; s.beginPath(); s.arc(31, -33, 2.5, 0, Math.PI * 2); s.fill();
      // staart
      s.strokeStyle = "#d4a86e"; s.lineWidth = 4; s.lineCap = "round";
      s.beginPath(); s.moveTo(-18, -26); s.quadraticCurveTo(-32, -44, -26, -50); s.stroke();
      // poten
      s.fillStyle = "#d4a86e";
      [-14, -4, 6, 14].forEach(function(px) {
        s.beginPath(); s.rect(px, -8, 7, 11); s.fill();
      });
    } else {
      var b = beeld.width * (hoog / beeld.height), h = hoog;
      var keer = (t.snuffel ? -1 : 1) * kijk;
      if (keer < 0) s.scale(-1, 1);
      s.drawImage(beeld, -b / 2, -h + 2, b, h);
    }
    s.restore();

    // snuffelwolkjes bij de snuit
    if (t.snuffel) {
      var nx = t.x + kijk * 28, ny = t.y - 8;
      for (var w = 0; w < 3; w++) {
        var f = (loop * 0.6 + w * 0.33) % 1;
        s.globalAlpha = (1 - f) * 0.6;
        stip(nx + kijk * f * 16 + (w - 1) * 4, ny - f * 7, 2.2 + f * 3, "#eaf4ff");
        s.globalAlpha = 1;
      }
    }
  }

  // ---------------------------------------------------------------- schatten
  var SCHATBEELDEN = ["schat-bot", "schat-bal", "schat-speelgoed"];

  function tekenSchatVorm(x, y, soort, maat, inDoos) {
    var beeld = BEELDEN[SCHATBEELDEN[soort % 3]];
    if (!beeld) return;
    var h = 30 * (maat || 1);
    var b = h * (beeld.width / beeld.height);
    s.drawImage(beeld, x - b / 2, y - h + 3, b, h);
  }

  // Mayra is een echt beeld geworden, precies zoals op de voorbeeldfoto.
  var MAYRA_HOOG = 172;                    // hoe hoog Mayra in de wereld is

  function tekenMeisje(m) {
    var beeld = BEELDEN["mayra"];
    var h = MAYRA_HOOG;
    var b = beeld ? h * (beeld.width / beeld.height) : 60;

    s.save();
    s.translate(m.x, m.y);
    // schaduw
    s.fillStyle = "rgba(25,45,20,0.22)";
    s.beginPath(); s.ellipse(0, 0, b * 0.5, b * 0.16, 0, 0, 7); s.fill();

    if (!beeld) {
      // Noodtekening Mayra: eenvoudig meisjesfiguur
      // lichaam (blauwe broek + groene trui)
      s.fillStyle = "#4a7a3a"; s.beginPath(); s.ellipse(0, -h * 0.45, 16, 24, 0, 0, Math.PI * 2); s.fill();
      s.fillStyle = "#2a5080"; s.beginPath(); s.rect(-13, -h * 0.35, 26, 38); s.fill();
      // hoofd
      s.fillStyle = "#f5c89a"; s.beginPath(); s.arc(0, -h * 0.72, 14, 0, Math.PI * 2); s.fill();
      // haar (blond)
      s.fillStyle = "#d4aa2a"; s.beginPath(); s.arc(0, -h * 0.72, 15, Math.PI, 0); s.fill();
      s.beginPath(); s.arc(-12, -h * 0.63, 7, 0, Math.PI * 2); s.fill();
      s.beginPath(); s.arc(12, -h * 0.63, 7, 0, Math.PI * 2); s.fill();
      // ogen
      s.fillStyle = "#2255aa"; s.beginPath(); s.arc(-5, -h * 0.73, 2, 0, Math.PI * 2); s.fill();
      s.beginPath(); s.arc(5, -h * 0.73, 2, 0, Math.PI * 2); s.fill();
    } else {
      s.drawImage(beeld, -b / 2, -h + 2, b, h);
    }

    // naamkaartje
    s.fillStyle = "rgba(18,24,16,0.5)";
    rond(0, -h - 22, 33, 13, 8); s.fill();
    tekst("Mayra", 0, -h - 18, 14, "#fff6dc", 700, "center");

    // praatwolkje als je haar net hebt ontmoet
    if (m.praat > 0) {
      s.globalAlpha = Math.min(1, m.praat);
      s.fillStyle = "rgba(255,255,246,0.96)";
      rond(b / 2 + 84, -h - 62, 94, 22, 11); s.fill();
      s.beginPath();
      s.moveTo(b / 2 + 6, -h - 46); s.lineTo(b / 2 - 4, -h - 36); s.lineTo(b / 2 + 14, -h - 39);
      s.closePath(); s.fill();
      tekst("Dag Tammi! Ik wijs je de schatten.", b / 2 + 84, -h - 55, 12, "#2c3a24", 600, "center");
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
    // Mayra wordt apart getekend, vlak na Tammi, zodat haar diepte altijd klopt.
    var tammiGehad = false;
    for (var t2 = 0; t2 < T.lagen.length; t2++) {
      var it = T.lagen[t2];
      if (!tammiGehad && T.tammi.y <= it.y) {
        tekenTammi();
        // Mayra vlak na Tammi: zij loopt naast haar, dus zelfde dieptelaag
        if (T.meisje) tekenMeisje(T.meisje);
        tammiGehad = true;
      }
      if (it.meisje) continue; // Mayra staat niet meer in de lagen-lijst
      if (it.d) {
        var D = it.d;
        var gr = Math.max(260, D.spr.height * D.g);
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
    if (!tammiGehad) { tekenTammi(); if (T.meisje) tekenMeisje(T.meisje); }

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
      s.globalAlpha = op ? 1 : 0.42;
      tekenSchatVorm(36 + i * 32 * maat, 98, i % 3, 0.95 * maat, op);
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

    // groot portret van Tammi (vooraanzicht), passend tussen de tekst en de keuzebalk
    var portret = BEELDEN["tammi-front"];
    if (portret) {
      var bandBoven = ondY + 12, bandOnder = kiesY - 44;
      var bandH = Math.max(60, bandOnder - bandBoven);
      var ph = Math.min(bandH, 200);
      var pb = ph * (portret.width / portret.height);
      var ppx = DB / 2, ppy = Math.round(bandBoven + (bandH + ph) / 2);
      s.fillStyle = "rgba(35,55,25,0.16)";
      s.beginPath(); s.ellipse(ppx, ppy + 2, pb * 0.32, pb * 0.09, 0, 0, 7); s.fill();
      s.drawImage(portret, ppx - pb / 2, ppy - ph, pb, ph);
    }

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
    if (!klaarMetLaden) {
      s.setTransform(1, 0, 0, 1, 0, 0);
      s.clearRect(0, 0, DB, DH);
      var lb = s.createLinearGradient(0, 0, 0, DH);
      lb.addColorStop(0, "#eaf6e2"); lb.addColorStop(1, "#cfe6c3");
      s.fillStyle = lb; s.fillRect(0, 0, DB, DH);
      var geladen = BEELDNAMEN.length - teLaden;
      tekst("Het bos wordt klaargezet ...", DB / 2, DH / 2 - 36, 20, "#20401f", 700, "center");
      tekst(geladen + " van " + BEELDNAMEN.length + " beelden geladen", DB / 2, DH / 2 - 10, 14, "#3c6038", 400, "center");
      var kortMap = beeldMap.length > 50 ? "..." + beeldMap.slice(-47) : beeldMap;
      tekst(kortMap, DB / 2, DH / 2 + 8, 10, "#5a7a50", 400, "center");
      var dbg = window._tammiDebug || {};
      tekst("ingebakken:" + (dbg.vooraf || 0) + " ok:" + beeldenOk + " fout:" + beeldenFout, DB / 2, DH / 2 + 22, 10, "#aa4444", 400, "center");
      var bw = DB * 0.55, bh = 8, bx2 = DB / 2 - bw / 2, by2 = DH / 2 + 32;
      s.fillStyle = "rgba(80,120,70,0.25)"; s.fillRect(bx2, by2, bw, bh);
      s.fillStyle = "#4a9040"; s.fillRect(bx2, by2, bw * (geladen / BEELDNAMEN.length), bh);
      // Na 5 seconden een noodknop tonen zodat je altijd door kunt
      if (performance.now() - beeldLaadStart > 5000) {
        s.fillStyle = "#2e6b2a"; s.beginPath();
        s.roundRect ? s.roundRect(DB / 2 - 72, DH / 2 + 48, 144, 32, 10) : s.rect(DB / 2 - 72, DH / 2 + 48, 144, 32);
        s.fill();
        tekst("Speel toch", DB / 2, DH / 2 + 70, 15, "#fff", 700, "center");
      }
      requestAnimationFrame(stap);
      return;
    }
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
    // Mayra loopt altijd achter Tammi aan
    if (T.meisje) {
      var doel_x = t.x - (t.kijk || 1) * 58;
      var doel_y = t.y + 10;
      var dx_m = doel_x - T.meisje.x, dy_m = doel_y - T.meisje.y;
      var tempo = 1 - Math.pow(0.04, dt);
      T.meisje.x += dx_m * tempo;
      T.meisje.y += dy_m * tempo;
      for (var li = 0; li < T.lagen.length; li++) {
        if (T.lagen[li].meisje) { T.lagen[li].y = T.meisje.y; break; }
      }
    }
    // Mayra tegenkomen: weggelaten (ze loopt al mee van het begin)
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
    // Laadscherm: "Speel toch"-knop
    if (!klaarMetLaden) {
      if (performance.now() - beeldLaadStart > 5000) { zetKlaar(); }
      return;
    }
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
    if (!klaarMetLaden) return;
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
