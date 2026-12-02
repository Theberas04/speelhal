// // Nonogram-gebouwen: Van molen tot flatgebouw.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"B": 15, "H": 15, "patroon": [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]], "kleuraantal": 1, "cel": 26};
  var B = CFG.B, H = CFG.H, AANTAL = CFG.kleuraantal || 1;
  var cel = CFG.cel || (B <= 12 ? 30 : B <= 15 ? 26 : 18);
  var KLEUR = CFG.kleuren || ["#2563eb", "#dc2626"];
  var oplossing, bord, markeer, modus, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "display:grid;gap:0;align-items:stretch;";
  vlak.appendChild(houder);
  var gereedschap = document.createElement("div");
  gereedschap.style.cssText = "display:flex;gap:6px;justify-content:center;margin-top:10px;flex-wrap:wrap;";
  vlak.appendChild(gereedschap);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik een vakje om te vullen (" + AANTAL + " kleur" + (AANTAL > 1 ? "en" : "") + "), of kies Markeren.";
  vlak.appendChild(klad);

  function maakOplossing() {
    oplossing = [];
    if (CFG.patroon) {
      for (var r = 0; r < H; r++) oplossing.push(CFG.patroon[r].slice());
      return;
    }
    var d = CFG.dichtheid || 0.5;
    for (r = 0; r < H; r++) { oplossing.push([]); for (var c = 0; c < B; c++) { var v = Math.random() < d ? 1 : 0; if (v && AANTAL > 1 && Math.random() < 0.5) v = 2; oplossing[r].push(v); } }
  }
  function rijenClues(rij) {
    var uit = [], telling = 0, vorige = 0;
    for (var i = 0; i <= B; i++) {
      var v = i < B ? rij[i] : 0;
      if (v === vorige && v !== 0) telling++;
      else { if (vorige !== 0 && telling) uit.push({ kleur: vorige, n: telling }); if (v !== 0) { telling = 1; vorige = v; } else { telling = 0; vorige = 0; } }
    }
    return uit;
  }
  function kolomClues(c) {
    var rij = []; for (var r = 0; r < H; r++) rij.push(oplossing[r][c]);
    return rijenClues(rij);
  }
  function splitsKleur(runs, kleur) { return runs.filter(function (x) { return x.kleur === kleur; }).map(function (x) { return x.n; }); }

  var rijClues = [], kolClues = [], maxR = 0, maxK = 0;
  function berekenClues() {
    rijClues = []; kolClues = []; maxR = 1; maxK = 1;
    for (var r = 0; r < H; r++) { var rl = rijenClues(oplossing[r]); rijClues.push(rl); maxR = Math.max(maxR, AANTAL * rl.length); }
    for (var c = 0; c < B; c++) { var kl = kolomClues(c); kolClues.push(kl); maxK = Math.max(maxK, AANTAL * kl.length); }
    maxR = Math.max(maxR, 1); maxK = Math.max(maxK, 1);
  }

  function teken() {
    houder.innerHTML = "";
    var kol = maxR + B, rij = maxK + H;
    houder.style.gridTemplateColumns = "repeat(" + kol + ", " + cel + "px)";
    houder.style.gridTemplateRows = "repeat(" + rij + ", " + cel + "px)";
    var r, c, i;
    // bovenhoek + kolom-clues
    for (r = 0; r < maxK; r++) {
      for (c = 0; c < maxR; c++) { houder.appendChild(document.createElement("div")); }
      for (c = 0; c < B; c++) {
        var kc = splitsKleur(kolClues[c], 1), kc2 = splitsKleur(kolClues[c], 2);
        var samen = AANTAL > 1 ? kc.concat(kc2) : kc;
        var wrap = document.createElement("div");
        wrap.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:flex-end;font-size:" + (cel < 22 ? "0.55rem" : "0.72rem") + ";color:#374151;overflow:hidden;";
        var nodig = samen.slice(-(maxK - r));
        nodig.forEach(function (n) { wrap.appendChild(document.createTextNode(n)); });
        houder.appendChild(wrap);
      }
    }
    for (r = 0; r < H; r++) {
      for (c = 0; c < maxR; c++) {
        var rc = splitsKleur(rijClues[r], 1), rc2 = splitsKleur(rijClues[r], 2);
        var samen2 = AANTAL > 1 ? rc.concat(rc2) : rc;
        var w2 = document.createElement("div");
        w2.style.cssText = "display:flex;align-items:center;justify-content:flex-end;gap:3px;padding-right:3px;font-size:" + (cel < 22 ? "0.55rem" : "0.75rem") + ";color:#374151;overflow:hidden;";
        var nodig2 = samen2.slice(-(maxR - c));
        nodig2.forEach(function (n) { w2.appendChild(document.createTextNode(n)); });
        houder.appendChild(w2);
      }
      for (c = 0; c < B; c++) houder.appendChild(maakVak(r, c));
    }
    gereedschap.innerHTML = "";
    var opties = [];
    if (AANTAL > 1) { opties = [["Kleur 1", 1], ["Kleur 2", 2], ["Markeren", 0]]; }
    else opties = [["Vullen", 1], ["Markeren", 0]];
    opties.forEach(function (o) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "min-height:36px;" + (modus === o[1] ? "border-color:#2563eb;color:#2563eb;font-weight:700;" : "");
      kn.textContent = o[0];
      kn.addEventListener("click", function () { modus = o[1]; teken(); });
      gereedschap.appendChild(kn);
    });
  }

  function maakVak(r, c) {
    var vak = document.createElement("div");
    var v = bord[r][c];
    vak.style.cssText = "box-sizing:border-box;border:1px solid #cbd5e1;display:grid;place-items:center;cursor:pointer;user-select:none;background:#f8fafc;";
    var bin = document.createElement("div");
    bin.style.cssText = "width:78%;height:78%;border-radius:3px;";
    if (v === 1) bin.style.background = KLEUR[0];
    else if (v === 2) bin.style.background = KLEUR[1];
    vak.appendChild(bin);
    if (markeer[r][c]) { var x = document.createElement("span"); x.style.cssText = "position:absolute;font-size:" + (cel * 0.7) + "px;color:#94a3b8;"; x.textContent = "×"; vak.style.position = "relative"; vak.appendChild(x); }
    vak.addEventListener("click", function () { klik(r, c, false); });
    vak.addEventListener("contextmenu", function (e) { e.preventDefault(); klik(r, c, true); });
    return vak;
  }
  function klik(r, c, rechts) {
    if (afgelopen) return;
    if (rechts || modus === 0) { markeer[r][c] = !markeer[r][c]; teken(); return; }
    var v = bord[r][c];
    if (AANTAL > 1) v = v >= 2 ? 0 : v + 1;
    else v = v === 1 ? 0 : 1;
    bord[r][c] = v; if (markeer[r][c]) markeer[r][c] = false;
    zetten++;
    Speelhal.bezig(geteld());
    teken();
    controleer();
  }
  function geteld() { var n = 0; for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) if (bord[r][c] === oplossing[r][c] && oplossing[r][c] !== 0) n++; return n; }
  function controleer() {
    var klaar = true;
    for (var r = 0; r < H && klaar; r++) for (var c = 0; c < B; c++) { var w = oplossing[r][c]; if (w === 0 && bord[r][c] !== 0) { klaar = false; break; } if (w !== 0 && bord[r][c] !== w) { klaar = false; break; } }
    if (klaar) {
      afgelopen = true;
      klad.textContent = "Plaatje klopt!";
      Speelhal.klaar({ score: Math.max(0, B * H * 8 - Math.round((Date.now() - startTijd) / 1000)), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "nonogram opgelost" });
    }
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; modus = AANTAL > 1 ? 1 : 1;
    maakOplossing(); berekenClues();
    bord = []; markeer = [];
    for (var r = 0; r < H; r++) { bord.push([]); markeer.push([]); for (var c = 0; c < B; c++) { bord[r].push(0); markeer[r].push(false); } }
    Speelhal.bezig(0);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
