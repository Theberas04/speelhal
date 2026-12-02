// Backgammon: dobbelstenen plus strategie; breng al je vijftien stenen naar huis.
// Echte backgammonregels: beginopstelling met 15 stenen per speler, twee dobbelstenen
// (dubbel = vier keer zetten), slaan op de lat (blot), gedwongen zetten, uitgooien
// pas als alles thuis staat, mars/mars gagné en (waar van toepassing) de verdubbelaar.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PUNTEN = 24, STENEN = 15;
  var KUBUS_SPEL = false; // true => verdubbelaar actief

  // st.punten[i] > 0 = wit (jij), < 0 = zwart (computer). De lat staat los van het bord.
  var st, rest, beurt, gekozen, klaar, begin, zettenTel, fase;
  var kubus, laatsteVerdubbelaar, aanbod;

  var doos = document.createElement("div");
  doos.style.textAlign = "center";
  vlak.appendChild(doos);
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);

  // ---------------- spellogica ----------------
  function kopie(s) {
    return { punten: s.punten.slice(), latW: s.latW, latZ: s.latZ, afW: s.afW, afZ: s.afZ };
  }
  function tekenVan(wit) { return wit ? 1 : -1; }
  function alleThuis(s, wit) {
    if (wit) {
      if (s.latW > 0) return false;
      for (var i = 6; i < PUNTEN; i++) if (s.punten[i] > 0) return false;
    } else {
      if (s.latZ > 0) return false;
      for (var j = 0; j < 18; j++) if (s.punten[j] < 0) return false;
    }
    return true;
  }
  // mag je met dobbelsteen d van punt p uitgooien? (hogere worp mag precies uitgooien)
  function magUit(s, p, d, wit) {
    var afstand = wit ? (p + 1) : (PUNTEN - p);
    if (d === afstand) return true;
    if (d > afstand) {
      if (wit) { for (var q = p + 1; q <= 5; q++) if (s.punten[q] > 0) return false; }
      else { for (var r = p - 1; r >= 18; r--) if (s.punten[r] < 0) return false; }
      return true;
    }
    return false;
  }
  // alle losse zetten met dobbelsteen d
  function legaleLosse(s, wit, d) {
    var uit = [], i, naar;
    if (wit) {
      if (s.latW > 0) { // een geslagen steen moet eerst vanaf de lat terugkomen
        naar = d - 1;
        if (s.punten[naar] >= -1) uit.push({ van: "lat", naar: naar, die: d, slaat: s.punten[naar] === -1 });
        return uit;
      }
      for (i = 0; i < PUNTEN; i++) if (s.punten[i] > 0) {
        naar = i - d;
        if (naar >= 0) {
          if (s.punten[naar] >= -1) uit.push({ van: i, naar: naar, die: d, slaat: s.punten[naar] === -1 });
        } else if (alleThuis(s, true) && magUit(s, i, d, true)) {
          uit.push({ van: i, naar: "thuis", die: d, slaat: false });
        }
      }
    } else {
      if (s.latZ > 0) {
        naar = PUNTEN - d;
        if (s.punten[naar] <= 1) uit.push({ van: "lat", naar: naar, die: d, slaat: s.punten[naar] === 1 });
        return uit;
      }
      for (i = 0; i < PUNTEN; i++) if (s.punten[i] < 0) {
        naar = i + d;
        if (naar <= PUNTEN - 1) {
          if (s.punten[naar] <= 1) uit.push({ van: i, naar: naar, die: d, slaat: s.punten[naar] === 1 });
        } else if (alleThuis(s, false) && magUit(s, i, d, false)) {
          uit.push({ van: i, naar: "thuis", die: d, slaat: false });
        }
      }
    }
    return uit;
  }
  function pasToe(s, z, wit) {
    var n = kopie(s), t = tekenVan(wit);
    if (z.van === "lat") { if (wit) n.latW--; else n.latZ--; }
    else n.punten[z.van] -= t;
    if (z.naar === "thuis") { if (wit) n.afW++; else n.afZ++; return n; }
    if (z.slaat) { n.punten[z.naar] = 0; if (wit) n.latZ++; else n.latW++; }
    n.punten[z.naar] += t;
    return n;
  }
  function sleutel(s, wit) {
    return s.punten.join(",") + "|" + s.latW + "," + s.latZ + "," + s.afW + "," + s.afZ + "|" + (wit ? "w" : "z");
  }
  // langste reeks zetten (zoveel mogelijk dobbelstenen benutten), met memo
  function zoekReeks(s, wit, dobbel, memo) {
    var k = sleutel(s, wit) + "#" + dobbel.slice().sort().join(",");
    if (memo[k]) return memo[k];
    var beste = [], gezien = {}, i;
    for (i = 0; i < dobbel.length; i++) {
      var v = dobbel[i];
      if (gezien[v]) continue;
      gezien[v] = true;
      var over = dobbel.slice(); over.splice(i, 1);
      var ms = legaleLosse(s, wit, v);
      for (var j = 0; j < ms.length; j++) {
        var s2 = pasToe(s, ms[j], wit);
        var staart = zoekReeks(s2, wit, over, memo);
        var reeks = [ms[j]].concat(staart);
        if (reeks.length > beste.length) beste = reeks;
      }
    }
    memo[k] = beste;
    return beste;
  }
  function maxLengte(s, wit, dobbel) { return zoekReeks(s, wit, dobbel, {}).length; }
  // alleen zetten die tot het maximum aantal dobbelstenen leiden (gedwongen zetten)
  function toegestaneZetten(s, wit, dobbel) {
    var M = maxLengte(s, wit, dobbel), uit = [], uniq = {}, i;
    if (M === 0) return uit;
    for (i = 0; i < dobbel.length; i++) {
      var v = dobbel[i];
      if (uniq[v]) continue;
      uniq[v] = true;
      var over = dobbel.slice(); over.splice(i, 1);
      var ms = legaleLosse(s, wit, v);
      for (var j = 0; j < ms.length; j++) {
        var s2 = pasToe(s, ms[j], wit);
        if (1 + zoekReeks(s2, wit, over, {}).length === M) uit.push(ms[j]);
      }
    }
    return uit;
  }
  function worp() {
    var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
    return a === b ? [a, a, a, a] : [a, b];
  }
  function pipWit(s) {
    var p = 0, i;
    for (i = 0; i < PUNTEN; i++) if (s.punten[i] > 0) p += s.punten[i] * (i + 1);
    return p + s.latW * 25;
  }
  function pipZwart(s) {
    var p = 0, i;
    for (i = 0; i < PUNTEN; i++) if (s.punten[i] < 0) p += -s.punten[i] * (PUNTEN - i);
    return p + s.latZ * 25;
  }
  // mars = 2, mars gagné = 3, anders 1
  function puntenVoor(s, witWint) {
    if (witWint) {
      for (var i = 0; i < 6; i++) if (s.punten[i] < 0) return 3;
      if (s.latZ > 0) return 3;
      return s.afZ === 0 ? 2 : 1;
    }
    for (var j = 18; j < PUNTEN; j++) if (s.punten[j] > 0) return 3;
    if (s.latW > 0) return 3;
    return s.afW === 0 ? 2 : 1;
  }
  function heuristiek(s2, wit, z) {
    var sc = 0;
    if (z.slaat) sc += 12;
    if (z.naar === "thuis") sc += 10;
    if (z.van === "lat") sc += 6;
    if (z.van !== "lat" && z.naar !== "thuis") {
      if (wit) {
        if (s2.punten[z.naar] === 1) sc -= 6;
        if (s2.punten[z.van] === 1) sc -= 3;
        sc += (z.van - z.naar) * 0.4;
      } else {
        if (s2.punten[z.naar] === -1) sc -= 6;
        if (s2.punten[z.van] === -1) sc -= 3;
        sc += (z.naar - z.van) * 0.4;
      }
    } else if (z.van === "lat") {
      sc += 0.5;
    }
    return sc;
  }

  // ---------------- beurtverloop ----------------
  function nieuw() {
    st = { punten: new Array(PUNTEN).fill(0), latW: 0, latZ: 0, afW: 0, afZ: 0 };
    st.punten[23] = 2; st.punten[12] = 5; st.punten[7] = 3; st.punten[5] = 5;   // wit (jij)
    st.punten[0] = -2; st.punten[11] = -5; st.punten[16] = -3; st.punten[18] = -5; // zwart
    rest = []; beurt = "w"; gekozen = null; klaar = false; begin = Date.now(); zettenTel = 0; fase = "gooi";
    kubus = 1; laatsteVerdubbelaar = null; aanbod = null;
    Speelhal.bezig(0);
    teken();
  }
  function eindig(witWint, reden) {
    if (klaar) return;
    klaar = true;
    var basis = puntenVoor(st, witWint);
    var score = basis * kubus;
    var naam = basis === 3 ? "mars gagné (3x)" : (basis === 2 ? "mars (2x)" : "gewone winst");
    Speelhal.klaar({
      score: score, gewonnen: witWint, tijdMs: Date.now() - begin, zetten: zettenTel,
      detail: (witWint ? "Jij wint" : "De computer wint") + " met " + naam +
        (kubus > 1 ? ", kubus " + kubus : "") + ". " + (reden || "")
    });
  }
  function naZetWit(z) {
    zettenTel++;
    teken();
    if (st.afW === STENEN) return eindig(true, "Alles uitgespeeld.");
    if (!toegestaneZetten(st, true, rest).length) return eindBeurtWit();
  }
  function doeZetWit(z) {
    st = pasToe(st, z, true);
    var k = rest.indexOf(z.die); if (k >= 0) rest.splice(k, 1);
    gekozen = null;
    Speelhal.bezig(zettenTel + 1);
    naZetWit(z);
  }
  function gooiWit() {
    if (klaar || beurt !== "w" || fase !== "gooi" || aanbod) return;
    rest = worp(); fase = "zet"; gekozen = null;
    if (!toegestaneZetten(st, true, rest).length) {
      kop.textContent = "Geen zet mogelijk; je beurt gaat voorbij.";
      teken();
      setTimeout(eindBeurtWit, 700);
      return;
    }
    teken();
  }
  function eindBeurtWit() {
    if (klaar) return;
    gekozen = null; beurt = "z"; fase = "gooi";
    teken();
    setTimeout(computersBeurt, 350);
  }
  function computersBeurt() {
    if (klaar || beurt !== "z") return;
    aanbod = null;
    if (KUBUS_SPEL && magVerdubbelen(false) && pipZwart(st) + 14 < pipWit(st)) {
      aanbod = "z"; teken(); return; // de speler beslist straks
    }
    gooiZwart();
  }
  function gooiZwart() {
    if (klaar) return;
    fase = "zet";
    rest = worp();
    teken();
    setTimeout(speelZwart, 300);
  }
  function speelZwart() {
    if (klaar) return;
    var M = maxLengte(st, false, rest), zet = null, beste = -Infinity, uniq = {}, i;
    for (i = 0; i < rest.length; i++) {
      var v = rest[i];
      if (uniq[v]) continue;
      uniq[v] = true;
      var over = rest.slice(); over.splice(i, 1);
      var ms = legaleLosse(st, false, v);
      for (var j = 0; j < ms.length; j++) {
        var s2 = pasToe(st, ms[j], false);
        if (1 + zoekReeks(s2, false, over, {}).length !== M) continue;
        var sc = heuristiek(s2, false, ms[j]);
        if (sc > beste) { beste = sc; zet = ms[j]; }
      }
    }
    if (!zet) return eindBeurtZwart();
    st = pasToe(st, zet, false);
    var k = rest.indexOf(zet.die); if (k >= 0) rest.splice(k, 1);
    zettenTel++;
    Speelhal.bezig(zettenTel);
    teken();
    if (st.afZ === STENEN) return eindig(false, "De computer speelde alles uit.");
    setTimeout(speelZwart, 400);
  }
  function eindBeurtZwart() {
    if (klaar) return;
    beurt = "w"; fase = "gooi"; gekozen = null;
    teken();
  }

  // ---------------- verdubbelaar ----------------
  function magVerdubbelen(wit) {
    return KUBUS_SPEL && kubus < 64 && laatsteVerdubbelaar !== (wit ? "w" : "z");
  }
  function biedVerdubbelaar() {
    if (!magVerdubbelen(true) || beurt !== "w" || aanbod) return;
    aanbod = "w";
    // de computer neemt aan als hij niet te ver achter staat
    var neemt = pipZwart(st) <= pipWit(st) + 25;
    verwerkAanbod(neemt);
  }
  function verwerkAanbod(neemt) {
    var bieder = aanbod; aanbod = null;
    if (!bieder) return;
    if (!neemt) {
      eindig(bieder === "w", "De verdubbelaar werd gepast.");
      return;
    }
    kubus *= 2; laatsteVerdubbelaar = bieder;
    if (bieder === "z") { fase = "zet"; gooiZwart(); }
    else { teken(); }
  }

  // ---------------- klikken ----------------
  function doelenVanaf(van) {
    if (beurt !== "w" || fase !== "zet" || gekozen === null) return [];
    return toegestaneZetten(st, true, rest).filter(function (z) { return z.van === van; });
  }
  function heeftVanaf(van) { return doelenVanaf(van).length > 0; }
  function klikPunt(i) {
    if (klaar || beurt !== "w" || fase !== "zet" || aanbod) return;
    if (gekozen !== null) {
      var z = doelenVanaf(gekozen).filter(function (m) { return m.naar === i; })[0];
      if (z) { doeZetWit(z); return; }
    }
    if (st.punten[i] > 0 && heeftVanaf(i)) gekozen = i;
    else if (gekozen !== null && heeftVanaf(i)) gekozen = i;
    else gekozen = null;
    teken();
  }
  function klikLat() {
    if (klaar || fase !== "zet" || aanbod) return;
    if (gekozen !== null) {
      var z = doelenVanaf(gekozen).filter(function (m) { return m.naar !== "thuis"; })[0];
      // een zet vanaf de lat wordt via het doelpunt gekozen
    }
    if (st.latW > 0 && heeftVanaf("lat")) gekozen = "lat";
    else gekozen = null;
    teken();
  }
  function klikThuis() {
    if (klaar || fase !== "zet" || aanbod || gekozen === null) return;
    var z = doelenVanaf(gekozen).filter(function (m) { return m.naar === "thuis"; })[0];
    if (z) doeZetWit(z);
  }

  // ---------------- tekenen ----------------
  function puntKnop(p, doelen) {
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje klein";
    var n = st.punten[p], achter = "#eef1f8", kleur = "#1b1f2a";
    if (n > 0) { achter = n >= 2 ? "#2563eb" : "#9db8f4"; kleur = "#fff"; }
    if (n < 0) { achter = n <= -2 ? "#1b1f2a" : "#9aa0b0"; kleur = "#fff"; }
    if (gekozen === p) achter = "#b8c9f7";
    var isDoel = doelen.filter(function (m) { return m.naar === p; }).length > 0;
    if (isDoel) achter = "#ffe7a3";
    knop.style.cssText = "width:42px;height:42px;border-radius:8px;background:" + achter +
      ";color:" + kleur + ";font-weight:700;font-size:.8rem;";
    knop.textContent = n ? String(Math.abs(n)) : "";
    knop.addEventListener("click", function () { klikPunt(p); });
    return knop;
  }
  function teken() {
    doos.innerHTML = "";
    var bordGrid = document.createElement("div");
    bordGrid.className = "grid";
    bordGrid.style.gridTemplateColumns = "repeat(12, 42px)";
    bordGrid.style.gap = "3px";
    bordGrid.style.justifyContent = "center";
    bordGrid.style.margin = "0 auto .5rem";
    var doelen = gekozen !== null ? doelenVanaf(gekozen) : [];
    var orde = [];
    for (var t = 12; t <= 23; t++) orde.push(t);
    for (var b = 11; b >= 0; b--) orde.push(b);
    orde.forEach(function (p) { bordGrid.appendChild(puntKnop(p, doelen)); });
    doos.appendChild(bordGrid);

    var rij = document.createElement("div");
    rij.className = "grid";
    rij.style.gridTemplateColumns = "repeat(auto-fit, minmax(120px, 1fr))";
    rij.style.gap = ".4rem";
    rij.style.maxWidth = "560px";
    rij.style.margin = "0 auto";

    var lat = document.createElement("button");
    lat.type = "button"; lat.className = "knopje klein";
    lat.style.background = gekozen === "lat" ? "#b8c9f7" : (st.latW > 0 ? "#ffe7a3" : "#eef1f8");
    lat.textContent = "Lat jij: " + st.latW + " | computer: " + st.latZ;
    lat.addEventListener("click", klikLat);
    rij.appendChild(lat);

    var thuis = document.createElement("button");
    thuis.type = "button"; thuis.className = "knopje klein";
    var thuisDoel = doelen.filter(function (m) { return m.naar === "thuis"; }).length > 0;
    thuis.style.background = thuisDoel ? "#ffe7a3" : "#eef1f8";
    thuis.textContent = "Thuis jij: " + st.afW + " | computer: " + st.afZ;
    thuis.addEventListener("click", klikThuis);
    rij.appendChild(thuis);

    if (beurt === "w" && fase === "gooi" && !aanbod && !klaar) {
      var gooi = document.createElement("button");
      gooi.type = "button"; gooi.className = "knopje klein";
      gooi.textContent = "Gooi de dobbelstenen";
      gooi.addEventListener("click", gooiWit);
      rij.appendChild(gooi);
    }
    if (KUBUS_SPEL) {
      var kubusKnop = document.createElement("button");
      kubusKnop.type = "button"; kubusKnop.className = "knopje klein";
      kubusKnop.textContent = "Kubus: " + kubus + (magVerdubbelen(true) ? " (verdubbel)" : "");
      kubusKnop.disabled = !magVerdubbelen(true) || beurt !== "w" || fase !== "gooi" || !!aanbod || klaar;
      kubusKnop.addEventListener("click", biedVerdubbelaar);
      rij.appendChild(kubusKnop);
    }
    if (aanbod === "z") {
      var ja = document.createElement("button");
      ja.type = "button"; ja.className = "knopje klein"; ja.textContent = "Verdubbelaar aannemen";
      ja.addEventListener("click", function () { verwerkAanbod(true); });
      rij.appendChild(ja);
      var nee = document.createElement("button");
      nee.type = "button"; nee.className = "knopje klein"; nee.textContent = "Passen";
      nee.addEventListener("click", function () { verwerkAanbod(false); });
      rij.appendChild(nee);
    }
    doos.appendChild(rij);

    var zin = "";
    if (klaar) zin = "Het potje is afgelopen.";
    else if (aanbod === "z") zin = "De computer verdubbelt de inzet; neem aan of pas.";
    else if (beurt === "w" && fase === "gooi") zin = "Gooi en verzet je stenen. Jij bent wit.";
    else if (beurt === "w") zin = "Jouw worp: " + rest.join(" + ") + ". Kies een steen.";
    else zin = "De computer is aan zet.";
    kop.textContent = zin;
  }

  // ---------------- toetshaak (voor de controletest) ----------------
  window.spelKern = {
    nieuw: nieuw,
    legaleLosse: legaleLosse,
    pasToe: pasToe,
    toegestaneZetten: toegestaneZetten,
    zoekReeks: zoekReeks,
    maxLengte: maxLengte,
    alleThuis: alleThuis,
    magUit: magUit,
    puntenVoor: puntenVoor,
    worp: worp,
    stand: function () { return kopie(st); },
    zetDobbel: function (arr) { rest = arr.slice(); },
    fase: function () { return fase; },
    kubus: function () { return kubus; },
    bied: function () { biedVerdubbelaar(); },
    zetStand: function (s) { st = kopie(s); },
    eindig: function (witWint, r) { eindig(witWint, r); }
  };

  window.spelOpnieuw = nieuw;
  nieuw();
})();
