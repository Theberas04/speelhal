// Stratego: echte stukwaarden en rangorde. Maarschalk slaat generaal, spion slaat
// maarschalk, mineur ruimt bommen, bom stopt alles behalve de mineur, verkenner mag
// meerdere vakken recht lopen, en de vlag is het doel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  // ---- bord ----
  var KOL = 10, RIJ = 10, SETUP = 4;
  var LAKEN = {};
  [[4, 2], [4, 3], [5, 2], [5, 3], [4, 6], [4, 7], [5, 6], [5, 7]].forEach(function (p) { LAKEN[p[0] + "," + p[1]] = true; });

  // rangorde: hoger wint; 0 = bom, -1 = vlag; spion (1) verslaat de maarschalk (10).
  var LEGER = [
    { n: "Maarschalk", k: "M", r: 10, a: 1 },
    { n: "Generaal", k: "G", r: 9, a: 1 },
    { n: "Kolonel", k: "K", r: 8, a: 2 },
    { n: "Majoor", k: "J", r: 7, a: 3 },
    { n: "Kapitein", k: "C", r: 6, a: 4 },
    { n: "Luitenant", k: "L", r: 5, a: 4 },
    { n: "Sergeant", k: "S", r: 4, a: 4 },
    { n: "Verkenner", k: "V", r: 3, a: 8 },
    { n: "Mineur", k: "N", r: 2, a: 5 },
    { n: "Spion", k: "P", r: 1, a: 1 },
    { n: "Bom", k: "B", r: 0, a: 6 },
    { n: "Vlag", k: "F", r: -1, a: 1 }
  ];

  var bord, gekozen, zetten, beurt, klaar, gewonnen, begin, aantalZetten, log, eersteZet;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function leeg() {
    var b = [];
    for (var r = 0; r < RIJ; r++) b.push(new Array(KOL).fill(null));
    return b;
  }
  function isLaken(r, k) { return !!LAKEN[r + "," + k]; }
  function maakLeger() {
    var leger = [];
    LEGER.forEach(function (t) { for (var i = 0; i < t.a; i++) leger.push({ n: t.n, k: t.k, r: t.r, bekend: false }); });
    return leger;
  }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function plekken(eigen) {
    var uit = [];
    var rb = eigen === 1 ? RIJ - SETUP : 0;
    for (var r = rb; r < rb + SETUP; r++) for (var k = 0; k < KOL; k++) if (!isLaken(r, k)) uit.push([r, k]);
    return uit;
  }
  function plaats(b, eigen) {
    var p = schud(plekken(eigen));
    var leger = schud(maakLeger());
    var vr = eigen === 1 ? RIJ - SETUP : SETUP - 1;      // voorste eigen rij: geen vlag
    var vi = -1;
    for (var i = 0; i < leger.length; i++) if (leger[i].r === -1) vi = i;
    var vlag = leger.splice(vi, 1)[0];
    var vi2 = -1;
    for (var j = 0; j < p.length; j++) if (p[j][0] !== vr) { vi2 = j; break; }
    var vlagPlek = p.splice(vi2, 1)[0];
    for (var m = 0; m < p.length; m++) {
      var stuk = leger[m];
      stuk.eigenaar = eigen;
      b[p[m][0]][p[m][1]] = stuk;
    }
    vlag.eigenaar = eigen;
    b[vlagPlek[0]][vlagPlek[1]] = vlag;
  }

  // slag: wie wint een gevecht aanval(r) tegen verdediging(r)?
  function slag(aanvaller, verdediger) {
    if (verdediger.r === -1) return "vlag";
    if (verdediger.r === 0) return aanvaller.r === 2 ? "aanval" : "verdediging"; // bom: alleen mineur
    if (aanvaller.r === 1 && verdediger.r === 10) return "aanval";               // spion slaat maarschalk
    if (aanvaller.r > verdediger.r) return "aanval";
    if (aanvaller.r < verdediger.r) return "verdediging";
    return "beide";
  }

  function zettenVoor(b, rij, kol) {
    var stuk = b[rij][kol];
    if (!stuk) return [];
    if (stuk.r === 0 || stuk.r === -1) return [];      // bom en vlag staan stil
    var uit = [];
    var lang = stuk.r === 3;                            // verkenner loopt door
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
      var r = rij + d[0], k = kol + d[1];
      while (r >= 0 && r < RIJ && k >= 0 && k < KOL) {
        if (isLaken(r, k)) break;
        var doel = b[r][k];
        if (doel && doel.eigenaar === stuk.eigenaar) break;
        uit.push([r, k]);
        if (doel) break;                                // vijand: aanvallen en stoppen
        if (!lang) break;                               // gewone stukken één stap
        r += d[0]; k += d[1];
      }
    });
    return uit;
  }

  function heeftZet(eigen) {
    for (var r = 0; r < RIJ; r++) for (var k = 0; k < KOL; k++) {
      var s = bord[r][k];
      if (s && s.eigenaar === eigen && (s.r === 0 || s.r === -1 || zettenVoor(bord, r, k).length)) return true;
    }
    return false;
  }

  function doeZet(van, naar) {
    var st = bord[van[0]][van[1]];
    var doel = bord[naar[0]][naar[1]];
    var aanvalEigen = st.eigenaar;
    if (!doel) {
      bord[naar[0]][naar[1]] = st; bord[van[0]][van[1]] = null;
      return { soort: "loop" };
    }
    doel.bekend = true; st.bekend = true;                 // na een gevecht zien beide partijen elkaar
    var uitslag = slag(st, doel);
    var onthul = doel.n;
    if (uitslag === "vlag") {
      bord[naar[0]][naar[1]] = st; bord[van[0]][van[1]] = null;
      return { soort: "vlag", onthul: onthul, verliezer: doel.eigenaar };
    }
    if (uitslag === "aanval") { bord[naar[0]][naar[1]] = st; bord[van[0]][van[1]] = null; }
    else if (uitslag === "verdediging") { bord[van[0]][van[1]] = null; }
    else { bord[naar[0]][naar[1]] = null; bord[van[0]][van[1]] = null; }
    return { soort: uitslag, onthul: onthul, aanvalEigen: aanvalEigen };
  }

  function nieuw() {
    bord = leeg();
    plaats(bord, 1);
    plaats(bord, 2);
    gekozen = null; zetten = []; beurt = 1; klaar = false; gewonnen = false;
    begin = Date.now(); aantalZetten = 0; eersteZet = true; log = [];
    klad.textContent = "Kies een eigen stuk en daarna een groen vak om te lopen of aan te vallen. Verover de vlag.";
    Speelhal.bezig(0);
    teken();
  }

  function kies(rij, kol) {
    if (klaar || beurt !== 1) return;
    var st = bord[rij][kol];
    if (st && st.eigenaar === 1) {
      gekozen = [rij, kol];
      zetten = zettenVoor(bord, rij, kol);
      teken();
      return;
    }
    if (gekozen && zetten.some(function (z) { return z[0] === rij && z[1] === kol; })) {
      var van = gekozen;
      var uitkomst = doeZet(van, [rij, kol]);
      eersteZet = false;
      gekozen = null; zetten = [];
      aantalZetten++;
      voegLog(uitkomst);
      if (uitkomst.soort === "vlag") return einde(true, "De vlag is veroverd!");
      if (!heeftZet(2)) return einde(true, "De tegenstander kan geen stuk meer verzetten.");
      beurt = 2; teken();
      setTimeout(computerBeurt, 250);
    }
  }
  function voegLog(u) {
    if (u.soort === "loop") return;
    var zin;
    if (u.soort === "vlag") zin = "Vlag ingenomen!";
    else if (u.soort === "aanval") zin = "Jouw stuk wint van de " + u.onthul + ".";
    else if (u.soort === "verdediging") zin = "Jouw stuk verloor van de " + u.onthul + ".";
    else zin = "Beide stukken sneuvelden (" + u.onthul + ").";
    log.unshift(zin);
    if (log.length > 4) log.pop();
  }

  function computerBeurt() {
    if (klaar || beurt !== 2) return;
    if (!heeftZet(2)) return einde(true, "De tegenstander kan geen stuk meer verzetten.");
    var zet = kiesZetComputer();
    if (!zet) return einde(true, "De tegenstander zit vast.");
    var uitkomst = doeZet(zet.van, zet.naar);
    aantalZetten++;
    if (uitkomst.soort === "vlag") return einde(false, "De computer veroverde jouw vlag.");
    if (!heeftZet(1)) return einde(false, "Jij kunt geen stuk meer verzetten.");
    beurt = 1; teken();
  }

  function kiesZetComputer() {
    var beste = null, besteScore = -1e9;
    for (var r = 0; r < RIJ; r++) for (var k = 0; k < KOL; k++) {
      var st = bord[r][k];
      if (!st || st.eigenaar !== 2) continue;
      var opties = zettenVoor(bord, r, k);
      for (var i = 0; i < opties.length; i++) {
        var score = waardeer(bord, st, [r, k], opties[i]);
        if (score > besteScore) { besteScore = score; beste = { van: [r, k], naar: opties[i] }; }
      }
    }
    return beste;
  }
  function waardeer(b, st, van, naar) {
    var s = Math.random() * 0.4;
    var doel = b[naar[0]][naar[1]];
    if (!doel) return s + 1 + (naar[0] - van[0]) * 0.15;      // vooruit is goed
    if (doel.eigenaar === 2) return -50;
    if (doel.bekend) {
      var u = slag(st, doel);
      if (u === "vlag") return 1000;
      if (u === "aanval") return 9 + doel.r * 0.1;
      if (u === "verdediging") return -7;
      return -2;
    }
    // onbekend vijandelijk stuk: voorzichtig
    if (st.r >= 8) return s + 2;
    if (st.r <= 2) return s - 3;
    return s + 0.3;
  }

  function einde(win, tekst) {
    klaar = true; gewonnen = win;
    klad.textContent = tekst;
    teken();
    Speelhal.klaar({ score: win ? 100 : 0, gewonnen: win, tijdMs: Date.now() - begin, zetten: aantalZetten, detail: tekst });
  }

  function teken() {
    scherm.innerHTML = "";
    var cel = Math.max(30, Math.floor(520 / KOL));
    var bordEl = document.createElement("div");
    bordEl.className = "grid";
    bordEl.style.gridTemplateColumns = "repeat(" + KOL + ", " + cel + "px)";
    bordEl.style.gap = "3px";
    for (var r = 0; r < RIJ; r++) for (var k = 0; k < KOL; k++) {
      var vak = document.createElement("div");
      var css = "width:" + cel + "px;height:" + cel + "px;display:flex;align-items:center;" +
        "justify-content:center;border-radius:7px;font:700 " + (KOL > 8 ? ".8rem" : ".95rem") + " system-ui;cursor:pointer;";
      var bg = "#eef1f8", kleur = "#1f2937", tekst = "";
      if (isLaken(r, k)) { bg = "#bcd9f2"; }
      else {
        var stuk = bord[r][k];
        if (stuk) {
          if (stuk.eigenaar === 1) { bg = "#c7d7ff"; tekst = stuk.k; }
          else if (stuk.bekend) { bg = "#f6cccc"; tekst = stuk.k; kleur = "#a11"; }
          else { bg = "#3b4256"; tekst = "?"; kleur = "#cbd2e6"; }
        }
      }
      if (gekozen && gekozen[0] === r && gekozen[1] === k) bg = "#ffe7a3";
      if (zetten.some(function (z) { return z[0] === r && z[1] === k; })) bg = "#bfe8c8";
      vak.style.cssText = css + "background:" + bg + ";color:" + kleur + ";";
      vak.textContent = tekst;
      (function (rr, kk) { vak.addEventListener("click", function () { kies(rr, kk); }); })(r, k);
      bordEl.appendChild(vak);
    }
    scherm.appendChild(bordEl);

    var legende = document.createElement("div");
    legende.style.cssText = "font:600 .72rem system-ui;color:#6b7280;text-align:center;max-width:520px";
    legende.textContent = "M maarschalk · G generaal · K kolonel · J majoor · C kapitein · L luitenant · " +
      "S sergeant · V verkenner · N mineur · P spion · B bom · F vlag  —  jouw stukken blauw, bekende vijand rood.";
    scherm.appendChild(legende);

    var balk = document.createElement("div");
    balk.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center";
    var opnieuwLeg = document.createElement("button");
    opnieuwLeg.type = "button"; opnieuwLeg.className = "knopje klein"; opnieuwLeg.textContent = "Leger opnieuw leggen";
    opnieuwLeg.disabled = !eersteZet || klaar;
    opnieuwLeg.addEventListener("click", function () { if (eersteZet && !klaar) { bord = leeg(); plaats(bord, 1); plaats(bord, 2); gekozen = null; zetten = []; teken(); } });
    balk.appendChild(opnieuwLeg);
    scherm.appendChild(balk);

    var stand = document.createElement("div");
    stand.style.cssText = "font:600 .9rem system-ui";
    stand.textContent = "Jouw zetten: " + aantalZetten + (beurt === 2 ? "  •  de computer denkt na..." : "");
    scherm.appendChild(stand);
    if (log.length) {
      var uit = document.createElement("div");
      uit.style.cssText = "font:600 .85rem system-ui;color:#6b7280;white-space:pre-line;text-align:center";
      uit.textContent = log.join("\n");
      scherm.appendChild(uit);
    }
  }

  window.spelRegels = {
    slag: slag, maakLeger: maakLeger, LEGER: LEGER, zettenVoor: zettenVoor,
    KOL: KOL, RIJ: RIJ, SETUP: SETUP, bord: function () { return bord; },
    heeftZet: heeftZet
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
