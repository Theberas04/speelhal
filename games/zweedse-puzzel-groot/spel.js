// Zweedse puzzel groot: een kruiswoordpuzzel zonder zwarte vakjes. Vul alle letters in.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "TRAP", "c": "gaat naar boven"}, {"w": "ZOLDER", "c": "onder het dak"}, {"w": "KELDER", "c": "onder het huis"}, {"w": "GARAGE", "c": "voor de auto"}, {"w": "TUIN", "c": "achter het huis"}, {"w": "HEG", "c": "groene afscheiding"}, {"w": "SCHUUR", "c": "berging"}, {"w": "DAK", "c": "bovenop het huis"}, {"w": "GEVEL", "c": "voorkant van het huis"}, {"w": "SLOT", "c": "op de deur"}, {"w": "BEL", "c": "naast de deur"}, {"w": "POORT", "c": "grote toegang"}, {"w": "KAMER", "c": "vertrek"}, {"w": "STOEL", "c": "zitmeubel"}, {"w": "RAAM", "c": "glas in de muur"}, {"w": "LAMP", "c": "geeft licht"}, {"w": "TAFEL", "c": "eetmeubel"}, {"w": "VLOER", "c": "onder je voeten"}];
  var cellen = {}, rooster = [], vakken = [], nummers = {}, breedte, hoogte, rmin = 0, cmin = 0, ingevuld = {}, zetten, klaar, bord, meld;
  function leeg(r, c) { return !cellen[r + "," + c]; }
  function zet(r, c, l) { cellen[r + "," + c] = l; }
  function probeer(w, rr, cc, dr, dc, kies) {
    var ok = true, kruis = 0;
    if (!leeg(rr - dr, cc - dc) || !leeg(rr + dr * w.length, cc + dc * w.length)) return;
    for (var i = 0; i < w.length; i++) {
      var r = rr + dr * i, c = cc + dc * i, h = cellen[r + "," + c];
      if (h) { if (h !== w[i]) { ok = false; break; } kruis++; }
      else if (dr === 0) { if (!leeg(r - 1, c) || !leeg(r + 1, c)) { ok = false; break; } }
      else { if (!leeg(r, c - 1) || !leeg(r, c + 1)) { ok = false; break; } }
    }
    if (ok && kruis > 0) kies({ rr: rr, cc: cc, dr: dr, dc: dc, kruis: kruis });
  }
  function bouw() {
    cellen = {};
    var lijst = WOORDEN.slice().sort(function (a, b) { return b.w.length - a.w.length; });
    for (var i = 0; i < lijst[0].w.length; i++) zet(0, i, lijst[0].w[i]);
    for (var wi = 1; wi < lijst.length; wi++) {
      var w = lijst[wi].w, beste = null, sleutels = Object.keys(cellen);
      function kies(b) { if (!beste || b.kruis > beste.kruis) beste = b; }
      for (var s = 0; s < sleutels.length; s++) {
        var stuk = sleutels[s].split(","), r0 = +stuk[0], c0 = +stuk[1], L = cellen[sleutels[s]];
        for (var k = 0; k < w.length; k++) {
          if (w[k] !== L) continue;
          probeer(w, r0, c0 - k, 0, 1, kies);
          probeer(w, r0 - k, c0, 1, 0, kies);
        }
      }
      if (beste) for (var j = 0; j < w.length; j++) zet(beste.rr + beste.dr * j, beste.cc + beste.dc * j, w[j]);
    }
  }
  function snijd() {
    var rs = Object.keys(cellen).map(function (k) { return +k.split(",")[0]; });
    var cs = Object.keys(cellen).map(function (k) { return +k.split(",")[1]; });
    rmin = Math.min.apply(null, rs); cmin = Math.min.apply(null, cs);
    hoogte = Math.max.apply(null, rs) - rmin + 1; breedte = Math.max.apply(null, cs) - cmin + 1;
    for (var r = 0; r < hoogte; r++) { rooster.push([]); for (var c = 0; c < breedte; c++) rooster[r].push(cellen[(r + rmin) + "," + (c + cmin)] || null); }
  }
  function telVakken() {
    var n = 0;
    for (var r = 0; r < hoogte; r++) for (var c = 0; c < breedte; c++) {
      if (!rooster[r][c]) continue;
      var ac = (c === 0 || !rooster[r][c - 1]) && (c + 1 < breedte && rooster[r][c + 1]);
      var ne = (r === 0 || !rooster[r - 1][c]) && (r + 1 < hoogte && rooster[r + 1][c]);
      if (ac || ne) { n++; nummers[r + "," + c] = n; }
      if (ac) { var w = "", i = c; while (i < breedte && rooster[r][i]) { w += rooster[r][i]; i++; } vakken.push({ r: r, c: c, dir: "A", len: w.length, num: n, woord: w }); }
      if (ne) { var w2 = "", j = r; while (j < hoogte && rooster[j][c]) { w2 += rooster[j][c]; j++; } vakken.push({ r: r, c: c, dir: "N", len: w2.length, num: n, woord: w2 }); }
    }
  }
  function klaarheid(w) { for (var i = 0; i < WOORDEN.length; i++) if (WOORDEN[i].w === w) return WOORDEN[i].c; return ""; }
  function opbouw() {
    var sch = document.createElement("div");
    sch.style.cssText = "display:flex;gap:18px;flex-wrap:wrap;justify-content:center;align-items:flex-start;max-width:960px";
    vlak.appendChild(sch);
    bord = document.createElement("div"); bord.className = "grid"; bord.style.gridTemplateColumns = "repeat(" + breedte + ", 30px)";
    var zijkant = document.createElement("div"); zijkant.style.cssText = "max-width:380px;font-size:.86rem;color:#3a4152";
    sch.appendChild(bord); sch.appendChild(zijkant);
    meld = document.createElement("p"); meld.className = "klad";
    var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
    knop.addEventListener("click", kijk);
    vlak.appendChild(meld); vlak.appendChild(knop);
    [["Horizontaal", "A"], ["Verticaal", "N"]].forEach(function (kop) {
      var h3 = document.createElement("h3"); h3.textContent = kop[0]; h3.style.margin = ".2rem 0"; zijkant.appendChild(h3);
      vakken.filter(function (v) { return v.dir === kop[1]; }).forEach(function (v) {
        var p = document.createElement("div"); p.textContent = v.num + ". " + klaarheid(v.woord) + " (" + v.len + ")"; zijkant.appendChild(p);
      });
    });
  }
  function nieuw() { bouw(); snijd(); telVakken(); ingevuld = {}; zetten = 0; klaar = false; vlak.innerHTML = ""; opbouw(); Speelhal.bezig(0); teken(); }
  function teken() {
    bord.innerHTML = "";
    for (var r = 0; r < hoogte; r++) for (var c = 0; c < breedte; c++) {
      if (!rooster[r][c]) { bord.appendChild(document.createElement("div")); continue; }
      var cel = document.createElement("div"); cel.style.cssText = "position:relative;width:30px;height:30px";
      var num = nummers[r + "," + c];
      if (num) { var lab = document.createElement("span"); lab.textContent = num; lab.style.cssText = "position:absolute;top:-2px;left:1px;font-size:.5rem;color:#8891a5"; cel.appendChild(lab); }
      var inp = document.createElement("input"); inp.maxLength = 1;
      inp.style.cssText = "width:30px;height:30px;text-align:center;font-size:1rem;text-transform:uppercase;border:1px solid #c7d7ff;border-radius:5px;padding:0";
      inp.value = ingevuld[r + "," + c] || "";
      (function (r2, c2, el) {
        el.addEventListener("input", function () {
          el.value = (el.value || "").toUpperCase().replace(/[^A-Z]/g, "").slice(-1);
          ingevuld[r2 + "," + c2] = el.value; zetten++; Speelhal.bezig(zetten); if (goedVol()) kijk();
        });
      })(r, c, inp);
      cel.appendChild(inp); bord.appendChild(cel);
    }
  }
  function goedVol() { for (var r = 0; r < hoogte; r++) for (var c = 0; c < breedte; c++) if (rooster[r][c] && !ingevuld[r + "," + c]) return false; return true; }
  function kijk() {
    if (klaar) return;
    if (!goedVol()) { meld.textContent = "Nog niet alle vakjes zijn gevuld."; return; }
    for (var r = 0; r < hoogte; r++) for (var c = 0; c < breedte; c++) if (rooster[r][c] && ingevuld[r + "," + c] !== rooster[r][c]) { meld.textContent = "Er zitten nog fouten in."; return; }
    klaar = true; meld.textContent = "Alles klopt!";
    Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "kruiswoord opgelost" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
