// Zeeslag met dobbelstenen: schepen van verschillende lengte, raken en verzinken. Elke
// beurt gooi je een dobbelsteen: zoveel schoten mag je lossen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var VLENGTE = [4, 3, 3, 2];       // slagschip, kruiser, onderzeeër, patrouilleboot
  var SOORT = "dobbelstenen";              // radar | mijnen | kanonnen | dobbelstenen
  var RADARS = 3, MIJNEN = 8, KANONBUDGET = 26;

  var vijandBord, vijandGeraden, eigenBord, eigenGeraden, vijandMijnen, eigenMijnen;
  var beurt, klaar, gewonnen, radars, kanonOver, schotenOver, computerShots, wacht, log, begin, eersteSchot;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function leeg() { return new Array(N * N).fill(-1); }
  function buren(i) {
    var r = Math.floor(i / N), c = i % N, uit = [];
    for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      var rr = r + dr, cc = c + dc;
      if (rr >= 0 && rr < N && cc >= 0 && cc < N) uit.push(rr * N + cc);
    }
    return uit;
  }
  function magPlaatsen(bord, cellen) {
    for (var i = 0; i < cellen.length; i++) {
      var c = cellen[i];
      if (bord[c] !== -1) return false;
      var bu = buren(c);
      for (var j = 0; j < bu.length; j++) if (bord[bu[j]] !== -1) return false;
    }
    return true;
  }
  function plaatsVloot(aangrenzend) {
    for (var poging = 0; poging < 900; poging++) {
      var bord = leeg(), ok = true;
      for (var s = 0; s < VLENGTE.length; s++) {
        var len = VLENGTE[s], gezet = false, t = 0;
        while (t++ < 250 && !gezet) {
          var hor = Math.random() < 0.5;
          var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
          var cellen = [], mis = false;
          for (var k = 0; k < len; k++) {
            var rr = r + (hor ? 0 : k), cc = c + (hor ? k : 0);
            if (rr >= N || cc >= N) { mis = true; break; }
            cellen.push(rr * N + cc);
          }
          if (mis) continue;
          var goed = aangrenzend ? cellen.every(function (x) { return bord[x] === -1; }) : magPlaatsen(bord, cellen);
          if (goed) { cellen.forEach(function (x) { bord[x] = s; }); gezet = true; }
        }
        if (!gezet) { ok = false; break; }
      }
      if (ok) return bord;
    }
    return leeg();
  }
  function plaatsMijnen(schepen) {
    var m = new Array(N * N).fill(false), n = 0;
    while (n < MIJNEN) { var i = Math.floor(Math.random() * N * N); if (schepen[i] < 0 && !m[i]) { m[i] = true; n++; } }
    return m;
  }
  function isGezonken(bord, geraden, id) {
    for (var i = 0; i < N * N; i++) if (bord[i] === id && geraden[i] !== 2) return false;
    return true;
  }
  function alleGezonken(bord, geraden) {
    for (var s = 0; s < VLENGTE.length; s++) if (!isGezonken(bord, geraden, s)) return false;
    return true;
  }
  function schepenOver(bord, geraden) {
    var n = 0;
    for (var s = 0; s < VLENGTE.length; s++) if (!isGezonken(bord, geraden, s)) n++;
    return n;
  }

  function nieuw() {
    vijandBord = plaatsVloot(false);
    eigenBord = plaatsVloot(false);
    vijandGeraden = new Array(N * N).fill(0);
    eigenGeraden = new Array(N * N).fill(0);
    vijandMijnen = SOORT === "mijnen" ? plaatsMijnen(vijandBord) : new Array(N * N).fill(false);
    eigenMijnen = SOORT === "mijnen" ? plaatsMijnen(eigenBord) : new Array(N * N).fill(false);
    beurt = 1; klaar = false; gewonnen = false; radars = RADARS; kanonOver = KANONBUDGET;
    schotenOver = SOORT === "dobbelstenen" ? 0 : 1; computerShots = 0; wacht = []; log = []; begin = Date.now(); eersteSchot = true;
    klad.textContent = "Schiet op de vijandelijke vloot. Schepen raken elkaar niet, ook niet schuin.";
    Speelhal.bezig(0);
    teken();
  }

  function schiet(geraden, schepen, mijnen, i) {
    if (geraden[i]) return null;
    if (schepen[i] >= 0) { geraden[i] = 2; return 2; }
    if (mijnen[i]) { geraden[i] = 4; return 4; }
    geraden[i] = 1; return 1;
  }

  function vuur(i) {
    if (klaar || beurt !== 1 || vijandGeraden[i]) return;
    if (SOORT === "dobbelstenen" && schotenOver <= 0) return;
    var r = schiet(vijandGeraden, vijandBord, vijandMijnen, i);
    if (r === null) return;
    eersteSchot = false;
    if (SOORT === "kanonnen") { kanonOver--; }
    if (r === 2) log.unshift("Raak op " + vaknaam(i) + "!");
    else if (r === 4) log.unshift("Mijn geraakt op " + vaknaam(i) + " -- je beurt voorbij.");
    else log.unshift("Mis op " + vaknaam(i) + ".");
    Speelhal.bezig(schepenOver(vijandBord, vijandGeraden));
    if (alleGezonken(vijandBord, vijandGeraden)) return einde(true, "De hele vloot is vernietigd!");
    if (SOORT === "kanonnen" && kanonOver <= 0) return einde(false, "Je kogels zijn op voordat de vloot zonk.");
    if (SOORT === "dobbelstenen") {
      schotenOver--;
      if (schotenOver > 0) { teken(); return; }
      return computerBeurt();
    }
    if (r === 4) return computerBeurt();
    return computerBeurt();
  }

  function radar() {
    if (klaar || beurt !== 1 || radars <= 0 || SOORT !== "radar") return;
    var kandidaten = [];
    for (var i = 0; i < N * N; i++) if (vijandBord[i] >= 0 && vijandGeraden[i] === 0) kandidaten.push(i);
    if (!kandidaten.length) return;
    var i = kandidaten[Math.floor(Math.random() * kandidaten.length)];
    vijandGeraden[i] = 3; radars--; log.unshift("Radar: op " + vaknaam(i) + " ligt een schip.");
    teken();
  }

  function gooiDobbel() {
    if (klaar || beurt !== 1 || SOORT !== "dobbelstenen" || schotenOver > 0) return;
    schotenOver = 1 + Math.floor(Math.random() * 6);
    log.unshift("Je gooit " + schotenOver + ": zoveel schoten deze beurt.");
    teken();
  }

  function computerBeurt() {
    if (klaar) return;
    beurt = 2; teken();
    if (SOORT === "dobbelstenen") computerShots = 1 + Math.floor(Math.random() * 6);
    else computerShots = 1;
    setTimeout(computerSchiet, 350);
  }
  function computerSchiet() {
    if (klaar || beurt !== 2) return;
    var i = kiesDoelComputer();
    if (i === null) return einde(true, "De computer heeft geen plek meer om te schieten.");
    var r = schiet(eigenGeraden, eigenBord, eigenMijnen, i);
    if (r === 2) {
      log.unshift("Computer raakt " + vaknaam(i) + ".");
      if (!isGezonken(eigenBord, eigenGeraden, eigenBord[i])) {
        buren(i).forEach(function (b) { if (eigenGeraden[b] === 0) wacht.push(b); });
      }
    } else if (r === 4) { log.unshift("Computer raakt een mijn op " + vaknaam(i) + " -- beurt voorbij."); computerShots = 1; }
    else log.unshift("Computer mist op " + vaknaam(i) + ".");
    if (alleGezonken(eigenBord, eigenGeraden)) return einde(false, "De computer vernietigde jouw vloot.");
    computerShots--;
    if (r === 4 || computerShots <= 0) { beurt = 1; schotenOver = SOORT === "dobbelstenen" ? 0 : 1; teken(); return; }
    teken();
    setTimeout(computerSchiet, 350);
  }
  function kiesDoelComputer() {
    while (wacht.length) { var w = wacht.pop(); if (eigenGeraden[w] === 0) return w; }
    var vrij = [];
    for (var i = 0; i < N * N; i++) if (eigenGeraden[i] === 0) vrij.push(i);
    if (!vrij.length) return null;
    return vrij[Math.floor(Math.random() * vrij.length)];
  }

  function vaknaam(i) { var r = Math.floor(i / N), c = i % N; return "rij " + (r + 1) + ", kolom " + (c + 1); }
  function einde(win, tekst) {
    klaar = true; gewonnen = win;
    klad.textContent = tekst;
    teken();
    Speelhal.klaar({ score: win ? 100 : schepenOver(vijandBord, vijandGeraden) * 10, gewonnen: win, tijdMs: Date.now() - begin, detail: tekst });
  }

  function teken() {
    scherm.innerHTML = "";
    var wikkel = document.createElement("div");
    wikkel.style.cssText = "display:flex;gap:16px;flex-wrap:wrap;justify-content:center";
    wikkel.appendChild(bordBlok("Vijand (schiet hier)", true));
    wikkel.appendChild(bordBlok("Jouw vloot", false));
    scherm.appendChild(wikkel);

    var balk = document.createElement("div");
    balk.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center";
    if (SOORT === "radar") {
      var rb = document.createElement("button"); rb.type = "button"; rb.className = "knopje klein";
      rb.textContent = "Radar (" + radars + ")"; rb.disabled = klaar || beurt !== 1 || radars <= 0;
      rb.addEventListener("click", radar); balk.appendChild(rb);
    }
    if (SOORT === "dobbelstenen") {
      var db = document.createElement("button"); db.type = "button"; db.className = "knopje klein";
      db.textContent = "Gooi dobbelsteen"; db.disabled = klaar || beurt !== 1 || schotenOver > 0;
      db.addEventListener("click", gooiDobbel); balk.appendChild(db);
    }
    if (eersteSchot && !klaar) {
      var sb = document.createElement("button"); sb.type = "button"; sb.className = "knopje klein";
      sb.textContent = "Vloot opnieuw leggen"; sb.addEventListener("click", function () { eigenBord = plaatsVloot(false); if (SOORT === "mijnen") eigenMijnen = plaatsMijnen(eigenBord); teken(); });
      balk.appendChild(sb);
    }
    scherm.appendChild(balk);
    if (SOORT === "radar") {
      var rinfo = document.createElement("div"); rinfo.style.cssText = "font:600 .85rem system-ui;color:#6b7280";
      rinfo.textContent = "De radar onthult een plek met een schip; schiet er daarna op."; scherm.appendChild(rinfo);
    }
    if (SOORT === "kanonnen") {
      var kinfo = document.createElement("div"); kinfo.style.cssText = "font:700 .95rem system-ui";
      kinfo.textContent = "Kogels over: " + kanonOver; scherm.appendChild(kinfo);
    }
    if (SOORT === "dobbelstenen") {
      var dinfo = document.createElement("div"); dinfo.style.cssText = "font:700 .95rem system-ui";
      dinfo.textContent = "Schoten deze beurt: " + Math.max(0, schotenOver); scherm.appendChild(dinfo);
    }
    var stand = document.createElement("div"); stand.style.cssText = "font:600 .9rem system-ui;color:#6b7280";
    stand.textContent = "Jij: nog " + schepenOver(vijandBord, vijandGeraden) + " schepen  ·  computer: nog " + schepenOver(eigenBord, eigenGeraden) + "  ·  " + (beurt === 1 ? "jouw beurt" : "computer...");
    scherm.appendChild(stand);
    if (log.length) {
      var uit = document.createElement("div");
      uit.style.cssText = "font:600 .82rem system-ui;color:#6b7280;white-space:pre-line;text-align:center";
      uit.textContent = log.slice(0, 5).join("\n"); scherm.appendChild(uit);
    }
  }
  function bordBlok(titel, klikbaar) {
    var blok = document.createElement("div");
    blok.style.cssText = "display:flex;flex-direction:column;gap:4px;align-items:center";
    var t = document.createElement("div"); t.style.cssText = "font:700 .85rem system-ui"; t.textContent = titel; blok.appendChild(t);
    var grid = document.createElement("div"); grid.className = "grid";
    var cel = klikbaar ? 34 : 24;
    grid.style.gridTemplateColumns = "repeat(" + N + ", " + cel + "px)"; grid.style.gap = "2px";
    for (var i = 0; i < N * N; i++) {
      var el = document.createElement(klikbaar ? "button" : "div");
      if (klikbaar) { el.type = "button"; el.className = "knopje"; }
      var g = klikbaar ? vijandGeraden[i] : eigenGeraden[i];
      var bord = klikbaar ? vijandBord : eigenBord;
      var mijn = klikbaar ? vijandMijnen[i] : eigenMijnen[i];
      var bg = "#dce8f7", txt = "";
      if (!klikbaar && bord[i] >= 0) bg = "#7fa8d6";
      if (g === 1) { bg = "#eef1f8"; txt = "·"; }
      else if (g === 2) { bg = "#c0272d"; txt = "X"; }
      else if (g === 4) { bg = "#8b5e3c"; txt = "*"; }
      else if (g === 3) { bg = "#ffe7a3"; txt = "◎"; }
      el.style.cssText = "width:" + cel + "px;height:" + cel + "px;border-radius:5px;background:" + bg + ";color:#1b1f2a;" +
        "font:700 .8rem system-ui;display:flex;align-items:center;justify-content:center;";
      el.textContent = txt;
      if (klikbaar) (function (idx) { el.addEventListener("click", function () { vuur(idx); }); })(i);
      grid.appendChild(el);
    }
    blok.appendChild(grid);
    return blok;
  }

  window.spelRegels = {
    N: N, VLENGTE: VLENGTE, plaatsVloot: plaatsVloot, isGezonken: isGezonken, alleGezonken: alleGezonken,
    schiet: schiet, schepenOver: schepenOver, buren: buren, SOORT: SOORT, leeg: leeg,
    vijandBord: function () { return vijandBord; }, vijandGeraden: function () { return vijandGeraden; }
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
