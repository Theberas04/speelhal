// Tammi op missie -- een zoekspel in het bos.
// Alles wordt met paden getekend (geen plaatjes, geen emoji in het doek) en het
// spel werkt zonder internet. Eigen tekenwerk, in het Nederlands.
(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  // De kleurlaag (stijl.js) past niet bij de natuur van dit bos.
  // Door data-eigen-stijl te zetten op #vlak slaat stijl.js dit spel over.
  if (vlak) vlak.setAttribute("data-eigen-stijl", "");

  // Op een telefoon zijn de toetsenbordhints zinloos; dan tonen we wat je met je
  // vinger doet. Dezelfde code draait ook op de spelpagina van de speelhal.
  var AANRAAK = (function () {
    try { return window.matchMedia("(pointer: coarse)").matches || ("ontouchstart" in window) === true; }
    catch (e) { return "ontouchstart" in window; }
  })();

  // Het spel past zich aan het scherm aan: op een telefoon tekenen we op een
  // kleiner doek, zodat de teksten en knoppen groot genoeg blijven om te lezen.
  // De schil laat een vast vak over; daarbinnen maken we het doek zo groot
  // mogelijk, zodat de teksten op ware grootte leesbaar blijven. Op een
  // aanraakscherm mag het doek het hele scherm vullen.
  var HOOGTEPLAFOND = AANRAAK ? 820 : 620;
  var vakB = Math.round(vlak.clientWidth || window.innerWidth || 960);
  var vakH = Math.round(vlak.clientHeight || 620);
  var DB = Math.max(300, Math.min(1000, vakB - 16));
  var DH = Math.max(360, Math.min(HOOGTEPLAFOND, vakH - 16));

  var doek = document.createElement("canvas");
  // Teken op de echte pixeldichtheid van het scherm. Zonder dit is het spel op
  // een telefoon (pixeldichtheid 2 of 3) zacht en wazig. We toppen het aantal
  // beeldpunten, zodat een groot scherm niet onnodig zwaar wordt.
  var DPR = Math.min(2, window.devicePixelRatio || 1);
  var BUDGET = 1600000;
  if (DB * DH * DPR * DPR > BUDGET) DPR = Math.sqrt(BUDGET / (DB * DH));
  doek.width = Math.round(DB * DPR);
  doek.height = Math.round(DH * DPR);
  doek.style.width = DB + "px";
  doek.style.height = DH + "px";
  // De schil schaalt het doek in volledig scherm; die heeft de logische maat nodig.
  doek.dataset.logischBreed = String(DB);
  doek.dataset.logischHoog = String(DH);
  doek.style.touchAction = "none";
  doek.style.display = "block";
  vlak.innerHTML = "";
  vlak.appendChild(doek);
  var s = doek.getContext("2d");
  s.setTransform(DPR, 0, 0, DPR, 0, 0);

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
  // 750 missies in 30 hoofdstukken van 25. Elk hoofdstuk begint rustig en wordt
  // naar het einde toe zwaarder: meer bos, meer schatten, meer bomen en meer
  // zoektijd, maar de tijd per schat wordt krapper. De wereld houdt vanaf missie
  // 550 zijn grootte; daarna lopen alleen de schatten en de tijd nog door, anders
  // wordt het bos ondoenlijk groot.
  var HOOFDSTUKKEN = [
    "Het mosbos", "De varenvallei", "De rotsenpas", "Het dennenscherm", "De beekzoom",
    "Het nachtegalenbos", "De paddestoelenkring", "De oude eik", "De nevelvlakte", "Het hart van het woud",
    "De moerasweide", "Het berkenbos", "De steile kloof", "Het schemerwoud", "De eikenlaan",
    "Het kraaienwoud", "De zandduinen", "Het mistdal", "De stormvlakte", "De wolvenheuvel",
    "De wilgenweide", "Het eikendal", "De koude bron", "Het vossenbos", "De hoge heide",
    "Het regenwoud", "De stenenkring", "Het uilenbos", "De grijze duinen", "De einder"
  ];
  var AANTAL_MISSIES = 750, PER_HOOFDSTUK = 25;
  var MISSIES = (function () {
    var uit = [];
    for (var i = 0; i < AANTAL_MISSIES; i++) {
      var hs = Math.floor(i / PER_HOOFDSTUK), nr = i % PER_HOOFDSTUK;
      var t = hs / 10 + (nr / (PER_HOOFDSTUK - 1)) * 0.1; // 0 helemaal makkelijk, 3 het lastigst
      var w = Math.min(t, 2.2);                          // de wereld groeit tot missie 550
      uit.push({
        naam: HOOFDSTUKKEN[hs] + " " + (nr + 1),
        hoofdstuk: hs,
        b: Math.round(1200 + w * 1100),                  // wereldbreedte
        h: Math.round(880 + w * 820),                    // wereldhoogte
        bomen: Math.round(13 + w * 20),
        stronken: Math.round(3 + w * 7),
        schatten: Math.round(5 + t * 10),                // 5 tot 35 schatten
        tijd: Math.round(85 + t * 150),                  // 85 tot 535 seconden
        mayra: (i + 1 >= 150),                              // Mayra loopt mee vanaf missie 150
        // Elke vijfentwintigste missie is de baas van het hoofdstuk: dezelfde
        // aantallen, maar alle schatten zijn grote schatten die langer graven en
        // veel meer punten geven.
        baas: (nr === PER_HOOFDSTUK - 1)
      });
    }
    return uit;
  })();

  // ---------------------------------------------------------------- voortgang
  // De schil (de app) weet welke missies je al gehaald hebt en welke er open zijn.
  // Zonder schil — zoals op de spelpagina van de speelhal — staat alles open en is
  // er nog niets gehaald.
  var VOORTGANG = window.TammiVoortgang || null;
  var REGELS = window.TammiVoortgangRegels || null;
  // Geluid en trillen komen van de schil; zonder schil is het stil.
  var GELUID = window.TammiGeluid || null;
  function klinkt(soort) { if (GELUID) GELUID.speel(soort); }
  function missieOpen(i) { return VOORTGANG ? !!VOORTGANG.open(i) : true; }
  function hoogsteGehaald() {
    if (!VOORTGANG) return -1;
    return typeof VOORTGANG.hoogste === "number" ? VOORTGANG.hoogste : -1;
  }
  function volgendeMissie() {
    return Math.max(0, Math.min(MISSIES.length - 1, hoogsteGehaald() + 1));
  }
  function gehaaldIn(hs) {
    var h = hoogsteGehaald(), eerste = hs * PER_HOOFDSTUK;
    if (h < eerste) return 0;
    return Math.min(PER_HOOFDSTUK, h - eerste + 1);
  }

  // ---------------------------------------------------------------- thema's
  // Elk hoofdstuk heeft zijn eigen licht, kleur en weer. De tint gaat als laag over
  // de wereld (vermenigvuldigen maakt het donkerder, scherm maakt het warmer) en de
  // motjes in de lucht krijgen per thema een andere kleur, maat en snelheid.
  var THEMA = [
    { tint: "226,240,214", dekking: 0.10, wijze: "multiply", weer: "geen", kleur: "#eaf6e2", kleur2: "#cfe6c3" },
    { tint: "214,236,206", dekking: 0.12, wijze: "multiply", weer: "geen", kleur: "#e8f5e0", kleur2: "#c8e2bb" },
    { tint: "222,224,214", dekking: 0.16, wijze: "multiply", weer: "geen", kleur: "#eef1e6", kleur2: "#d2d8c6" },
    { tint: "198,222,200", dekking: 0.18, wijze: "multiply", weer: "geen", kleur: "#e2f0e2", kleur2: "#bedcc0" },
    { tint: "206,226,238", dekking: 0.14, wijze: "screen", weer: "geen", kleur: "#e4f1f6", kleur2: "#c2dcea" },
    { tint: "214,206,238", dekking: 0.16, wijze: "multiply", weer: "geen", kleur: "#e9e4f6", kleur2: "#cbc2e6" },
    { tint: "240,226,204", dekking: 0.14, wijze: "screen", weer: "geen", kleur: "#f4ece0", kleur2: "#e0cdb2" },
    { tint: "236,222,190", dekking: 0.16, wijze: "multiply", weer: "gloed", kleur: "#f3ecd6", kleur2: "#ddcfa8" },
    { tint: "206,216,228", dekking: 0.28, wijze: "multiply", weer: "mist", kleur: "#e6ebf0", kleur2: "#c6cfd8" },
    { tint: "170,190,180", dekking: 0.34, wijze: "multiply", weer: "mist", kleur: "#dbe6de", kleur2: "#b4c6ba" },
    { tint: "196,214,206", dekking: 0.26, wijze: "multiply", weer: "mist", kleur: "#e0ebe6", kleur2: "#bccdc6" },
    { tint: "232,236,220", dekking: 0.10, wijze: "screen", weer: "geen", kleur: "#eef2e6", kleur2: "#d4dcc4" },
    { tint: "196,204,214", dekking: 0.30, wijze: "multiply", weer: "regen", kleur: "#dfe4ea", kleur2: "#bcc4ce" },
    { tint: "150,160,196", dekking: 0.36, wijze: "multiply", weer: "sneeuw", kleur: "#d8dcea", kleur2: "#b0b6cc" },
    { tint: "244,232,196", dekking: 0.16, wijze: "screen", weer: "gloed", kleur: "#f6f0dc", kleur2: "#e2d3ae" },
    { tint: "214,206,196", dekking: 0.22, wijze: "multiply", weer: "mist", kleur: "#e8e2da", kleur2: "#c8bfb2" },
    { tint: "246,224,178", dekking: 0.20, wijze: "screen", weer: "geen", kleur: "#f8eddc", kleur2: "#e6d0ac" },
    { tint: "200,206,200", dekking: 0.30, wijze: "multiply", weer: "regen", kleur: "#e2e6e2", kleur2: "#c0c6c0" },
    { tint: "178,186,206", dekking: 0.32, wijze: "multiply", weer: "regen", kleur: "#dfe4ee", kleur2: "#bcc4d6" },
    { tint: "236,206,196", dekking: 0.22, wijze: "screen", weer: "gloed", kleur: "#f6e6df", kleur2: "#e0c4b8" },
    { tint: "222,238,214", dekking: 0.12, wijze: "multiply", weer: "geen", kleur: "#ecf6e6", kleur2: "#cfe4c4" },
    { tint: "238,232,206", dekking: 0.14, wijze: "screen", weer: "geen", kleur: "#f3efe0", kleur2: "#ddd6b8" },
    { tint: "196,222,232", dekking: 0.16, wijze: "screen", weer: "mist", kleur: "#e2f0f6", kleur2: "#bedce4" },
    { tint: "244,222,196", dekking: 0.16, wijze: "screen", weer: "geen", kleur: "#f6eade", kleur2: "#e0c8ac" },
    { tint: "246,238,190", dekking: 0.14, wijze: "screen", weer: "geen", kleur: "#f7f2dc", kleur2: "#e2d9ac" },
    { tint: "150,210,180", dekking: 0.22, wijze: "multiply", weer: "regen", kleur: "#dcefe6", kleur2: "#b0d4c2" },
    { tint: "206,204,214", dekking: 0.20, wijze: "multiply", weer: "mist", kleur: "#e6e4ec", kleur2: "#c8c6d2" },
    { tint: "170,180,206", dekking: 0.30, wijze: "multiply", weer: "geen", kleur: "#dfe4ee", kleur2: "#bcc4d6" },
    { tint: "232,232,224", dekking: 0.18, wijze: "multiply", weer: "gloed", kleur: "#f0f0e8", kleur2: "#d8d8cc" },
    { tint: "246,214,180", dekking: 0.24, wijze: "screen", weer: "gloed", kleur: "#f8e8d8", kleur2: "#e4c8a4" }
  ];

  function themaVan(hs) {
    return THEMA[Math.max(0, Math.min(THEMA.length - 1, hs || 0))];
  }
  function themaNu() {
    return themaVan(MISSIES[T.mi] ? MISSIES[T.mi].hoofdstuk : 0);
  }
  // Sterren en beste score per missie komen van de schil.
  function sterrenVan(i) {
    if (!VOORTGANG || !VOORTGANG.sterrenVan) return 0;
    return VOORTGANG.sterrenVan(i) | 0;
  }
  function besteScoreVan(i) {
    if (!VOORTGANG || !VOORTGANG.besteScoreVan) return 0;
    return VOORTGANG.besteScoreVan(i) | 0;
  }
  function sterrenVoor(missie, rest) {
    if (!VOORTGANG || !VOORTGANG.sterren) return 0;
    return VOORTGANG.sterren(missie, rest) | 0;
  }
  function sterrenTotaal() {
    if (!VOORTGANG || !VOORTGANG.sterrenTotaal) return 0;
    return VOORTGANG.sterrenTotaal() | 0;
  }

  // ---------------------------------------------------------------- toestand
  var T = {
    stand: "start",        // start (menu) | missies (menu) | spelen | gehaald | afgelopen
    mi: 0,                 // welke missie
    wereld: { b: 0, h: 0 },
    bodem: null,
    decor: [],
    schatten: [],
    tammi: { x: 0, y: 0, hoek: 0, kijk: 1, loop: 0, vaart: 0, snuffel: false, graaf: 0 },
    gedaan: 0,
    gekozen: 0,             // welke missie op het startscherm gekozen is
    cursor: 0,              // welke tegel in het menu onder de hand ligt
    kiesHoofdstuk: 0,       // welk hoofdstuk op het missiescherm open staat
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
    tint: 0,               // knippertijd na een vondst
    voorraad: {},          // de spullen die je voor deze missie in je zak hebt
    kaars: 0,              // seconden dat alle schatten oplichten
    schop: 0,              // seconden dat graven dubbel zo snel gaat
    melding: "",           // kort berichtje onderin beeld
    meldingTijd: 0,
    verdient: 0,           // munten die deze missie opleverde
    dag: false,            // is dit de dagelijkse missie?
    gepauzeerd: false,
    bewaard: null          // een missie die nog bezig was
  };

  var toetsen = {};
  // Een missie die nog bezig was (door de schil bewaard), zodat je verder kunt.
  if (VOORTGANG && VOORTGANG.bezig) T.bewaard = VOORTGANG.bezig();
  // Met de pijltjes schuif je in het menu van tegel naar tegel.
  function menuStap(n) {
    var a = T.stand === "missies" ? PER_HOOFDSTUK : HOOFDSTUKKEN.length;
    T.cursor = Math.max(0, Math.min(a - 1, T.cursor + n));
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    toetsen[k] = true;
    if (T.stand === "start") {
      if (k === "arrowleft" || k === "a") { menuStap(-1); return; }
      if (k === "arrowright" || k === "d") { menuStap(1); return; }
      if (k === "arrowup" || k === "w") { menuStap(-4); return; }
      if (k === "arrowdown" || k === "s") { menuStap(4); return; }
    }
    if (T.stand === "missies") {
      if (k === "arrowleft" || k === "a") { menuStap(-1); return; }
      if (k === "arrowright" || k === "d") { menuStap(1); return; }
      if (k === "arrowup" || k === "w") { menuStap(-5); return; }
      if (k === "arrowdown" || k === "s") { menuStap(5); return; }
      if (k === "escape" || k === "backspace") { T.stand = "start"; return; }
    }
    if (T.stand === "kast") {
      if (k === "escape" || k === "backspace") { T.stand = "start"; return; }
    }
    if (T.stand === "spelen" && (k === "1" || k === "2" || k === "3")) {
      // Met 1, 2 en 3 gebruik je de spullen die je bij je hebt.
      var knopjes = spulKnoppen();
      var nummer = parseInt(k, 10) - 1;
      if (knopjes[nummer]) { gebruikSpul(knopjes[nummer].naam); return; }
    }
    if (e.key === " " || e.key === "Enter") {
      if (T.stand === "start") { openHoofdstuk(T.cursor); return; }
      if (T.stand === "missies") { kiesMissie(T.cursor); return; }
      if (T.stand === "gehaald") volgende();
    }
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  // ---------------------------------------------------------------- de kast
  // Munten, vachten en spullen. De gegevens staan in winkel.js, de schil bewaart
  // wat je hebt, en hier wordt het getekend en gebruikt.
  var WINKEL = window.TammiWinkel || null;
  function muntenVan() { return (VOORTGANG && VOORTGANG.munten) ? VOORTGANG.munten() | 0 : 0; }
  function vachtNaam() { return (VOORTGANG && VOORTGANG.vacht) ? VOORTGANG.vacht() : "wild"; }
  function vachtLijst() { return (VOORTGANG && VOORTGANG.vachten) ? VOORTGANG.vachten() : ["wild"]; }
  function voorraadVan() { return (VOORTGANG && VOORTGANG.voorraad) ? VOORTGANG.voorraad() : {}; }
  function spullenLijst() { return WINKEL ? WINKEL.SPULLEN : []; }
  function vachtenLijst() { return WINKEL ? WINKEL.VACHTEN : []; }

  var vachtCache = {};
  // Een vacht is een gekleurde laag over het bont van Tammi. We maken die laag één
  // keer per vacht en per beeld, en bewaren hem.
  function vachtBeeld(sleutel, naam) {
    var welke = naam || vachtNaam();
    var bron = BEELDEN[sleutel];
    if (!WINKEL || !bron) return bron;
    var vacht = WINKEL.vindVacht(welke);
    if (!vacht || !vacht.sterkte) return bron;
    var id = welke + "|" + sleutel;
    if (vachtCache[id]) return vachtCache[id];
    if (!bron.width) return bron;
    var doek2 = document.createElement("canvas");
    doek2.width = bron.width; doek2.height = bron.height;
    var c2 = doek2.getContext("2d");
    c2.drawImage(bron, 0, 0);
    c2.globalCompositeOperation = "source-atop";
    c2.fillStyle = "rgba(" + vacht.kleur + "," + vacht.sterkte + ")";
    c2.fillRect(0, 0, doek2.width, doek2.height);
    vachtCache[id] = doek2;
    return doek2;
  }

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
    T.voorraad = voorraadVan();
    T.kaars = 0; T.schop = 0; T.melding = ""; T.meldingTijd = 0;
    T.dag = false; T.gepauzeerd = false;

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
      T.schatten.push({ x: x, y: y, soort: (T.schatten.length % 3), op: false, gat: 0, wiebel: tussen(r, 0, 6), groot: !!m.baas });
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

    // stofjes in het licht (in het scherm zelf, dus onafhankelijk van de camera).
    // Per thema: sneeuw dwarrelt langzaam, regen valt snel, mist drijft in grote
    // zachte bollen en gloed stijgt op als vuurvliegjes.
    var thema = themaVan(m.hoofdstuk);
    T.moten = [];
    var aantalMoten = thema.weer === "mist" ? 16 : (thema.weer === "sneeuw" ? 90 : 70);
    for (var mo = 0; mo < aantalMoten; mo++) {
      if (thema.weer === "mist") {
        T.moten.push({ x: tussen(r, -120, DB + 120), y: tussen(r, 0, DH), r: tussen(r, 60, 150),
          vx: tussen(r, 4, 14), vy: tussen(r, -2, 2), a: tussen(r, 0.05, 0.12) });
      } else if (thema.weer === "regen") {
        T.moten.push({ x: tussen(r, 0, DB + 80), y: tussen(r, -DH, DH), r: tussen(r, 0.9, 1.6),
          vx: tussen(r, -70, -40), vy: tussen(r, 420, 620), a: tussen(r, 0.18, 0.42) });
      } else if (thema.weer === "sneeuw") {
        T.moten.push({ x: tussen(r, 0, DB), y: tussen(r, -40, DH), r: tussen(r, 1.2, 3.2),
          vx: tussen(r, -18, -4), vy: tussen(r, 26, 58), a: tussen(r, 0.35, 0.8) });
      } else if (thema.weer === "gloed") {
        T.moten.push({ x: tussen(r, 0, DB), y: tussen(r, 0, DH), r: tussen(r, 1.0, 2.6),
          vx: tussen(r, -8, 8), vy: tussen(r, -26, -8), a: tussen(r, 0.25, 0.65) });
      } else {
        T.moten.push({ x: tussen(r, 0, DB), y: tussen(r, 0, DH), r: tussen(r, 0.7, 1.9),
          vx: tussen(r, -6, 6), vy: tussen(r, -9, -2), a: tussen(r, 0.15, 0.5) });
      }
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
    klinkt("blaf");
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
    return T.tammi.snuffel ? vachtBeeld("tammi-snuffel") : vachtBeeld("tammi-loop");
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
    s.setTransform(DPR, 0, 0, DPR, 0, 0);
    s.clearRect(0, 0, DB, DH);

    if (T.stand === "start") { tekenStart(); return; }
    if (T.stand === "missies") { tekenMissies(); return; }
    if (T.stand === "kast") { tekenKast(); return; }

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

    // geurkaars: alle schatten lichten op, ook ver weg
    if (T.kaars > 0) {
      for (var kz = 0; kz < T.schatten.length; kz++) {
        var SZ = T.schatten[kz];
        if (SZ.op) continue;
        var kg = s.createRadialGradient(SZ.x, SZ.y, 0, SZ.x, SZ.y, 46);
        kg.addColorStop(0, "rgba(255,238,170,0.42)");
        kg.addColorStop(0.6, "rgba(255,214,120,0.18)");
        kg.addColorStop(1, "rgba(255,214,120,0)");
        s.fillStyle = kg;
        s.beginPath(); s.arc(SZ.x, SZ.y, 46, 0, 7); s.fill();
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
        var skMaat = SK.groot ? 1.7 : 1;
        s.save(); s.translate(SK.x, SK.y);
        s.fillStyle = "rgba(30,50,20,0.2)";
        s.beginPath(); s.ellipse(1, 3, 14 * skMaat, 6 * skMaat, 0, 0, 7); s.fill();
        s.restore();
        if (SK.groot) {
          // De grote schat van een baasmissie gloeit goud.
          var bg2 = s.createRadialGradient(SK.x, SK.y - 14, 2, SK.x, SK.y - 14, 62);
          bg2.addColorStop(0, "rgba(255,222,140,0.55)");
          bg2.addColorStop(0.6, "rgba(255,196,90,0.22)");
          bg2.addColorStop(1, "rgba(255,196,90,0)");
          s.fillStyle = bg2;
          s.beginPath(); s.arc(SK.x, SK.y - 14, 62, 0, 7); s.fill();
        }
        tekenSchatVorm(SK.x, SK.y, SK.soort, skMaat, false);
        if (SK.groot || Math.sin(T.tammi.loop * 2 + SK.wiebel) > 0.05) {
          stip(SK.x - 10 * skMaat, SK.y - 10 * skMaat, 1.6 * skMaat, "rgba(255,255,255,0.65)");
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
    // motjes in de lucht: per thema anders (stof, sneeuw, regen, mist of vuurvliegjes)
    var themaB = themaNu();
    for (var dm = 0; dm < T.moten.length; dm++) {
      var MO = T.moten[dm];
      if (themaB.weer === "mist") {
        var mg = s.createRadialGradient(MO.x, MO.y, 0, MO.x, MO.y, MO.r);
        mg.addColorStop(0, "rgba(255,255,255," + MO.a.toFixed(3) + ")");
        mg.addColorStop(1, "rgba(255,255,255,0)");
        s.fillStyle = mg;
        s.beginPath(); s.arc(MO.x, MO.y, MO.r, 0, 7); s.fill();
      } else if (themaB.weer === "regen") {
        s.strokeStyle = "rgba(214,230,246," + MO.a.toFixed(3) + ")";
        s.lineWidth = MO.r;
        s.beginPath();
        s.moveTo(MO.x, MO.y);
        s.lineTo(MO.x - MO.vx * 0.05, MO.y - MO.vy * 0.05);
        s.stroke();
      } else {
        s.globalAlpha = MO.a;
        stip(MO.x, MO.y, MO.r, themaB.weer === "sneeuw" ? "#ffffff"
          : (themaB.weer === "gloed" ? "#ffe9a8" : "#fff8d8"));
        s.globalAlpha = 1;
      }
    }

    // warme kleurtoon over het geheel
    s.fillStyle = "rgba(255,198,110,0.055)";
    s.fillRect(0, 0, DB, DH);

    // en het licht en de kleur van dit hoofdstuk erover heen
    if (themaB.dekking > 0) {
      s.save();
      s.globalCompositeOperation = themaB.wijze;
      s.fillStyle = "rgba(" + themaB.tint + "," + themaB.dekking + ")";
      s.fillRect(0, 0, DB, DH);
      s.restore();
    }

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
    if (T.gepauzeerd && T.stand === "spelen") tekenPauze();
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
    tekst((m.baas ? "Grote schat " : "Schat ") + T.gedaan + " / " + m.schatten, lx + 10, 62, 13, "#cfe0bd", 500);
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

    // hint onderaan
    if (AANRAAK) {
      // De knoppen staan rechtsonder; de hint staat gecentreerd in de vrije
      // ruimte links ernaast (tekstPassend zet de tekst altijd gecentreerd).
      var ruimteLinks = knopGraaf.x - knopGraaf.r - 24;
      if (ruimteLinks > 110) {
        // Als je spullen bij je hebt, staan die linksonder; dan gaat de hint erboven.
        var hintY = spulKnoppen().length > 0 ? DH - 78 : DH - 14;
        tekstPassend("Sleep om te lopen", ruimteLinks / 2 + 6, hintY, 13, "rgba(240,246,232,0.92)", 600, ruimteLinks - 14);
      }
    } else if (DH >= 430) {
      tekstPassend("Pijltjes of WASD lopen  .  Shift snuffelen  .  E graven", DB / 2, DH - 6, 13, "rgba(240,246,232,0.85)", 500, DB - 16);
    }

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

    // scherm: de knoppen onderaan en de spullen die je bij je hebt
    tekenKnoppen();
    tekenSpullen();
    if (T.meldingTijd > 0 && T.melding) {
      s.globalAlpha = Math.min(1, T.meldingTijd * 1.4);
      s.fillStyle = "rgba(18,24,16,0.72)";
      rond(DB / 2, DH * 0.62, Math.min(DB / 2 - 20, 160), 17, 10); s.fill();
      tekstPassend(T.melding, DB / 2, DH * 0.62 + 5, 14, "#ffe9a8", 700, DB - 50);
      s.globalAlpha = 1;
    }
  }

  // Op een telefoon zijn deze twee knoppen de hele bediening, dus daar maken we
  // ze groot genoeg voor een duim. Op de computer zijn het hulpknopjes naast het
  // toetsenbord en blijven ze klein.
  var KR = AANRAAK
    ? (DH < 460 ? 38 : Math.min(48, Math.round(DB * 0.12)))
    : (DH < 440 ? 32 : 42);
  var knopSnuffel = { x: DB - 14 - KR, y: DH - 14 - KR, r: KR };
  var knopGraaf = { x: Math.round(DB - 26 - KR * 3.05), y: Math.round(DH - 14 - KR * 0.86), r: Math.round(KR * 0.86) };
  function tekenKnoppen() {
    // Zachte donkere voet onderaan, zodat de knoppen en de hint leesbaar blijven
    // op een lichte bodem.
    var voet = s.createLinearGradient(0, DH - 130, 0, DH);
    voet.addColorStop(0, "rgba(8,16,8,0)");
    voet.addColorStop(1, "rgba(8,16,6,0.45)");
    s.fillStyle = voet;
    s.fillRect(0, DH - 130, DB, 130);

    for (var i = 0; i < 2; i++) {
      var k = i === 0 ? knopSnuffel : knopGraaf;
      var f = k.r / 42;                        // het teken groeit mee met de knop
      var aan = (i === 0 && T.tammi.snuffel) || (i === 1 && T.tammi.graaf > 0);
      s.fillStyle = aan ? "rgba(127,209,79,0.95)" : "rgba(18,24,16,0.62)";
      s.beginPath(); s.arc(k.x, k.y, k.r, 0, 7); s.fill();
      s.strokeStyle = "rgba(240,246,232,0.75)"; s.lineWidth = 2.5;
      s.beginPath(); s.arc(k.x, k.y, k.r, 0, 7); s.stroke();
      // klein teken boven het woord
      s.strokeStyle = "#fff"; s.lineWidth = 2 * f; s.lineCap = "round";
      if (i === 0) {
        // geurspoortjes die van de neus af waaien
        for (var g2 = -1; g2 <= 1; g2++) {
          s.beginPath();
          s.moveTo(k.x - 4 * f, k.y - 12 * f + g2 * 3 * f);
          s.quadraticCurveTo(k.x + 2 * f, k.y - 15 * f + g2 * 3 * f, k.x + 7 * f, k.y - 12 * f + g2 * 3 * f);
          s.stroke();
        }
        stip(k.x - 6 * f, k.y - 5 * f, 2.2 * f, "#fff");
      } else {
        // schepje
        s.beginPath(); s.moveTo(k.x, k.y - 19 * f); s.lineTo(k.x, k.y - 6 * f); s.stroke();
        s.beginPath(); s.moveTo(k.x - 6 * f, k.y - 5 * f); s.lineTo(k.x + 6 * f, k.y - 5 * f); s.stroke();
        s.beginPath(); s.moveTo(k.x - 5 * f, k.y - 19 * f); s.lineTo(k.x + 5 * f, k.y - 19 * f); s.stroke();
      }
      tekst(i === 0 ? "SNUFFEL" : "GRAAF", k.x, k.y + 18 * f, Math.max(11, Math.round(13 * f)), "#fff", 700, "center");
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

  // ---------------------------------------------------------------- spullen
  // De spullen die je in je zak hebt, staan als ronde knoppen linksonder.
  function spulKnoppen() {
    var soorten = spullenLijst(), uit = [];
    var r = Math.max(17, KR * 0.5);
    var y = DH - 16 - r;
    for (var i = 0; i < soorten.length; i++) {
      var s2 = soorten[i];
      var aantal = T.voorraad[s2.naam] | 0;
      if (aantal <= 0) continue;
      uit.push({ naam: s2.naam, titel: s2.titel, aantal: aantal,
        x: 16 + r + uit.length * (r * 2 + 8), y: y, r: r });
    }
    return uit;
  }
  function meldKort(tekst) { T.melding = tekst; T.meldingTijd = 2.6; }
  function gebruikSpul(soort) {
    if ((T.voorraad[soort] | 0) <= 0) return false;
    if (VOORTGANG && VOORTGANG.gebruikSpul && !VOORTGANG.gebruikSpul(soort)) return false;
    T.voorraad[soort] = (T.voorraad[soort] | 0) - 1;
    if (soort === "bot") { T.tijd += 30; meldKort("+30 seconden"); }
    else if (soort === "kaars") { T.kaars = 12; meldKort("Alle schatten lichten op"); }
    else if (soort === "schop") { T.schop = 20; meldKort("De schop graaft dubbel zo snel"); }
    klinkt("vondst");
    return true;
  }
  function tekenSpullen() {
    var spullen = spulKnoppen();
    for (var i = 0; i < spullen.length; i++) {
      var k = spullen[i];
      s.fillStyle = "rgba(18,24,16,0.62)";
      s.beginPath(); s.arc(k.x, k.y, k.r, 0, 7); s.fill();
      s.strokeStyle = "rgba(233,169,60,0.9)"; s.lineWidth = 2;
      s.beginPath(); s.arc(k.x, k.y, k.r, 0, 7); s.stroke();
      tekst(k.titel.charAt(0), k.x, k.y + k.r * 0.30, Math.max(13, Math.round(k.r * 0.95)), "#ffe9a8", 800, "center");
      s.fillStyle = "#e9a93c";
      s.beginPath(); s.arc(k.x + k.r * 0.74, k.y - k.r * 0.74, Math.max(8, k.r * 0.36), 0, 7); s.fill();
      tekst(String(k.aantal), k.x + k.r * 0.74, k.y - k.r * 0.74 + 4, Math.max(9, Math.round(k.r * 0.4)), "#2a2119", 800, "center");
    }
  }

  // ---------------------------------------------------------------- het menu
  // Twee schermen: eerst de twintig hoofdstukken, daarna de vijfentwintig missies
  // van het gekozen hoofdstuk. Missies die nog dicht zitten kun je niet aantikken:
  // je moet een level halen voor je verder mag.
  function raster(aantal, kolommen, boven, onder) {
    var marge = Math.max(10, Math.round(DB * 0.035));
    var gat = Math.max(6, Math.round(DB * 0.02));
    var rijen = Math.ceil(aantal / kolommen);
    var b = (DB - 2 * marge - (kolommen - 1) * gat) / kolommen;
    var h = Math.min(b * 1.2, (onder - boven - (rijen - 1) * gat) / rijen);
    var uit = [];
    for (var i = 0; i < aantal; i++) {
      uit.push({
        i: i,
        x: marge + (i % kolommen) * (b + gat),
        y: boven + Math.floor(i / kolommen) * (h + gat),
        b: b, h: h
      });
    }
    return uit;
  }
  function rasterBoven() { return Math.round(DH * 0.20); }
  function rasterOnder() { return Math.round(DH * 0.90); }
  function hoofdstukTegels() { return raster(HOOFDSTUKKEN.length, 4, rasterBoven(), rasterOnder()); }
  function missieTegels() { return raster(PER_HOOFDSTUK, 5, rasterBoven(), rasterOnder()); }
  function inTegel(t, p) {
    return p.x >= t.x && p.x <= t.x + t.b && p.y >= t.y && p.y <= t.y + t.h;
  }
  // De knoppenrij bovenaan het startscherm: verder spelen (of doorgaan met een
  // bewaarde missie), de dagelijkse missie en de kast.
  function startKnoppen() {
    var marge = Math.max(10, Math.round(DB * 0.035));
    var y = rasterBoven() - 51;
    var binnen = DB - 2 * marge;
    if (!VOORTGANG) {
      return { verder: { x: marge, y: y, b: binnen, h: 34 }, dag: null, kast: null };
    }
    var tussen = 7;
    var breed = binnen - 2 * tussen;
    var b1 = Math.round(breed * 0.47), b2 = Math.round(breed * 0.20);
    var b3 = breed - b1 - b2;
    return {
      verder: { x: marge, y: y, b: b1, h: 34 },
      dag: { x: marge + b1 + tussen, y: y, b: b2, h: 34 },
      kast: { x: marge + b1 + tussen + b2 + tussen, y: y, b: b3, h: 34 }
    };
  }
  function verderKnop() { return startKnoppen().verder; }
  function dagKnop() { return startKnoppen().dag; }
  function kastKnop() { return startKnoppen().kast; }
  function terugKnop() { return { x: 14, y: rasterBoven() - 38, b: 92, h: 32 }; }
  function menuAchtergrond(hs) {
    var thema = themaVan(hs || 0);
    var bg = s.createLinearGradient(0, 0, 0, DH);
    bg.addColorStop(0, thema.kleur); bg.addColorStop(1, thema.kleur2);
    s.fillStyle = bg; s.fillRect(0, 0, DB, DH);
    for (var i = 0; i < 9; i++) {
      s.fillStyle = "rgba(60,110,60," + (0.06 + (i % 3) * 0.03) + ")";
      s.beginPath(); s.arc(60 + i * 110, DH - 30 - (i % 3) * 30, 90, Math.PI, 0); s.fill();
    }
  }
  function menuKop(titel, onder, hs) {
    menuAchtergrond(hs);
    tekstPassend(titel, DB / 2, Math.round(DH * 0.085), Math.min(28, DH * 0.042), "#20401f", 800, DB - 20);
    if (onder) tekstPassend(onder, DB / 2, Math.round(DH * 0.085) + 21, 13, "#3c5a37", 600, DB - 24);
  }
  function tekenKroon(x, y, maat, kleur) {
    s.fillStyle = kleur;
    s.beginPath();
    s.moveTo(x - maat, y + maat * 0.55);
    s.lineTo(x - maat, y - maat * 0.35);
    s.lineTo(x - maat * 0.42, y + maat * 0.16);
    s.lineTo(x, y - maat * 0.62);
    s.lineTo(x + maat * 0.42, y + maat * 0.16);
    s.lineTo(x + maat, y - maat * 0.35);
    s.lineTo(x + maat, y + maat * 0.55);
    s.closePath();
    s.fill();
  }
  function knopVlak(k, kleur, tekstKleur, label) {
    s.fillStyle = kleur;
    rond(k.x + k.b / 2, k.y + k.h / 2, k.b / 2, k.h / 2, 12); s.fill();
    tekstPassend(label, k.x + k.b / 2, k.y + k.h / 2 + 5, 15, tekstKleur, 700, k.b - 16);
  }
  function tegelVlak(t, vul, rand) {
    s.fillStyle = vul;
    rond(t.x + t.b / 2, t.y + t.h / 2, t.b / 2, t.h / 2, 12); s.fill();
    if (rand) {
      s.strokeStyle = rand; s.lineWidth = Math.max(2, t.b * 0.024);
      rond(t.x + t.b / 2, t.y + t.h / 2, t.b / 2, t.h / 2, 12); s.stroke();
    }
  }
  function tekenSlot(x, y, maat, kleur) {
    s.strokeStyle = kleur; s.lineWidth = Math.max(1.5, maat * 0.15);
    s.beginPath(); s.arc(x, y - maat * 0.16, maat * 0.30, Math.PI, 0); s.stroke();
    s.fillStyle = kleur;
    rond(x, y + maat * 0.20, maat * 0.40, maat * 0.30, 3); s.fill();
  }
  function tekenVink(x, y, maat, kleur) {
    s.strokeStyle = kleur; s.lineWidth = Math.max(2, maat * 0.18); s.lineCap = "round";
    s.beginPath();
    s.moveTo(x - maat * 0.32, y - maat * 0.02);
    s.lineTo(x - maat * 0.06, y + maat * 0.26);
    s.lineTo(x + maat * 0.34, y - maat * 0.28);
    s.stroke();
  }
  function sterVorm(x, y, maat) {
    s.beginPath();
    for (var i = 0; i < 10; i++) {
      var hoek = -Math.PI / 2 + i * Math.PI / 5;
      var r = (i % 2 === 0) ? maat : maat * 0.46;
      var px = x + Math.cos(hoek) * r, py = y + Math.sin(hoek) * r;
      if (i === 0) s.moveTo(px, py); else s.lineTo(px, py);
    }
    s.closePath();
  }
  // aantal sterren naast elkaar, waarvan de eerste "gehad" gevuld zijn.
  function tekenSterren(mx, my, gehad, maat) {
    var gat = maat * 2.4;
    var begin = mx - gat;
    for (var i = 0; i < 3; i++) {
      var x = begin + i * gat;
      sterVorm(x, my, maat);
      if (i < gehad) {
        s.fillStyle = "#e9a93c"; s.fill();
        s.strokeStyle = "rgba(140,95,10,0.6)"; s.lineWidth = 1; s.stroke();
      } else {
        s.fillStyle = "rgba(120,132,118,0.32)"; s.fill();
      }
    }
  }
  function getalKort(n) {
    if (n >= 1000) return (Math.round(n / 100) / 10).toFixed(1).replace(".", ",") + "k";
    return String(n);
  }

  // Deze twee worden ook vanaf het toetsenbord en vanaf een tik aangeroepen.
  function openHoofdstuk(hs) {
    if (hs < 0 || hs >= HOOFDSTUKKEN.length) return;
    if (!missieOpen(hs * PER_HOOFDSTUK)) { klinkt("tik"); return; }   // nog dicht
    klinkt("tik");
    T.kiesHoofdstuk = hs;
    T.cursor = Math.max(0, Math.min(PER_HOOFDSTUK - 1, volgendeMissie() - hs * PER_HOOFDSTUK));
    T.stand = "missies";
  }
  function kiesMissie(k) {
    var mi = T.kiesHoofdstuk * PER_HOOFDSTUK + k;
    klinkt("tik");
    if (!missieOpen(mi)) return;                      // nog dicht
    T.gekozen = mi;
    begin();
  }
  function startVolgende() {
    if (T.bewaard && hervat(T.bewaard)) { klinkt("tik"); return; }
    T.gekozen = volgendeMissie();
    begin();
  }
  // De dagelijkse missie: eentje die je al gehaald hebt, voor dubbele munten.
  function startDag() {
    if (!VOORTGANG || !REGELS || !REGELS.dagMissie || !REGELS.dagNummer) { klinkt("tik"); return; }
    var i = REGELS.dagMissie(REGELS.dagNummer(Date.now()), hoogsteGehaald(), MISSIES.length);
    if (i < 0) { klinkt("tik"); return; }
    T.gekozen = i;
    begin();
    T.dag = true;
    klinkt("tik");
  }
  function kanDag() {
    return !!(VOORTGANG && VOORTGANG.dagVandaag && VOORTGANG.dagVandaag() && hoogsteGehaald() >= 0);
  }

  // ---------------------------------------------------------------- bewaren
  // Een missie die nog bezig is, zodat je verder kunt waar je gebleven was.
  function snapschot() {
    if (T.stand !== "spelen") return null;
    var op = "";
    for (var i = 0; i < T.schatten.length; i++) op += T.schatten[i].op ? "1" : "0";
    return { i: T.mi, t: Math.round(T.tijd * 10) / 10, s: T.score, o: op };
  }
  function hervat(snap) {
    if (!snap || typeof snap.i !== "number") return false;
    if (snap.i < 0 || snap.i >= MISSIES.length || !missieOpen(snap.i)) return false;
    T.gekozen = snap.i;
    maakMissie(snap.i);
    T.tijd = Math.max(1, Number(snap.t) || 1);
    T.score = Math.max(0, snap.s | 0);
    var op = String(snap.o || ""), aantal = 0;
    for (var i = 0; i < T.schatten.length; i++) {
      if (op.charAt(i) === "1") { T.schatten[i].op = true; T.schatten[i].gat = 1; aantal++; }
    }
    T.gedaan = aantal;
    T.stand = "spelen";
    laatste = 0;
    T.bewaard = null;
    return true;
  }

  function tekenStart() {
    var gehaald = hoogsteGehaald() + 1;
    menuKop("Tammi op missie", VOORTGANG
      ? gehaald + " van " + MISSIES.length + " missies  .  " + sterrenTotaal() + " sterren"
      : "Kies een hoofdstuk om te spelen", T.cursor);
    var knoppen = startKnoppen();
    knopVlak(knoppen.verder, "#2e6b2a", "#fff", VOORTGANG
      ? (T.bewaard ? "Doorgaan: missie " + (T.bewaard.i + 1) : "Verder: missie " + (volgendeMissie() + 1))
      : "Begin bij missie 1");
    if (VOORTGANG && knoppen.dag) {
      var dagKlaar = !kanDag();
      knopVlak(knoppen.dag, dagKlaar ? "rgba(255,255,255,0.75)" : "#e9a93c",
        dagKlaar ? "#7a8a76" : "#2a2119", dagKlaar ? "Dag \u2713" : "Dag");
    }
    if (VOORTGANG && knoppen.kast) {
      knopVlak(knoppen.kast, "rgba(255,255,255,0.9)", "#2e6b2a", "Kast \u00b7 " + muntenVan());
    }

    var tegels = hoofdstukTegels();
    for (var i = 0; i < tegels.length; i++) tekenHoofdstukTegel(tegels[i]);

    tekstPassend(AANRAAK ? "tik een hoofdstuk aan" : "pijltjes kiezen, Enter openen",
      DB / 2, DH - 14, 13, "#3c5a37", 500, DB - 16);
  }

  function tekenHoofdstukTegel(t) {
    var hs = t.i;
    var open = missieOpen(hs * PER_HOOFDSTUK);
    var gedaan = gehaaldIn(hs);
    var rand = T.cursor === hs ? "#e9a93c" : "rgba(52,90,44,0.4)";
    tegelVlak(t, open ? "rgba(255,255,255,0.9)" : "rgba(126,138,124,0.34)", rand);
    var mx = t.x + t.b / 2;
    if (!open) {
      tekenSlot(mx, t.y + t.h * 0.44, Math.min(t.b, t.h) * 0.42, "rgba(58,72,56,0.8)");
      tekstPassend("Hoofdstuk " + (hs + 1), mx, t.y + t.h - 10, 11, "rgba(50,64,48,0.85)", 600, t.b - 8);
      return;
    }
    tekst(String(hs + 1), mx, t.y + t.h * 0.34, Math.min(24, t.h * 0.30), "#20401f", 800, "center");
    tekstPassend(HOOFDSTUKKEN[hs], mx, t.y + Math.min(t.h * 0.60, t.h - 23), 11, "#3c5a37", 600, t.b - 8);
    if (!VOORTGANG) return;                      // zonder voortgang geen balkje
    var bw = t.b - 18, bx = t.x + 9, by = t.y + t.h - 14;
    s.fillStyle = "rgba(46,107,42,0.16)";
    rond(bx + bw / 2, by, bw / 2, 3.5, 3.5); s.fill();
    if (gedaan > 0) {
      var deel = bw * (gedaan / PER_HOOFDSTUK);
      s.fillStyle = gedaan >= PER_HOOFDSTUK ? "#2e6b2a" : "#7fd14f";
      rond(bx + deel / 2, by, deel / 2, 3.5, 3.5); s.fill();
    }
    // Op een kort tegel past het getal niet meer boven het balkje; dan zegt het
    // balkje zelf genoeg.
    if (t.h >= 58) tekst(gedaan + "/" + PER_HOOFDSTUK, mx, by - 7, 10, "#5a7755", 600, "center");
  }

  function tekenMissies() {
    var hs = T.kiesHoofdstuk;
    menuKop(HOOFDSTUKKEN[hs], VOORTGANG
      ? "Hoofdstuk " + (hs + 1) + "  .  " + gehaaldIn(hs) + " van " + PER_HOOFDSTUK + " gehaald"
      : "Hoofdstuk " + (hs + 1) + "  .  kies een missie", hs);
    knopVlak(terugKnop(), "rgba(255,255,255,0.88)", "#2e6b2a", "< terug");

    var tegels = missieTegels();
    for (var i = 0; i < tegels.length; i++) tekenMissieTegel(tegels[i], hs);

    tekstPassend(AANRAAK ? "tik een open missie aan" : "pijltjes kiezen, Enter starten",
      DB / 2, DH - 14, 13, "#3c5a37", 500, DB - 16);
  }

  function tekenMissieTegel(t, hs) {
    var mi = hs * PER_HOOFDSTUK + t.i;
    var open = missieOpen(mi);
    var gedaan = mi <= hoogsteGehaald();
    var volgende = mi === volgendeMissie();
    var baas = (t.i === PER_HOOFDSTUK - 1);
    var rand = T.cursor === t.i ? "#e9a93c"
      : (volgende ? (baas ? "#e0a12c" : "#7fd14f") : (baas ? "rgba(200,150,40,0.65)" : "rgba(52,90,44,0.4)"));
    tegelVlak(t,
      gedaan ? "rgba(214,236,205,0.95)" : (open ? "rgba(255,255,255,0.9)" : "rgba(126,138,124,0.3)"),
      rand);
    var mx = t.x + t.b / 2, my = t.y + t.h / 2;
    var maat = Math.min(t.b, t.h);
    // De baas van het hoofdstuk draagt een kroontje in de hoek.
    if (baas) {
      tekenKroon(t.x + t.b - t.b * 0.19, t.y + t.b * 0.17, t.b * 0.11,
        open ? "#e0a12c" : "rgba(92,102,90,0.65)");
    }
    if (!open) {
      tekenSlot(mx, my - 3, maat * 0.42, "rgba(58,72,56,0.8)");
      tekst(String(mi + 1), mx, t.y + t.h - 8, 11, "rgba(50,64,48,0.85)", 600, "center");
      return;
    }
    if (gedaan) {
      var gehaaldSterren = sterrenVan(mi);
      var beste = besteScoreVan(mi);
      tekst(String(mi + 1), mx, t.y + maat * 0.30, Math.min(13, maat * 0.22), "#20401f", 700, "center");
      tekenSterren(mx, t.y + maat * 0.66, gehaaldSterren, Math.max(5, maat * 0.13));
      if (beste > 0 && t.h > 56) {
        tekst(getalKort(beste), mx, t.y + t.h - 6, 9, "#5a7755", 600, "center");
      }
    } else {
      tekst(String(mi + 1), mx, my + maat * 0.18, Math.min(26, maat * 0.46), "#20401f", 800, "center");
    }
  }

  // ---------------------------------------------------------------- de kast
  function kastVachtTegels() {
    return raster(vachtenLijst().length, 3, Math.round(DH * 0.25), Math.round(DH * 0.58));
  }
  function kastSpulTegels() {
    return raster(spullenLijst().length, 3, Math.round(DH * 0.71), Math.round(DH * 0.87));
  }
  function kiesOfKoopVacht(vacht) {
    if (!vacht || !VOORTGANG) { klinkt("tik"); return; }
    if (vachtLijst().indexOf(vacht.naam) >= 0) {
      VOORTGANG.kiesVacht(vacht.naam);
      klinkt("tik");
      return;
    }
    klinkt((VOORTGANG.koopVacht && VOORTGANG.koopVacht(vacht.naam)) ? "vondst" : "tik");
    if (VOORTGANG.kiesVacht) VOORTGANG.kiesVacht(vacht.naam);
  }
  function koopSpulBij(naam) {
    if (!VOORTGANG || !VOORTGANG.koopSpul) { klinkt("tik"); return; }
    klinkt(VOORTGANG.koopSpul(naam) ? "vondst" : "tik");
  }
  function tekenKast() {
    menuKop("Tammi's kast", muntenVan() + " munten", T.kiesHoofdstuk);
    knopVlak(terugKnop(), "rgba(255,255,255,0.88)", "#2e6b2a", "< terug");
    tekstPassend("Vachten", DB / 2, Math.round(DH * 0.215), 13, "#3c5a37", 700, DB - 30);
    tekstPassend("Spullen", DB / 2, Math.round(DH * 0.675), 13, "#3c5a37", 700, DB - 30);

    var lijst = vachtenLijst();
    var heb = vachtLijst();
    var gekozen = vachtNaam();
    var tegels = kastVachtTegels();
    for (var i = 0; i < tegels.length; i++) {
      var t = tegels[i], v = lijst[i];
      if (!v) continue;
      var bezit = heb.indexOf(v.naam) >= 0;
      var isGekozen = (v.naam === gekozen);
      var kan = bezit || v.prijs <= muntenVan();
      tegelVlak(t, bezit ? "rgba(255,255,255,0.94)" : "rgba(246,248,242,0.86)",
        isGekozen ? "#e9a93c" : (kan ? "rgba(52,90,44,0.45)" : "rgba(120,128,116,0.45)"));
      var mx = t.x + t.b / 2;
      var portret = vachtBeeld("tammi-front", v.naam);
      if (portret && portret.width) {
        var ph = Math.min(t.h * 0.46, 48);
        var pb = ph * (portret.width / portret.height);
        s.drawImage(portret, mx - pb / 2, t.y + 10, pb, ph);
      }
      tekstPassend(v.titel, mx, t.y + t.h * 0.70, 12, "#20401f", 700, t.b - 8);
      tekstPassend(isGekozen ? "gedragen" : (bezit ? "kies deze" : v.prijs + " munten"),
        mx, t.y + t.h - 8, 11, isGekozen ? "#8a6a12" : "#4c6a47", 600, t.b - 8);
    }

    var spullen = spullenLijst();
    var voorraad = voorraadVan();
    var stegels = kastSpulTegels();
    for (var j = 0; j < stegels.length; j++) {
      var st = stegels[j], sp = spullen[j];
      if (!sp) continue;
      var betaalbaar = sp.prijs <= muntenVan();
      tegelVlak(st, "rgba(255,255,255,0.94)", betaalbaar ? "rgba(52,90,44,0.45)" : "rgba(120,128,116,0.45)");
      var sx = st.x + st.b / 2;
      tekstPassend(sp.titel, sx, st.y + 22, 13, "#20401f", 700, st.b - 8);
      tekstPassend(sp.uitleg, sx, st.y + 38, 10, "#5a7755", 500, st.b - 8);
      tekstPassend(sp.prijs + " munten", sx, st.y + 56, 12, betaalbaar ? "#2e6b2a" : "#8a6a12", 700, st.b - 8);
      if ((voorraad[sp.naam] | 0) > 0) {
        tekstPassend("in je zak: " + (voorraad[sp.naam] | 0), sx, st.y + st.h - 8, 10, "#8a6a12", 600, st.b - 8);
      }
    }

    tekstPassend(AANRAAK ? "tik een vacht of een spul aan" : "tik aan om te kopen; Escape gaat terug",
      DB / 2, DH - 14, 13, "#3c5a37", 500, DB - 16);
  }

  function tekenGehaald() {
    s.fillStyle = "rgba(14,26,14,0.55)"; s.fillRect(0, 0, DB, DH);
    s.fillStyle = "#f2f6ea";
    rond(DB / 2, DH / 2 - 10, 250, 132, 16); s.fill();
    var laatste = T.mi >= MISSIES.length - 1;
    tekst(laatste ? "Alle missies gehaald!" : "Missie gehaald!", DB / 2, DH / 2 - 68, 30, "#20401f", 800, "center");
    // de sterren voor deze missie
    var sterren = sterrenVoor(MISSIES[T.mi], T.tijd);
    if (sterren > 0) tekenSterren(DB / 2, DH / 2 - 34, sterren, 13);
    tekst("Schatten " + T.gedaan + " / " + MISSIES[T.mi].schatten + "   .   Punten " + T.score, DB / 2, DH / 2 + 2, 18, "#3c5a37", 600, "center");
    var beste = Math.max(besteScoreVan(T.mi), T.score);
    if (beste > 0) tekst("Beste score voor deze missie: " + beste, DB / 2, DH / 2 + 24, 12, "#5a7755", 600, "center");
    if (T.verdient > 0) tekst("+" + T.verdient + " munten", DB / 2, DH / 2 + 43, 14, "#a8761c", 800, "center");
    s.fillStyle = "#2e6b2a";
    rond(DB / 2, DH / 2 + 62, 140, 24, 13); s.fill();
    tekst(laatste ? "Afronden" : "Volgende missie", DB / 2, DH / 2 + 70, 18, "#fff", 700, "center");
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

  // ---------------------------------------------------------------- pauze
  function pauzeDoorgaanKnop() {
    return { x: DB / 2, y: DH / 2 + 20, b: Math.min(200, DB - 60), h: 34 };
  }
  function pauzeMenuKnop() {
    return { x: DB / 2, y: DH / 2 + 66, b: Math.min(200, DB - 60), h: 28 };
  }
  function tekenPauze() {
    s.fillStyle = "rgba(10,16,10,0.58)";
    s.fillRect(0, 0, DB, DH);
    s.fillStyle = "#f2f6ea";
    rond(DB / 2, DH / 2, Math.min(280, DB - 24), 150, 18); s.fill();
    tekst("Gepauzeerd", DB / 2, DH / 2 - 44, 28, "#20401f", 800, "center");
    tekst("De klok staat stil", DB / 2, DH / 2 - 18, 14, "#3c5a37", 500, "center");
    var d = pauzeDoorgaanKnop();
    s.fillStyle = "#2e6b2a";
    rond(d.x, d.y, d.b / 2, d.h / 2, 14); s.fill();
    tekst("Doorgaan", d.x, d.y + 6, 18, "#fff", 700, "center");
    var m2 = pauzeMenuKnop();
    s.fillStyle = "rgba(52,90,44,0.12)";
    rond(m2.x, m2.y, m2.b / 2, m2.h / 2, 12); s.fill();
    tekst("Naar het menu", m2.x, m2.y + 5, 14, "#2e6b2a", 600, "center");
    tekst("Je missie wordt bewaard", DB / 2, DH / 2 + 100, 12, "#5a7755", 500, "center");
  }
  function inKnop(knop, p) {
    return p.x >= knop.x - knop.b / 2 && p.x <= knop.x + knop.b / 2 &&
           p.y >= knop.y - knop.h / 2 && p.y <= knop.y + knop.h / 2;
  }

  // ---------------------------------------------------------------- spelbesturing
  var laatste = 0;
  function stap(nu) {
    var dt = Math.min(0.05, (nu - laatste) / 1000 || 0);
    laatste = nu;
    // Gepauzeerd: de klok staat stil, maar het beeld blijft staan.
    if (T.gepauzeerd && klaarMetLaden) { teken(); requestAnimationFrame(stap); return; }
    if (!klaarMetLaden) {
      s.setTransform(DPR, 0, 0, DPR, 0, 0);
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
      klinkt("afgelopen");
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
        // Een grote schat graaft bijna twee keer zo lang; met de schop erbij juist snel.
        var graafTempo = (doel.groot ? 0.47 : 0.85) * (T.schop > 0 ? 2.2 : 1);
        t.graaf += dt * graafTempo;
        if (stappen % 3 === 0) {
          T.kluiten.push({ x: doel.x + tussen(Math.random, -12, 12), y: doel.y + tussen(Math.random, -8, 8),
            vx: tussen(Math.random, -40, 40), vy: tussen(Math.random, -90, -30),
            r: tussen(Math.random, 1.6, 3.6), k: kies(Math.random, ["132,96,52", "158,118,68", "110,80,44"]), leven: 1 });
        }
        doel.gat = Math.min(1, doel.gat + dt * graafTempo);
        if (t.graaf >= 0.5 && t.graaf < 0.5 + dt * 0.85 * 2) klinkt("graven");
        if (t.graaf >= 1) {
          doel.op = true;
          klinkt("vondst");
          T.gedaan++;
          var punten = (doel.groot ? 250 : 100) + Math.round(T.tijd);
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
            klinkt("gehaald");
            // Deze missie is gehaald: de volgende gaat open, en sterren, score en
            // munten worden onthouden.
            var gehaaldSterren = sterrenVoor(MISSIES[T.mi], T.tijd);
            T.verdient = 0;
            if (VOORTGANG) {
              VOORTGANG.gehaald(T.mi, gehaaldSterren, T.score);
              if (VOORTGANG.beloon) {
                var groteSchatten = MISSIES[T.mi].baas ? T.gedaan : 0;
                T.verdient = VOORTGANG.beloon(T.gedaan, groteSchatten, gehaaldSterren, !!T.dag);
              }
              if (T.dag && VOORTGANG.dagGehaald) VOORTGANG.dagGehaald();
            }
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
    if (T.kaars > 0) T.kaars = Math.max(0, T.kaars - dt);
    if (T.schop > 0) T.schop = Math.max(0, T.schop - dt);
    if (T.meldingTijd > 0) T.meldingTijd = Math.max(0, T.meldingTijd - dt);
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
  // Gepauzeerd: alleen de twee knoppen van het pauzescherm doen iets.
  function pauzeAanraak(p) {
    if (inKnop(pauzeMenuKnop(), p)) {
      bewaarBezig();
      T.gepauzeerd = false;
      T.stand = "start";
      klinkt("tik");
      return true;
    }
    // Overal elders tikken gaat verder waar je was.
    T.gepauzeerd = false;
    klinkt("tik");
    return true;
  }
  function bewaarBezig() {
    if (VOORTGANG && VOORTGANG.bewaarBezig) VOORTGANG.bewaarBezig(snapschot());
  }

  doek.addEventListener("pointerdown", function (e) {
    doek.setPointerCapture && doek.setPointerCapture(e.pointerId);
    var p = doekPunt(e);
    // Laadscherm: "Speel toch"-knop
    if (!klaarMetLaden) {
      if (performance.now() - beeldLaadStart > 5000) { zetKlaar(); }
      return;
    }
    if (T.stand === "start") {
      var knoppen = startKnoppen();
      if (inTegel(knoppen.verder, p)) { startVolgende(); return; }
      if (knoppen.dag && inTegel(knoppen.dag, p)) { startDag(); return; }
      if (VOORTGANG && knoppen.kast && inTegel(knoppen.kast, p)) { klinkt("tik"); T.stand = "kast"; return; }
      var ht = hoofdstukTegels();
      for (var i = 0; i < ht.length; i++) {
        if (inTegel(ht[i], p)) { openHoofdstuk(ht[i].i); return; }
      }
      return;
    }
    if (T.stand === "kast") {
      if (inTegel(terugKnop(), p)) { klinkt("tik"); T.stand = "start"; return; }
      var vt = kastVachtTegels();
      for (var v = 0; v < vt.length; v++) {
        if (inTegel(vt[v], p)) { kiesOfKoopVacht(vachtenLijst()[v]); return; }
      }
      var stt = kastSpulTegels();
      for (var w = 0; w < stt.length; w++) {
        if (inTegel(stt[w], p)) { koopSpulBij(spullenLijst()[w].naam); return; }
      }
      return;
    }
    if (T.stand === "missies") {
      if (inTegel(terugKnop(), p)) { T.stand = "start"; return; }
      var mt = missieTegels();
      for (var j = 0; j < mt.length; j++) {
        if (inTegel(mt[j], p)) { kiesMissie(mt[j].i); return; }
      }
      return;
    }
    if (T.gepauzeerd && T.stand === "spelen") { pauzeAanraak(p); return; }
    if (T.stand === "gehaald") { volgende(); return; }
    if (T.stand === "afgelopen") { window.spelOpnieuw(); return; }
    var spulK = spulKnoppen();
    for (var sk = 0; sk < spulK.length; sk++) {
      if (knopGeraakt(spulK[sk], p)) { gebruikSpul(spulK[sk].naam); return; }
    }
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
    // Een nieuwe missie begint schoon: een oude bewaarde missie vervalt.
    if (VOORTGANG && VOORTGANG.wisBezig) VOORTGANG.wisBezig();
    T.bewaard = null;
    maakMissie(T.gekozen);
  }
  function volgende() {
    if (T.mi >= MISSIES.length - 1) { window.spelOpnieuw(); return; }
    var bewaard = T.totaal + T.score;
    if (VOORTGANG && VOORTGANG.wisBezig) VOORTGANG.wisBezig();
    maakMissie(T.mi + 1);
    T.totaal = bewaard;
    T.score = 0;
    Speelhal.bezig(T.totaal);
  }

  window.spelOpnieuw = function () {
    T.score = 0; T.totaal = 0;
    T.stand = "start";
    T.cursor = Math.floor(volgendeMissie() / PER_HOOFDSTUK);
    laatste = 0;
  };

  // Alleen voor het maken van beeldmateriaal (opnamen en schermafbeeldingen):
  // hiermee kan een script de stand uitlezen. Het spel zelf gebruikt dit niet.
  window.TammiOpname = {
    stand: function () { return T; },
    schatten: function () { return T.schatten; },
    missie: function () { return MISSIES[T.mi]; },
    missies: function () { return MISSIES.length; },
    klaar: function () { return klaarMetLaden; },
    open: function (i) { return missieOpen(i); },
    kast: function () { return { munten: muntenVan(), vacht: vachtNaam(), voorraad: voorraadVan(), knoppen: spulKnoppen() }; },
    bewaar: function () { return snapschot(); },
    hervat: function (snap) { return hervat(snap); },
    pauze: function (aan) { T.gepauzeerd = !!aan; return T.gepauzeerd; },
    gepauzeerd: function () { return T.gepauzeerd; },
    dag: function () {
      if (!REGELS || !REGELS.dagMissie) return { vandaag: false, missie: -1 };
      return { vandaag: kanDag(),
        missie: REGELS.dagMissie(REGELS.dagNummer(Date.now()), hoogsteGehaald(), MISSIES.length) };
    },
    menu: function () { return { stand: T.stand, cursor: T.cursor, hoofdstuk: T.kiesHoofdstuk }; },
    zet: function (n) { T.gekozen = Math.max(0, Math.min(MISSIES.length - 1, n | 0)); },
    start: function (n) {
      if (typeof n === "number") T.gekozen = Math.max(0, Math.min(MISSIES.length - 1, n | 0));
      begin();
    }
  };

  T.cursor = Math.floor(volgendeMissie() / PER_HOOFDSTUK);
  T.kiesHoofdstuk = T.cursor;
  laatste = performance.now();
  requestAnimationFrame(stap);
})();
