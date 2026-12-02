// Monopoly met straten: echte straten, huur per eigendom, huizen, kanskaarten,
// de gevangenis en faillissement. Tegen één computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var STARTGELD = 1500, RONDE_START = 200;

  // soort: start, straat, kans, gemeenschap, belasting, trein, nuts, gevangenis, vrij, naar-gevangenis
  var BORD = [
    { s: "start", naam: "Start" },
    { s: "straat", naam: "Steenstraat", groep: "bruin", prijs: 60, huis: 50, huur: [2, 10, 30, 90, 160, 250] },
    { s: "gemeenschap", naam: "Algemeen Fonds" },
    { s: "straat", naam: "Zandstraat", groep: "bruin", prijs: 60, huis: 50, huur: [4, 20, 60, 180, 320, 450] },
    { s: "belasting", naam: "Inkomstenbelasting", bedrag: 200 },
    { s: "trein", naam: "Station Noord", prijs: 200 },
    { s: "straat", naam: "Dorpsstraat", groep: "lichtblauw", prijs: 100, huis: 50, huur: [6, 30, 90, 270, 400, 550] },
    { s: "kans", naam: "Kans" },
    { s: "straat", naam: "Brinkstraat", groep: "lichtblauw", prijs: 100, huis: 50, huur: [6, 30, 90, 270, 400, 550] },
    { s: "straat", naam: "Schoolstraat", groep: "lichtblauw", prijs: 120, huis: 50, huur: [8, 40, 100, 300, 450, 600] },
    { s: "gevangenis", naam: "Gevangenis (op bezoek)" },
    { s: "straat", naam: "Molenstraat", groep: "roze", prijs: 140, huis: 100, huur: [10, 50, 150, 450, 625, 750] },
    { s: "nuts", naam: "Elektriciteitsbedrijf", prijs: 150 },
    { s: "straat", naam: "Kerkstraat", groep: "roze", prijs: 140, huis: 100, huur: [10, 50, 150, 450, 625, 750] },
    { s: "straat", naam: "Marktstraat", groep: "roze", prijs: 160, huis: 100, huur: [12, 60, 180, 500, 700, 900] },
    { s: "trein", naam: "Station Oost", prijs: 200 },
    { s: "straat", naam: "Havenstraat", groep: "oranje", prijs: 180, huis: 100, huur: [14, 70, 200, 550, 750, 950] },
    { s: "gemeenschap", naam: "Algemeen Fonds" },
    { s: "straat", naam: "Kade", groep: "oranje", prijs: 180, huis: 100, huur: [14, 70, 200, 550, 750, 950] },
    { s: "straat", naam: "Singel", groep: "oranje", prijs: 200, huis: 100, huur: [16, 80, 220, 600, 800, 1000] },
    { s: "vrij", naam: "Vrij Parkeren" },
    { s: "straat", naam: "Parklaan", groep: "rood", prijs: 220, huis: 150, huur: [18, 90, 250, 700, 875, 1050] },
    { s: "kans", naam: "Kans" },
    { s: "straat", naam: "Boulevard", groep: "rood", prijs: 220, huis: 150, huur: [18, 90, 250, 700, 875, 1050] },
    { s: "straat", naam: "Plein", groep: "rood", prijs: 240, huis: 150, huur: [20, 100, 300, 750, 925, 1100] },
    { s: "trein", naam: "Station Zuid", prijs: 200 },
    { s: "straat", naam: "Stationsweg", groep: "geel", prijs: 260, huis: 150, huur: [22, 110, 330, 800, 975, 1150] },
    { s: "straat", naam: "Laan", groep: "geel", prijs: 260, huis: 150, huur: [22, 110, 330, 800, 975, 1150] },
    { s: "nuts", naam: "Waterleidingbedrijf", prijs: 150 },
    { s: "straat", naam: "Hofstraat", groep: "geel", prijs: 280, huis: 150, huur: [24, 120, 360, 850, 1025, 1200] },
    { s: "naar-gevangenis", naam: "Naar de gevangenis" },
    { s: "straat", naam: "Koningslaan", groep: "groen", prijs: 300, huis: 200, huur: [26, 130, 390, 900, 1100, 1275] },
    { s: "straat", naam: "Paleisstraat", groep: "groen", prijs: 300, huis: 200, huur: [26, 130, 390, 900, 1100, 1275] },
    { s: "gemeenschap", naam: "Algemeen Fonds" },
    { s: "straat", naam: "Vorstenlaan", groep: "groen", prijs: 320, huis: 200, huur: [28, 150, 450, 1000, 1200, 1400] },
    { s: "trein", naam: "Station West", prijs: 200 },
    { s: "kans", naam: "Kans" },
    { s: "straat", naam: "Westerlaan", groep: "donkerblauw", prijs: 350, huis: 200, huur: [35, 175, 500, 1100, 1300, 1500] },
    { s: "belasting", naam: "Luxebelasting", bedrag: 100 },
    { s: "straat", naam: "Herengracht", groep: "donkerblauw", prijs: 400, huis: 200, huur: [50, 200, 600, 1400, 1700, 2000] }
  ];
  var N = BORD.length;
  var GEEL = "geel";
  var GROEPEN = {};
  BORD.forEach(function (v, i) { if (v.groep) (GROEPEN[v.groep] = GROEPEN[v.groep] || []).push(i); });

  // Geld en eigendom
  var geld, pos, eigenaar, huizen, gevangen, vrijKaart, beurt, klaar, gewonnen, log, dobbel, dubbelsCount, begin, wacht;
  var KANS = [], FONDS = [], kansPunt, fondsPunt;

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:640px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function bouwKaarten() {
    KANS = [
      { t: "Ga naar Start en ontvang 200.", f: function (s) { pos[s] = 0; geld[s] += RONDE_START; verplaatstDoorKaart = true; } },
      { t: "Ga naar de Herengracht.", f: function (s) { pos[s] = 39; verplaatstDoorKaart = true; } },
      { t: "Bank betaalt u dividend: 50.", f: function (s) { geld[s] += 50; } },
      { t: "Betaal straatkosten: 40.", f: function (s) { betaal(s, 40, 0); } },
      { t: "Ga naar de gevangenis, langs Start.", f: function (s) { naarGevangenis(s); } },
      { t: "Ga drie vakken vooruit.", f: function (s) { var oud = pos[s]; pos[s] = (pos[s] + 3) % N; if (pos[s] < oud) geld[s] += RONDE_START; verplaatstDoorKaart = true; } },
      { t: "Kom gratis uit de gevangenis.", f: function (s) { vrijKaart[s] = true; } },
      { t: "U mag ieder huis voor 25 laten opknappen.", f: function (s) { betaal(s, 25 * telHuizen(s), 0); } }
    ];
    FONDS = [
      { t: "Ontvang 100.", f: function (s) { geld[s] += 100; } },
      { t: "Dokterskosten: betaal 50.", f: function (s) { betaal(s, 50, 0); } },
      { t: "Ga naar Start en ontvang 200.", f: function (s) { pos[s] = 0; geld[s] += RONDE_START; verplaatstDoorKaart = true; } },
      { t: "Erfenis: ontvang 100.", f: function (s) { geld[s] += 100; } },
      { t: "Betaal ziekenhuis: 100.", f: function (s) { betaal(s, 100, 0); } },
      { t: "Ontvang 25 rente.", f: function (s) { geld[s] += 25; } },
      { t: "Kom gratis uit de gevangenis.", f: function (s) { vrijKaart[s] = true; } },
      { t: "Verkoop aandelen: ontvang 50.", f: function (s) { geld[s] += 50; } }
    ];
    for (var i = KANS.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = KANS[i]; KANS[i] = KANS[j]; KANS[j] = t; }
    for (var k = FONDS.length - 1; k > 0; k--) { var l = Math.floor(Math.random() * (k + 1)); var u = FONDS[k]; FONDS[k] = FONDS[l]; FONDS[l] = u; }
    kansPunt = 0; fondsPunt = 0;
  }
  function telHuizen(s) { var n = 0, i; for (i = 0; i < N; i++) if (eigenaar[i] === s && huizen[i]) n += huizen[i]; return n; }

  function bezitGroep(groep, s) {
    var leden = GROEPEN[groep] || [];
    for (var i = 0; i < leden.length; i++) if (eigenaar[leden[i]] !== s) return false;
    return leden.length > 0;
  }
  function telTreinen(s) { var n = 0, i; for (i = 0; i < N; i++) if (BORD[i].s === "trein" && eigenaar[i] === s) n++; return n; }
  function telNuts(s) { var n = 0, i; for (i = 0; i < N; i++) if (BORD[i].s === "nuts" && eigenaar[i] === s) n++; return n; }

  // huur van een straat gegeven huisniveau en of de eigenaar de hele groep heeft
  function straatHuur(i, niveau, heleGroep) {
    var h = BORD[i].huur;
    if (niveau === 0) return heleGroep ? h[0] * 2 : h[0];
    return h[niveau];
  }
  function treinHuur(n) { return [0, 25, 50, 100, 200][n] || 200; }
  function nutsHuur(n, ogen) { return ogen * (n >= 2 ? 10 : 4); }

  function huurVoor(i, ogen) {
    var s = eigenaar[i];
    var v = BORD[i];
    if (v.s === "straat") return straatHuur(i, huizen[i], bezitGroep(v.groep, s));
    if (v.s === "trein") return treinHuur(telTreinen(s));
    if (v.s === "nuts") return nutsHuur(telNuts(s), ogen || 7);
    return 0;
  }

  function betaal(s, bedrag, naar) {
    geld[s] -= bedrag;
    if (naar) geld[naar] += bedrag;
  }
  function naarGevangenis(s) { pos[s] = 10; gevangen[s] = 0; }

  function nieuw() {
    geld = { 1: STARTGELD, 2: STARTGELD };
    pos = { 1: 0, 2: 0 };
    eigenaar = new Array(N).fill(0);
    huizen = new Array(N).fill(0);
    gevangen = { 1: null, 2: null };       // null = vrij, anders {pogingen}
    vrijKaart = { 1: false, 2: false };
    beurt = 1; klaar = false; gewonnen = false; log = []; dobbel = 0; dubbelsCount = 0; begin = Date.now(); wacht = null;
    bouwKaarten();
    klad.textContent = "Dobbel, koop straten, bouw huizen en maak de tegenstander failliet.";
    Speelhal.bezig(STARTGELD);
    teken();
  }

  var nogEens = false, verplaatstDoorKaart = false;
  function gooiSpeler() {
    if (klaar || beurt !== 1 || wacht) return;
    var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
    dobbel = a + b;
    var dubbel = a === b;
    if (gevangen[1] !== null) { nogEens = false; return uitGevangenis(1, dubbel, dobbel); }
    dubbelsCount = dubbel ? dubbelsCount + 1 : 0;
    if (dubbelsCount >= 3) { log.unshift("Drie keer dubbel: naar de gevangenis!"); naarGevangenis(1); dubbelsCount = 0; nogEens = false; return beeindigBeurt(1); }
    nogEens = dubbel;
    verplaats(1, dobbel);
  }
  function verplaats(s, ogen) {
    var oud = pos[s];
    pos[s] = (pos[s] + ogen) % N;
    if (pos[s] < oud) { geld[s] += RONDE_START; log.unshift(persoon(s) + " langs Start (+200)."); }
    Speelhal.bezig(geld[1]);
    vindUit(s);
  }
  // verwerk de plek waar de speler staat; kans/ fonds kunnen nog een keer verplaatsen
  function vindUit(s) {
    verplaatstDoorKaart = false;
    for (var tel = 0; tel < 6; tel++) {
      var v = BORD[pos[s]];
      if (v.s === "straat" || v.s === "trein" || v.s === "nuts") {
        if (eigenaar[pos[s]] === 0) return koopKeuze(s, pos[s]);
        if (eigenaar[pos[s]] !== s) {
          var h = huurVoor(pos[s], dobbel);
          betaal(s, h, eigenaar[pos[s]]);
          log.unshift(persoon(s) + " betaalt " + h + " huur aan " + persoon(eigenaar[pos[s]]) + " (" + v.naam + ").");
          if (controleerBankroet()) return;
        }
        return beeindigBeurt(s);
      }
      if (v.s === "belasting") { betaal(s, v.bedrag, 0); log.unshift(persoon(s) + " betaalt " + v.bedrag + " belasting."); if (controleerBankroet()) return; return beeindigBeurt(s); }
      if (v.s === "naar-gevangenis") { naarGevangenis(s); log.unshift(persoon(s) + " gaat naar de gevangenis."); return beeindigBeurt(s); }
      if (v.s === "kans") { var kaart = KANS[kansPunt++ % KANS.length]; log.unshift("Kans: " + kaart.t); kaart.f(s); if (controleerBankroet()) return; if (verplaatstDoorKaart) continue; return beeindigBeurt(s); }
      if (v.s === "gemeenschap") { var k2 = FONDS[fondsPunt++ % FONDS.length]; log.unshift("Algemeen Fonds: " + k2.t); k2.f(s); if (controleerBankroet()) return; if (verplaatstDoorKaart) continue; return beeindigBeurt(s); }
      return beeindigBeurt(s);   // start, gevangenis of vrij parkeren
    }
    return beeindigBeurt(s);
  }
  function koopKeuze(s, i) {
    if (s === 1) { wacht = { i: i }; teken(); return; }
    var v = BORD[i], buffer = 120 + v.prijs * 0.1;
    if (geld[2] >= v.prijs + buffer) { geld[2] -= v.prijs; eigenaar[i] = 2; log.unshift("Computer koopt " + v.naam + " voor " + v.prijs + "."); }
    else log.unshift("Computer laat " + v.naam + " staan.");
    return beeindigBeurt(2);
  }
  function koopNu() { if (!wacht) return; var w = wacht; wacht = null; geld[1] -= BORD[w.i].prijs; eigenaar[w.i] = 1; log.unshift("Je koopt " + BORD[w.i].naam + " voor " + BORD[w.i].prijs + "."); Speelhal.bezig(geld[1]); if (!controleerBankroet()) beeindigBeurt(1); }
  function laatStaan() { if (!wacht) return; var w = wacht; wacht = null; log.unshift("Je laat " + BORD[w.i].naam + " staan."); beeindigBeurt(1); }

  function beeindigBeurt(s) {
    if (klaar) return;
    if (s === 1) {
      if (nogEens) { beurt = 1; teken(); return; }
      beurt = 2; teken(); setTimeout(computerBeurt, 400); return;
    }
    if (nogEens) { beurt = 2; teken(); setTimeout(computerBeurt, 400); return; }
    beurt = 1; dubbelsCount = 0; teken();
  }

  function computerBeurt() {
    if (klaar || beurt !== 2) return;
    var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
    dobbel = a + b;
    var dubbel = a === b;
    if (gevangen[2] !== null) { nogEens = false; return uitGevangenis(2, dubbel, dobbel); }
    bouwComputer();
    dubbelsCount = dubbel ? dubbelsCount + 1 : 0;
    if (dubbelsCount >= 3) { log.unshift("Computer drie keer dubbel: naar de gevangenis."); naarGevangenis(2); dubbelsCount = 0; nogEens = false; return beeindigBeurt(2); }
    nogEens = dubbel;
    verplaats(2, dobbel);
  }

  function uitGevangenis(s, dubbel, ogen) {
    if (vrijKaart[s]) { vrijKaart[s] = false; gevangen[s] = null; log.unshift(persoon(s) + " gebruikt de kaart 'uit de gevangenis'."); return verplaats(s, ogen); }
    if (dubbel) { gevangen[s] = null; log.unshift(persoon(s) + " gooit dubbel en komt vrij."); return verplaats(s, ogen); }
    gevangen[s] = (gevangen[s] || 0) + 1;
    if (gevangen[s] >= 3) { betaal(s, 50, 0); gevangen[s] = null; log.unshift(persoon(s) + " betaalt 50 en komt vrij."); return verplaats(s, ogen); }
    log.unshift(persoon(s) + " blijft in de gevangenis.");
    if (controleerBankroet()) return;
    return beeindigBeurt(s);
  }

  function bouwComputer() {
    // computer bouwt een huisje als hij een hele groep bezit en genoeg geld heeft
    for (var g in GROEPEN) {
      if (!bezitGroep(g, 2)) continue;
      var leden = GROEPEN[g];
      for (var i = 0; i < leden.length; i++) {
        var idx = leden[i], v = BORD[idx];
        if (huizen[idx] < 5 && geld[2] >= v.huis + 200) { geld[2] -= v.huis; huizen[idx]++; log.unshift("Computer bouwt op " + v.naam + "."); return; }
      }
    }
  }
  function kanBouwen() {
    for (var g in GROEPEN) {
      if (!bezitGroep(g, 1)) continue;
      var leden = GROEPEN[g];
      for (var i = 0; i < leden.length; i++) { var idx = leden[i]; if (huizen[idx] < 5) return idx; }
    }
    return -1;
  }
  function bouwSpeler() {
    if (klaar || beurt !== 1) return;
    var idx = kanBouwen();
    if (idx < 0) return;
    var v = BORD[idx];
    if (geld[1] < v.huis) { klad.textContent = "Je hebt niet genoeg geld voor een huisje."; return; }
    geld[1] -= v.huis; huizen[idx]++;
    log.unshift("Je bouwt op " + v.naam + " (" + (huizen[idx] === 5 ? "hotel" : huizen[idx] + " huis") + ").");
    Speelhal.bezig(geld[1]);
    if (controleerBankroet()) return;
    teken();
  }

  function controleerBankroet() {
    if (geld[1] < 0) { return einde(false, "Je bent failliet."); }
    if (geld[2] < 0) { return einde(true, "De tegenstander is failliet!"); }
    return false;
  }

  function persoon(s) { return s === 1 ? "Jij" : "Computer"; }
  function teken() {
    scherm.innerHTML = "";
    var bordEl = document.createElement("div");
    bordEl.className = "grid";
    bordEl.style.gridTemplateColumns = "repeat(10, 1fr)";
    bordEl.style.gap = "3px";
    bordEl.style.maxWidth = "620px";
    for (var i = 0; i < N; i++) {
      var v = BORD[i], vak = document.createElement("div");
      var rand = "#e6e8f0", bg = "#fff";
      if (eigenaar[i] === 1) { rand = "#2563eb"; bg = "#eaf0ff"; }
      else if (eigenaar[i] === 2) { rand = "#c0272d"; bg = "#fdebed"; }
      if (v.s === "start") bg = "#d8f3e2";
      if (v.s === "gevangenis" || v.s === "naar-gevangenis") bg = "#f4d9d9";
      vak.style.cssText = "border:2px solid " + rand + ";background:" + bg + ";border-radius:6px;padding:2px;" +
        "min-height:52px;font:600 .56rem system-ui;color:#1f2937;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:1px;";
      var naam = document.createElement("span"); naam.textContent = v.naam; vak.appendChild(naam);
      if (v.prijs) { var pr = document.createElement("span"); pr.style.color = "#6b7280"; pr.textContent = "€" + v.prijs; vak.appendChild(pr); }
      if (v.groep) { var kleur = document.createElement("span"); kleur.textContent = "•".repeat(huizen[i] || 0) || ""; kleur.style.color = kleurVan(v.groep); vak.appendChild(kleur); }
      var tokens = "";
      if (pos[1] === i) tokens += " ♥";
      if (pos[2] === i) tokens += " ♠";
      if (tokens) { var tk = document.createElement("span"); tk.textContent = tokens.trim(); tk.style.fontSize = ".8rem"; vak.appendChild(tk); }
      bordEl.appendChild(vak);
    }
    scherm.appendChild(bordEl);

    var balk = document.createElement("div");
    balk.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center";
    if (wacht) {
      var kb = document.createElement("button"); kb.type = "button"; kb.className = "knopje klein";
      kb.textContent = "Koop " + BORD[wacht.i].naam + " (€" + BORD[wacht.i].prijs + ")";
      kb.addEventListener("click", koopNu); balk.appendChild(kb);
      var lb = document.createElement("button"); lb.type = "button"; lb.className = "knopje klein";
      lb.textContent = "Laat staan"; lb.addEventListener("click", laatStaan); balk.appendChild(lb);
    } else {
      var gb = document.createElement("button"); gb.type = "button"; gb.className = "knopje klein"; gb.textContent = "Dobbelen";
      gb.disabled = klaar || beurt !== 1; gb.addEventListener("click", gooiSpeler); balk.appendChild(gb);
      var idx = kanBouwen();
      if (idx >= 0 && !klaar) {
        var bb = document.createElement("button"); bb.type = "button"; bb.className = "knopje klein";
        bb.textContent = "Bouw huisje (€" + BORD[idx].huis + ")"; bb.disabled = geld[1] < BORD[idx].huis;
        bb.addEventListener("click", bouwSpeler); balk.appendChild(bb);
      }
    }
    scherm.appendChild(balk);

    var stand = document.createElement("div");
    stand.style.cssText = "display:flex;gap:10px;font:700 .9rem system-ui";
    var j1 = document.createElement("span"); j1.textContent = "Jij: €" + geld[1]; j1.style.color = "#2563eb"; stand.appendChild(j1);
    var j2 = document.createElement("span"); j2.textContent = "Computer: €" + geld[2]; j2.style.color = "#c0272d"; stand.appendChild(j2);
    scherm.appendChild(stand);
    if (log.length) {
      var uit = document.createElement("div");
      uit.style.cssText = "font:600 .8rem system-ui;color:#6b7280;white-space:pre-line;text-align:center;max-width:600px";
      uit.textContent = log.slice(0, 6).join("\n");
      scherm.appendChild(uit);
    }
  }
  function kleurVan(groep) {
    return { bruin: "#8b5e3c", lichtblauw: "#7ec8e3", roze: "#d16ba5", oranje: "#e08a2b", rood: "#c0272d", geel: "#e0c22b", groen: "#2f9e44", donkerblauw: "#2b4bb5" }[groep] || "#888";
  }

  function einde(win, tekst) {
    klaar = true; gewonnen = win; wacht = null;
    klad.textContent = tekst;
    teken();
    Speelhal.klaar({ score: Math.max(0, geld[1]), gewonnen: win, tijdMs: Date.now() - begin, detail: tekst + " Eindkas: " + Math.max(0, geld[1]) + "." });
  }

  window.spelRegels = {
    BORD: BORD, GROEPEN: GROEPEN,
    straatHuur: straatHuur, treinHuur: treinHuur, nutsHuur: nutsHuur,
    eigenaar: function (i) { return eigenaar[i]; },
    huizen: function (i) { return huizen[i]; },
    geld: function (s) { return geld[s]; },
    bezitGroep: bezitGroep,
    koop: function (i, s) { eigenaar[i] = s; },
    zetHuis: function (i, n) { huizen[i] = n; },
    huurNu: function (i, ogen) { return huurVoor(i, ogen); }
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
