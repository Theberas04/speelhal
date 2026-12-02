// Hive (bijenspel): het echte bijenspel. Elk stuk heeft zijn eigen verplaatsregel
// (koningin, spin, mier, sprinkhaan, kever), de korf mag nooit losraken,
// de koningin moet binnen vier zetten gelegd zijn en je wint door de
// koningin van de tegenstander helemaal te omsingelen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  var SOORTEN = { 1: "koningin", 2: "spin", 3: "kever", 4: "sprinkhaan", 5: "mier" };
  var VOORRAAD = { 1: [1, 2, 2, 3, 3, 4, 4, 4, 5, 5, 5], 2: [1, 2, 2, 3, 3, 4, 4, 4, 5, 5, 5] };
  var maat = 32;
  var doek = document.createElement("canvas"), stift;
  doek.width = 520; doek.height = 440;
  doek.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var cx = 260, cy = 220;
  function sleutel(q, r) { return q + "," + r; }
  function coord(key) { var p = key.split(","); return { q: +p[0], r: +p[1] }; }
  function scherm(q, r) { return { x: cx + maat * (q + r / 2), y: cy + maat * 0.866 * r }; }
  function buurKeys(key) { var c = coord(key), uit = []; DIRS.forEach(function (d) { uit.push(sleutel(c.q + d[0], c.r + d[1])); }); return uit; }
  function kleurVan(code) { return code < 10 ? 1 : 2; }
  function soortVan(code) { return code >= 10 ? code - 10 : code; }

  function bezet(st, key) { var s = st.bord[key]; return !!(s && s.length); }
  function grondLeeg(st, key) { return !bezet(st, key); }
  function bovenop(st, key) { var s = st.bord[key]; return s && s.length ? s[s.length - 1] : 0; }

  function nieuwState() {
    return { bord: {}, tePlaatsen: { 1: VOORRAAD[1].slice(), 2: VOORRAAD[2].slice() },
      gelegd: { 1: 0, 2: 0 }, beurt: 1 };
  }
  function leegBord(st) { return !Object.keys(st.bord).some(function (k) { return bezet(st, k); }); }

  function heeftStuk(st, kleur) {
    return Object.keys(st.bord).some(function (k) { var b = bovenop(st, k); return b && kleurVan(b) === kleur; });
  }
  // Mag dit stuk hier gelegd worden? Eerste stuk van een speler: tegen de korf aan.
  // Daarna: tegen eigen stuk aan en niet tegen een vijandelijk stuk.
  function magPlaatsen(st, key) {
    if (!grondLeeg(st, key)) return false;
    if (leegBord(st)) return true;
    var buren = buurKeys(key), raaktIets = false, raaktEigen = false;
    for (var i = 0; i < buren.length; i++) {
      var boven = bovenop(st, buren[i]);
      if (boven) {
        raaktIets = true;
        if (heeftStuk(st, st.beurt) && kleurVan(boven) !== st.beurt) return false;  // geen vijand raken
        if (kleurVan(boven) === st.beurt) raaktEigen = true;
      }
    }
    if (!raaktIets) return false;                       // moet aan de korf vastzitten
    return heeftStuk(st, st.beurt) ? raaktEigen : true; // eerste stuk mogen aan de vijand vast
  }

  // Is de korf (nog) één geheel, gezien zonder het stuk op `weg`?
  function eenKorf(st, weg) {
    var cellen = Object.keys(st.bord).filter(function (k) { return bezet(st, k) && k !== weg; });
    if (!cellen.length) return true;
    var gezien = {}, start = cellen[0], stapel = [start];
    gezien[start] = 1;
    while (stapel.length) {
      var c = stapel.pop();
      buurKeys(c).forEach(function (n) { if (gezien[n]) return; if (bezet(st, n) && n !== weg) { gezien[n] = 1; stapel.push(n); } });
    }
    return cellen.every(function (k) { return gezien[k]; });
  }

  // Buren van beide cellen die beide bezet zijn -> gat dicht -> glijden onmogelijk.
  function poortOpen(st, a, b) {
    var ba = buurKeys(a), bb = buurKeys(b), bezetAantal = 0;
    ba.forEach(function (k) { if (bb.indexOf(k) >= 0 && bezet(st, k)) bezetAantal++; });
    return bezetAantal < 2;
  }

  // Glijdende stukken (koningin, mier, spin) via BFS; mier onbeperkt, spin 3, koningin 1.
  function glijBereik(st, van, maxStappen) {
    var uit = {}, gezien = {}, wacht = [{ key: van, d: 0 }];
    gezien[van] = 1;
    while (wacht.length) {
      var cur = wacht.shift();
      if (cur.d >= maxStappen) continue;
      buurKeys(cur.key).forEach(function (n) {
        if (gezien[n]) return;
        if (!grondLeeg(st, n)) return;
        if (!poortOpen(st, cur.key, n)) return;
        gezien[n] = 1;
        uit[n] = cur.d + 1;
        wacht.push({ key: n, d: cur.d + 1 });
      });
    }
    return uit;
  }
  function sprinkhaanBereik(st, van) {
    var c = coord(van), uit = {};
    DIRS.forEach(function (d) {
      var q = c.q + d[0], r = c.r + d[1], k = sleutel(q, r), gehopt = false;
      while (bezet(st, k)) { gehopt = true; q += d[0]; r += d[1]; k = sleutel(q, r); }
      if (gehopt && grondLeeg(st, k)) uit[k] = 1;
    });
    return uit;
  }

  function zettenVoor(st, kleur) {
    var acties = [];
    if (st.beurt !== kleur) return acties;
    var moetKoningin = st.gelegd[kleur] === 3 && st.tePlaatsen[kleur].indexOf(1) >= 0;
    if (st.tePlaatsen[kleur].length) {
      var stenen = Object.keys(st.bord).filter(function (k) { return bezet(st, k); });
      if (!stenen.length) {
        if (moetKoningin) acties.push({ soort: "leg", naar: "0,0", code: code(kleur, 1) });
        else st.tePlaatsen[kleur].forEach(function (t) { acties.push({ soort: "leg", naar: "0,0", code: code(kleur, t) }); });
      } else {
        var kandidaten = {};
        stenen.forEach(function (k) { buurKeys(k).forEach(function (n) { if (grondLeeg(st, n)) kandidaten[n] = 1; }); });
        Object.keys(kandidaten).forEach(function (k) {
          st.beurt = kleur;
          if (magPlaatsen(st, k)) {
            if (moetKoningin) acties.push({ soort: "leg", naar: k, code: code(kleur, 1) });
            else st.tePlaatsen[kleur].forEach(function (t) { acties.push({ soort: "leg", naar: k, code: code(kleur, t) }); });
          }
        });
      }
    }
    // verplaatsen mag pas als de eigen koningin gelegd is
    if (st.tePlaatsen[kleur].indexOf(1) >= 0) return acties;
    Object.keys(st.bord).forEach(function (van) {
      var code = bovenop(st, van);
      if (kleurVan(code) !== kleur) return;
      var soort = soortVan(code), bereik;
      if (soort === 4) bereik = sprinkhaanBereik(st, van);
      else if (soort === 3) {
        bereik = {};
        buurKeys(van).forEach(function (n) { bereik[n] = 1; });  // kever klimt overal naartoe
      } else {
        bereik = glijBereik(st, van, soort === 2 ? 3 : soort === 1 ? 1 : 99);
        if (soort === 2) { Object.keys(bereik).forEach(function (k) { if (bereik[k] !== 3) delete bereik[k]; }); }
      }
      Object.keys(bereik).forEach(function (naar) {
        if (!eenKorf(st, van)) return;
        // kever: mag op bezet vak; anderen alleen op leeg
        if (soort !== 3 && !grondLeeg(st, naar)) return;
        acties.push({ soort: "zet", van: van, naar: naar });
      });
    });
    return acties;
  }

  function code(kleur, type) { return kleur === 1 ? type : type + 10; }

  function omsingeld(st, kleur) {
    var qkey = null;
    Object.keys(st.bord).forEach(function (k) {
      if (qkey) return;
      var stenen = st.bord[k] || [];
      for (var i = 0; i < stenen.length; i++) if (kleurVan(stenen[i]) === kleur && soortVan(stenen[i]) === 1) { qkey = k; break; }
    });
    if (!qkey) return false;
    return buurKeys(qkey).every(function (n) { return bezet(st, n); });
  }

  function pasToe(st, actie) {
    if (actie.soort === "leg") {
      var t = soortVan(actie.code);
      var ci = st.tePlaatsen[st.beurt].indexOf(t);
      st.tePlaatsen[st.beurt].splice(ci, 1);
      if (!st.bord[actie.naar]) st.bord[actie.naar] = [];
      st.bord[actie.naar].push(actie.code);
      st.gelegd[st.beurt]++;
    } else {
      var code2 = st.bord[actie.van].pop();
      if (!st.bord[actie.van].length) delete st.bord[actie.van];
      if (!st.bord[actie.naar]) st.bord[actie.naar] = [];
      st.bord[actie.naar].push(code2);
    }
    var einde = null;
    if (omsingeld(st, 1)) einde = "verlies";
    if (omsingeld(st, 2)) einde = einde ? "gelijkspel" : "winst";
    st.beurt = st.beurt === 1 ? 2 : 1;
    return einde;
  }

  // ---------- tekenen ----------
  var klaar, st, begin, zetten, gekozen;
  function hexVak(q, r, straal, vul, rand) {
    var c = scherm(q, r);
    stift.beginPath();
    for (var k = 0; k < 6; k++) { var a = Math.PI / 180 * (60 * k - 30); var px = c.x + straal * Math.cos(a), py = c.y + straal * Math.sin(a); if (k === 0) stift.moveTo(px, py); else stift.lineTo(px, py); }
    stift.closePath();
    if (vul) { stift.fillStyle = vul; stift.fill(); }
    if (rand) { stift.lineWidth = 1.5; stift.strokeStyle = rand; stift.stroke(); }
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    var keys = {};
    Object.keys(st.bord).forEach(function (k) { if (bezet(st, k)) { keys[k] = 1; buurKeys(k).forEach(function (n) { if (grondLeeg(st, n)) keys[n] = 1; }); } });
    if (!Object.keys(keys).length) keys["0,0"] = 1;
    Object.keys(keys).forEach(function (k) { var c = coord(k); hexVak(c.q, c.r, maat * 0.5, "#eef1f8", "#cfd5e4"); });
    Object.keys(st.bord).forEach(function (k) {
      var s = st.bord[k]; if (!s || !s.length) return;
      var c = coord(k);
      s.forEach(function (mc, idx) {
        var kl = kleurVan(mc), basis = kl === 1 ? "#2563eb" : "#1b1f2a";
        hexVak(c.q, c.r, maat * 0.44 - idx * 2, mc === 1 || mc === 11 ? "#ffd54a" : basis, "#00000033");
        if (soortVan(mc) === 1) { var p = scherm(c.q, c.r); stift.beginPath(); stift.arc(p.x, p.y, 6, 0, Math.PI * 2); stift.fillStyle = "#fff"; stift.fill(); }
        if (soortVan(mc) === 3) { var p2 = scherm(c.q, c.r); stift.beginPath(); stift.arc(p2.x, p2.y, 5, 0, Math.PI * 2); stift.fillStyle = "#e03131"; stift.fill(); }
      });
    });
    if (gekozen) { var gc = coord(gekozen); hexVak(gc.q, gc.r, maat * 0.52, null, "#f59e0b"); }
    klad.textContent = "Bijenspel -- jij blauw. " + (st.tePlaatsen[1].length ? "Nog " + st.tePlaatsen[1].length + " te leggen." : "Alle stukken liggen.") +
      (st.tePlaatsen[1].indexOf(1) >= 0 && st.gelegd[1] >= 3 ? " Leg nu je koningin!" : "");
  }

  function klikScherm(px, py) {
    var beste = null, bd = 1e9;
    Object.keys(st.bord).forEach(function (k) { if (!bezet(st, k)) return; var c = coord(k), p = scherm(c.q, c.r), d = Math.abs(p.x - px) + Math.abs(p.y - py); if (d < bd) { bd = d; beste = k; } });
    return bd < maat * 0.7 ? beste : null;
  }

  function speel(actie) {
    var uit = pasToe(st, actie);
    zetten++; gekozen = null; teken();
    if (uit === "winst") { klaar = true; Speelhal.klaar({ score: 120, gewonnen: true, tijdMs: Date.now() - begin, zetten: zetten, detail: "Je omsingelde de zwarte koningin!" }); return true; }
    if (uit === "verlies") { klaar = true; Speelhal.klaar({ score: 0, gewonnen: false, tijdMs: Date.now() - begin, zetten: zetten, detail: "Je koningin werd omsingeld." }); return true; }
    if (uit === "gelijkspel") { klaar = true; Speelhal.klaar({ score: 0, gewonnen: false, tijdMs: Date.now() - begin, zetten: zetten, detail: "Beide koninginnen omsingeld -- gelijkspel." }); return true; }
    return false;
  }

  function ai() {
    if (klaar || st.beurt !== 2) return;
    var opties = zettenVoor(st, 2);
    if (!opties.length) { klaar = true; Speelhal.klaar({ score: 100, gewonnen: true, detail: "De computer kan niet meer zetten." }); return; }
    var kies = opties[0], beste = -1e9;
    opties.forEach(function (a) {
      var proef = JSON.parse(JSON.stringify(st));
      pasToe(proef, a);
      var s = Math.random();
      if (omsingeld(proef, 1)) s += 100;
      if (omsingeld(proef, 2)) s -= 100;
      var buren = buurKeys(a.naar || a.van);
      buren.forEach(function (n) { var b = bovenop(proef, n); if (b && soortVan(b) === 1 && kleurVan(b) === 1) s += 2; });
      s += (a.soort === "leg" ? 1 : 0);
      if (s > beste) { beste = s; kies = a; }
    });
    if (!speel(kies)) setTimeout(ai, 320);
  }

  function nieuw() {
    st = nieuwState(); klaar = false; begin = Date.now(); zetten = 0; gekozen = null;
    klad.textContent = "Leg om de beurt bijen naast de korf en omsingel de zwarte koningin.";
    Speelhal.bezig(0);
    teken();
  }

  doek.addEventListener("click", function (e) {
    if (klaar || st.beurt !== 1) return;
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    var mijn = zettenVoor(st, 1), kandidaten = [];
    if (gekozen) {
      mijn.forEach(function (a) { if (a.soort === "zet" && a.van === gekozen) kandidaten.push(a); });
      var treffer = kandidaten.filter(function (a) { var c = coord(a.naar), p = scherm(c.q, c.r); return Math.abs(p.x - px) + Math.abs(p.y - py) < maat * 0.6; });
      if (treffer.length) { speel(treffer[0]); if (!klaar) setTimeout(ai, 250); return; }
      if (klikScherm(px, py) === gekozen) { gekozen = null; teken(); return; }
      gekozen = null;
    }
    var legKandidaten = mijn.filter(function (a) { return a.soort === "leg"; });
    var leg = legKandidaten.filter(function (a) { var c = coord(a.naar), p = scherm(c.q, c.r); return Math.abs(p.x - px) + Math.abs(p.y - py) < maat * 0.6; });
    if (leg.length) { speel(leg[0]); if (!klaar) setTimeout(ai, 250); return; }
    // anders: stuk selecteren om te verplaatsen
    var key = klikScherm(px, py);
    if (key) { var b = bovenop(st, key); if (b && kleurVan(b) === 1) { gekozen = key; teken(); return; } }
    teken();
  });

  window.__regels = { nieuw: nieuwState, VOORRAAD: VOORRAAD, kleurVan: kleurVan, soortVan: soortVan,
    code: code, buurKeys: buurKeys, sleutel: sleutel, magPlaatsen: magPlaatsen, eenKorf: eenKorf,
    zettenVoor: zettenVoor, pasToe: pasToe, omsingeld: omsingeld, bovenop: bovenop, bezet: bezet, DIRS: DIRS };
  window.spelOpnieuw = nieuw;
  nieuw();
})();