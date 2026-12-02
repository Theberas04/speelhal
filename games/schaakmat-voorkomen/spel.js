// Schaakmat voorkomen: een schaakpuzzel. Klik een stuk en daarna het vak waar het heen moet.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PIECES = [["W", "K", 6, 7], ["W", "P", 5, 6], ["W", "P", 6, 6], ["W", "P", 7, 6], ["B", "K", 6, 0], ["B", "R", 1, 0]];
  var MODUS = "voorkom";
  var RICHT = { R: [[1,0],[-1,0],[0,1],[0,-1]], B: [[1,1],[1,-1],[-1,1],[-1,-1]], N: [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]] };
  var bord, keuze, zetten, klaar;
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(8, 56px)"; rooster.style.gap = "0";
  vlak.appendChild(rooster);
  var meld = document.createElement("p"); meld.className = "klad"; vlak.appendChild(meld);
  var TEKEN = /[KQRBNP]/;

  function nieuw() {
    bord = []; for (var r = 0; r < 8; r++) { bord.push([]); for (var c = 0; c < 8; c++) bord[r].push(null); }
    PIECES.forEach(function (p) { bord[p[3]][p[2]] = p[0] + p[1]; });
    keuze = null; zetten = 0; klaar = false;
    meld.textContent = MODUS === "voorkom" ? "Zwart dreigt mat. Speel de zet die de mat voorkomt." : "Vind de winnende zet.";
    Speelhal.bezig(0); teken();
  }
  function binnen(c, r) { return c >= 0 && c < 8 && r >= 0 && r < 8; }
  function schuifVan(b, c, r, dirs, kleur, uit) {
    for (var d = 0; d < dirs.length; d++) { var dc = dirs[d][0], dr = dirs[d][1], nc = c + dc, nr = r + dr;
      while (binnen(nc, nr)) { var p = b[nr][nc]; if (!p) uit.push([c, r, nc, nr]); else { if (p[0] !== kleur) uit.push([c, r, nc, nr]); break; } nc += dc; nr += dr; } }
  }
  function pseudo(b, kleur) {
    var uit = [];
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      var p = b[r][c]; if (!p || p[0] !== kleur) continue;
      var t = p[1];
      if (t === "R") schuifVan(b, c, r, RICHT.R, kleur, uit);
      else if (t === "B") schuifVan(b, c, r, RICHT.B, kleur, uit);
      else if (t === "Q") schuifVan(b, c, r, RICHT.R.concat(RICHT.B), kleur, uit);
      else if (t === "N") { for (var d = 0; d < RICHT.N.length; d++) { var nc = c + RICHT.N[d][0], nr = r + RICHT.N[d][1]; if (binnen(nc, nr) && (!b[nr][nc] || b[nr][nc][0] !== kleur)) uit.push([c, r, nc, nr]); } }
      else if (t === "K") { for (var dc2 = -1; dc2 <= 1; dc2++) for (var dr2 = -1; dr2 <= 1; dr2++) { if (!dc2 && !dr2) continue; var nc2 = c + dc2, nr2 = r + dr2; if (binnen(nc2, nr2) && (!b[nr2][nc2] || b[nr2][nc2][0] !== kleur)) uit.push([c, r, nc2, nr2]); } }
      else if (t === "P") { var dir = kleur === "W" ? -1 : 1, nr3 = r + dir;
        if (binnen(c, nr3) && !b[nr3][c]) uit.push([c, r, c, nr3]);
        for (var dc3 = -1; dc3 <= 1; dc3 += 2) { var nc3 = c + dc3; if (binnen(nc3, nr3) && b[nr3][nc3] && b[nr3][nc3][0] !== kleur) uit.push([c, r, nc3, nr3]); } }
    }
    return uit;
  }
  function aangevallen(b, c, r, door) {
    for (var rr = 0; rr < 8; rr++) for (var cc = 0; cc < 8; cc++) {
      var p = b[rr][cc]; if (!p || p[0] !== door) continue; var t = p[1];
      if (t === "N") { for (var d = 0; d < RICHT.N.length; d++) if (cc + RICHT.N[d][0] === c && rr + RICHT.N[d][1] === r) return true; }
      else if (t === "K") { if (Math.abs(cc - c) <= 1 && Math.abs(rr - r) <= 1 && (cc !== c || rr !== r)) return true; }
      else if (t === "P") { var dir = door === "W" ? -1 : 1; if (rr + dir === r && Math.abs(cc - c) === 1) return true; }
      else if (t === "R" || t === "Q" || t === "B") {
        var dirs = t === "R" ? RICHT.R : (t === "B" ? RICHT.B : RICHT.R.concat(RICHT.B));
        for (var d2 = 0; d2 < dirs.length; d2++) { var dc = dirs[d2][0], dr = dirs[d2][1], nc = cc + dc, nr = rr + dr, ok = false;
          while (binnen(nc, nr)) { if (nc === c && nr === r) { ok = true; break; } if (b[nr][nc]) break; nc += dc; nr += dr; } if (ok) return true; }
      }
    }
    return false;
  }
  function koning(b, kleur) { for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) if (b[r][c] === kleur + "K") return [c, r]; return [0, 0]; }
  function inCheck(b, kleur) { var k = koning(b, kleur); return aangevallen(b, k[0], k[1], kleur === "W" ? "B" : "W"); }
  function kopie(b) { var n = []; for (var r = 0; r < 8; r++) { n.push([]); for (var c = 0; c < 8; c++) n[r].push(b[r][c]); } return n; }
  function legaal(b, kleur) { var ps = pseudo(b, kleur), uit = []; for (var i = 0; i < ps.length; i++) { var m = ps[i], n = kopie(b); n[m[3]][m[2]] = n[m[1]][m[0]]; n[m[1]][m[0]] = null; if (!inCheck(n, kleur)) uit.push(m); } return uit; }
  function doeZet(b, m) { var n = kopie(b); n[m[3]][m[2]] = n[m[1]][m[0]]; n[m[1]][m[0]] = null; return n; }
  function isMat(b, kleur) { return inCheck(b, kleur) && legaal(b, kleur).length === 0; }
  function matIn1(b, kleur) { var ms = legaal(b, kleur); for (var i = 0; i < ms.length; i++) if (isMat(doeZet(b, ms[i]), kleur === "W" ? "B" : "W")) return ms[i]; return null; }

  function klik(c, r) {
    if (klaar) return;
    var p = bord[r][c];
    if (keuze) {
      var m = [keuze[0], keuze[1], c, r];
      var ms = legaal(bord, "W"), geldig = ms.some(function (x) { return x.join("") === m.join(""); });
      if (geldig) { speel(m); return; }
      if (p && p[0] === "W") { keuze = [c, r]; teken(); return; }
      keuze = null; teken(); return;
    }
    if (p && p[0] === "W") { keuze = [c, r]; teken(); }
  }
  function speel(m) {
    bord = doeZet(bord, m); keuze = null; zetten++;
    if (isMat(bord, "B")) {
      klaar = true; meld.textContent = "Mat! (" + zetten + " zetten)";
      Speelhal.klaar({ score: 1, zetten: zetten, gewonnen: true, detail: "mat in " + zetten + " zetten" });
      teken(); return;
    }
    if (MODUS === "voorkom") {
      if (!matIn1(bord, "B") && !inCheck(bord, "W")) {
        klaar = true; meld.textContent = "Goed: de mat is voorkomen!";
        Speelhal.klaar({ score: 1, zetten: zetten, gewonnen: true, detail: "mat voorkomen" });
        teken(); return;
      }
    } else if (MODUS === "mat2") {
      var ms = legaal(bord, "B");
      if (ms.length) { bord = doeZet(bord, ms[Math.floor(Math.random() * ms.length)]); zetten++; }
    }
    Speelhal.bezig(zetten); teken();
  }
  function teken() {
    rooster.innerHTML = "";
    var ms = keuze ? legaal(bord, "W") : [];
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      var cel = document.createElement("div");
      var donker = (r + c) % 2 === 1;
      var isDoel = ms.some(function (m) { return m[2] === c && m[3] === r; });
      cel.style.cssText = "width:56px;height:56px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.5rem;cursor:pointer;background:" + (donker ? "#b9c6dd" : "#f0f3fa") + (isDoel ? ";box-shadow:inset 0 0 0 3px #2563eb" : "") + ";color:" + (keuze && keuze[0] === c && keuze[1] === r ? "#2563eb" : "inherit");
      var p = bord[r][c];
      if (p) { cel.textContent = p[1]; cel.style.color = p[0] === "W" ? "#1b1f2a" : "#8a1420"; cel.style.textShadow = p[0] === "W" ? "0 0 2px #fff" : "none"; }
      (function (cc, rr) { cel.addEventListener("click", function () { klik(cc, rr); }); })(c, r);
      rooster.appendChild(cel);
    }
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
