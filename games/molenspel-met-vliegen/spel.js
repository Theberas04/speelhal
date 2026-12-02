// Molenspel met vliegen: met drie stukken mag je overal heen springen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var punten = [], buur = [], lijnen = [], bord = [];
  var fase, plaats, gekozen, klaar, beurt, begin, zetten, slaS, AANTAL = 12;
  var doek = document.createElement("canvas"), stift;
  doek.width = doek.height = 360;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  (function bouw() {
    var idx = {}, r, i, ringVan = [0];
    var coords = [[1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1]];
    function key(x, y) { return x + "," + y; }
    function voeg(a, b) { if (buur[a].indexOf(b) < 0) { buur[a].push(b); buur[b].push(a); } }
    for (r = 1; r <= 4; r++) {
      ringVan[r] = punten.length;
      for (i = 0; i < 8; i++) { var x = coords[i][0] * r, y = coords[i][1] * r; idx[key(x, y)] = punten.length; punten.push({ x: x, y: y }); buur.push([]); }
    }
    for (r = 1; r <= 4; r++) for (i = 0; i < 8; i++) voeg(ringVan[r] + i, ringVan[r] + (i + 1) % 8);
    [1, 3, 5, 7].forEach(function (p) { for (r = 1; r <= 3; r++) voeg(ringVan[r] + p, ringVan[r + 1] + p); });
    for (r = 1; r <= 4; r++) for (i = 0; i < 8; i++) lijnen.push([ringVan[r] + i, ringVan[r] + (i + 1) % 8, ringVan[r] + (i + 2) % 8]);
    [1, 3, 5, 7].forEach(function (p) { for (var s = 0; s < 2; s++) lijnen.push([ringVan[1 + s] + p, ringVan[2 + s] + p, ringVan[3 + s] + p]); });
  })();

  function plek(i) { return { x: (punten[i].x + 4) * 40 + 20, y: (punten[i].y + 4) * 40 + 20 }; }
  function molen(i, p) { return lijnen.some(function (l) { return l.indexOf(i) >= 0 && bord[l[0]] === p && bord[l[1]] === p && bord[l[2]] === p; }); }
  function stukken(p) { var n = 0, i; for (i = 0; i < bord.length; i++) if (bord[i] === p) n++; return n; }
  function alleInMolens(kleur) { var s = []; for (var i = 0; i < bord.length; i++) if (bord[i] === kleur) s.push(i); return s.length > 0 && s.every(function (p) { return molen(p, kleur); }); }
  function magSla(doel) { if (bord[doel] !== 1 && bord[doel] !== 2) return false; if (!molen(doel, bord[doel])) return true; return alleInMolens(bord[doel]); }
  function loopZetten(p) {
    var u = [], i, j;
    if (stukken(p) <= 3) { for (i = 0; i < bord.length; i++) if (bord[i] === p) for (j = 0; j < bord.length; j++) if (!bord[j]) u.push({ van: i, naar: j }); return u; }
    for (i = 0; i < bord.length; i++) if (bord[i] === p) buur[i].forEach(function (n) { if (!bord[n]) u.push({ van: i, naar: n }); });
    return u;
  }
  function kanSpelen(p) { return fase === "leg" || (stukken(p) >= 3 && loopZetten(p).length > 0); }

  function nieuw() {
    bord = new Array(punten.length).fill(0);
    fase = "leg"; plaats = [0, AANTAL, AANTAL]; gekozen = -1; klaar = false; beurt = 1;
    begin = Date.now(); zetten = 0; slaS = 0;
    klad.textContent = "Jij bent blauw en begint. Met drie stukken mag je vliegen (overal heen).";
    Speelhal.bezig(0);
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function naBeurt() {
    if (fase === "leg" && plaats[1] === 0 && plaats[2] === 0) fase = "lopen";
    var tegen = beurt === 1 ? 2 : 1;
    if (fase === "lopen" && !kanSpelen(tegen)) {
      return einde(beurt === 1, (beurt === 1 ? "Je won: " : "De computer won: ") + "de ander kan niet meer.");
    }
    beurt = tegen; teken();
    if (beurt === 2) setTimeout(zwart, 320);
  }

  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (slaS) {
      if (bord[i] === 2 && magSla(i)) {
        bord[i] = 0; slaS = 0;
        teken(); naBeurt();
      } else if (bord[i] === 2) { klad.textContent = "Die steen staat in een molen; kies een vrije steen."; }
      else if (stukken(2) === 0) { slaS = 0; naBeurt(); }
      return;
    }
    if (fase === "leg") {
      if (bord[i]) return;
      bord[i] = 1; zetten++; plaats[1]--; teken();
      if (molen(i, 1) && stukken(2) > 0) { slaS = 1; return; }
      naBeurt(); return;
    }
    if (gekozen < 0) { if (bord[i] === 1) gekozen = i; teken(); return; }
    if ((buur[gekozen].indexOf(i) >= 0 || stukken(1) <= 3) && !bord[i]) {
      bord[i] = 1; bord[gekozen] = 0; zetten++; gekozen = -1; teken();
      if (molen(i, 1) && stukken(2) > 0) { slaS = 1; return; }
      naBeurt(); return;
    }
    gekozen = bord[i] === 1 ? i : -1;
    teken();
  }

  function zwart() {
    if (klaar || beurt !== 2) return;
    var i;
    if (slaS) {
      var wit = [];
      for (i = 0; i < bord.length; i++) if (bord[i] === 1 && magSla(i)) wit.push(i);
      if (wit.length) bord[wit[Math.floor(Math.random() * wit.length)]] = 0;
      slaS = 0; naBeurt(); return;
    }
    if (fase === "leg") {
      var leeg = [];
      for (i = 0; i < bord.length; i++) if (!bord[i]) leeg.push(i);
      if (!leeg.length) { naBeurt(); return; }
      var kies = -1;
      for (i = 0; i < leeg.length && kies < 0; i++) { bord[leeg[i]] = 2; if (molen(leeg[i], 2)) kies = leeg[i]; bord[leeg[i]] = 0; }
      if (kies < 0) kies = leeg[Math.floor(Math.random() * leeg.length)];
      bord[kies] = 2; zetten++; plaats[2]--; teken();
      if (molen(kies, 2) && stukken(1) > 0) { slaS = 2; setTimeout(zwart, 320); return; }
      naBeurt(); return;
    }
    var zetten2 = loopZetten(2);
    if (!zetten2.length) return einde(true, "De computer kan niet meer.");
    var kies2 = zetten2[Math.floor(Math.random() * zetten2.length)];
    bord[kies2.naar] = 2; bord[kies2.van] = 0; zetten++; teken();
    if (molen(kies2.naar, 2) && stukken(1) > 0) { slaS = 2; setTimeout(zwart, 320); return; }
    naBeurt();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 360, 360);
    stift.strokeStyle = "#c9cdda"; stift.lineWidth = 3;
    var i;
    for (i = 0; i < punten.length; i++) buur[i].forEach(function (n) {
      if (n > i) { var a = plek(i), b = plek(n); stift.beginPath(); stift.moveTo(a.x, a.y); stift.lineTo(b.x, b.y); stift.stroke(); }
    });
    for (i = 0; i < punten.length; i++) {
      var p = plek(i);
      stift.beginPath(); stift.arc(p.x, p.y, 11, 0, Math.PI * 2);
      stift.fillStyle = bord[i] === 0 ? (gekozen === i ? "#b8c9f7" : "#e2e6f0") : bord[i] === 1 ? "#2563eb" : "#1b1f2a";
      stift.fill();
      stift.lineWidth = 2; stift.strokeStyle = "#8a93a8"; stift.stroke();
    }
  }

  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    var beste = -1, bd = 1e9;
    punten.forEach(function (p, idx) { var sp = plek(idx); var d = Math.abs(sp.x - px) + Math.abs(sp.y - py); if (d < bd) { bd = d; beste = idx; } });
    if (bd < 22) klik(beste);
  });

  window.__regels = { zetBord: function (b) { bord = b.slice(); }, molen: molen, magSla: magSla, alleInMolens: alleInMolens,
    loopZetten: loopZetten, stukken: stukken, AANTAL: AANTAL, bord: function () { return bord; }, grootte: punten.length };
  window.spelOpnieuw = nieuw;
  nieuw();
})();