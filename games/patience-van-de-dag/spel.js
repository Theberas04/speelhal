// Patience van de dag -- dit spel volgt zijn eigen echte regels.
(function () {
  "use strict";

var RANG = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "B", "D", "H"];
var KLEUREN = ["harten", "ruiten", "klaveren", "schoppen"];
var TEEKEN = ["\u2665", "\u2666", "\u2663", "\u2660"];
function rood(s) { return s === 0 || s === 1; }
function maakDeck(dekken, jokers) {
  var dek = [], d, s, w, j;
  for (d = 0; d < (dekken || 1); d++) for (s = 0; s < 4; s++) for (w = 1; w <= 13; w++) dek.push({ s: s, w: w });
  for (j = 0; j < (jokers || 0); j++) dek.push({ s: -1, w: 0, joker: true });
  return dek;
}
// Mulberry32: een klein, eerlijk en herhaalbaar zaadje-generator.
function rng(zaad) {
  var a = zaad >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Fisher-Yates. Zonder zaadje: Math.random; met zaadje: herhaalbaar voor de test.
function schud(dek, zaad) {
  var r = (zaad === undefined || zaad === null) ? Math.random : rng(zaad);
  for (var i = dek.length - 1; i > 0; i--) {
    var j = Math.floor(r() * (i + 1));
    var t = dek[i]; dek[i] = dek[j]; dek[j] = t;
  }
  return dek;
}
function kaartNaam(c) { return c.joker ? "joker" : RANG[c.w] + TEEKEN[c.s]; }
function kopie(c) { return { s: c.s, w: c.w, joker: c.joker }; }
function diepKopie(S) { return JSON.parse(JSON.stringify(S)); }


function div(css) { var e = document.createElement("div"); if (css) e.style.cssText = css; return e; }
function knop(txt, css) {
  var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
  if (txt != null) b.textContent = txt; if (css) b.style.cssText = css; return b;
}
function kaartEl(c, cb, opties) {
  opties = opties || {};
  var b = document.createElement("button"); b.type = "button";
  var w = opties.b || 46, h = opties.h || 62;
  b.style.cssText = "width:" + w + "px;height:" + h + "px;border-radius:7px;border:1px solid #64748b;" +
    "font-weight:700;font-size:.72rem;text-align:left;padding:3px;box-sizing:border-box;line-height:1.05;";
  if (c && c.joker) { b.style.background = "#f5f3ff"; b.style.color = "#7c3aed"; b.textContent = "joker"; }
  else if (c && opties.open !== false) {
    b.style.background = "#fff"; b.style.color = rood(c.s) ? "#c0272d" : "#1b1f2a";
    b.textContent = RANG[c.w] + TEEKEN[c.s];
  } else {
    b.style.background = "repeating-linear-gradient(45deg,#4f46e5,#4f46e5 5px,#6366f1 5px,#6366f1 10px)";
    b.style.color = "transparent"; b.textContent = ".";
  }
  if (opties.sel) b.style.outline = "3px solid #facc15";
  if (cb) b.addEventListener("click", cb);
  return b;
}
function legeEl(cb, label, w, h) {
  var d = document.createElement("div");
  d.style.cssText = "width:" + (w || 46) + "px;height:" + (h || 62) + "px;border:2px dashed #94a3b8;" +
    "border-radius:7px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;" +
    "font-size:.7rem;color:#64748b;text-align:center;";
  if (label) d.textContent = label;
  if (cb) d.addEventListener("click", cb);
  return d;
}
function plaatsGelijk(a, b) {
  if (!a || !b) return false;
  if (a.t !== b.t) return false;
  if (a.t === "kol" || a.t === "res") return a.c === b.c && a.i === b.i;
  if (a.t === "fund" || a.t === "cel") return a.k === b.k;
  return true;
}


var SPEL = (function () {
  var RES_HERVUL = false;
  function top(a) { return a && a.length ? a[a.length - 1] : null; }
  function zaad() { var d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }

  function deal(dek, S) { var c, k, p = 0;
    for (c = 0; c < 7; c++) { S.kolommen[c] = []; for (k = 0; k <= c; k++) { var kk = dek[p++]; kk.open = (k === c); S.kolommen[c].push(kk); } }
    S.stock = dek.slice(p); for (c = 0; c < S.stock.length; c++) S.stock[c].open = false;
    S.fund = [[], [], [], []]; S.cellen = null; S.reserve = null; }

  function nieuw(z) {
    var S = { kolommen: [], fund: [], stock: [], afleg: [], cellen: null, reserve: null,
              zicht: 1, hergebruik: -1, runs: 0, base: 0,
              breedte: 46, hoogte: 62, overlap: 20, zetten: 0, klaar: false };
    var dek = schud(maakDeck(1, 0), z);
    deal(dek, S);
    return S;
  }

  function bouwtOp(onder, boven) { return !!(onder && boven && boven.w === onder.w - 1 && rood(onder.s) !== rood(boven.s)); }
  function fundIndex(S, c) { if (c.joker) { for (var k = 0; k < 4; k++) if (S.fund[k].length < 13) return k; return -1; }
    var p = S.fund[c.s]; var tw = p.length ? p[p.length - 1].w : 0; return c.w === tw + 1 ? c.s : -1; }
  function kolomBron(S, c, i) { var kol = S.kolommen[c];
    if (!kol[i] || !kol[i].open) return null;
    for (var k = i; k < kol.length; k++) {
      if (!kol[k].open) return null;
      if (k > i) { var a = kol[k - 1], b = kol[k]; if (b.w !== a.w - 1 || rood(a.s) === rood(b.s)) return null; }
    }
    return kol.slice(i); }
  function leegOk(kaart, S) { return !!kaart && kaart.w === 13 && !kaart.joker; }
  function resNaarKolom(kaart, S) { return false; }
  function resNaarFund(S, c) { return false; }
  function naZet(S) { return; }
  function klaar(S) { return fundVol(S) === 52; }
  function tekst(S) { return "Op de fundamenten: " + fundVol(S) + " - zetten: " + S.zetten; }

  function fundVol(S) { var n = 0, k; for (k = 0; k < S.fund.length; k++) n += S.fund[k].length; return n; }
  function ontbloot(S, c) { var t = top(S.kolommen[c]); if (t && t.open === false) t.open = true; }
  function ontblootAlles(S) { for (var c = 0; c < S.kolommen.length; c++) ontbloot(S, c); }

  function pastOpKolom(S, kaart, c) {
    var kol = S.kolommen[c];
    if (c === undefined || !kol) return false;
    return kol.length ? bouwtOp(top(kol), kaart) : leegOk(kaart, S);
  }

  function zet(S, van, naar) {
    if (!S || S.klaar) return false;
    if (van.t === "stock") return naar.t === "stock" ? stockActie(S) : false;
    var bron = null, haal = null;
    if (van.t === "kol") {
      var kol = S.kolommen[van.c];
      if (van.i < 0 || van.i >= kol.length || !kol[van.i].open) return false;
      bron = kolomBron(S, van.c, van.i);
      if (!bron) return false;
      haal = function () { kol.splice(kol.length - bron.length, bron.length); };
    } else if (van.t === "afleg") {
      if (!S.afleg.length) return false; bron = [top(S.afleg)];
      haal = function () { S.afleg.pop(); };
    } else if (van.t === "cel") {
      if (!S.cellen || !S.cellen[van.k]) return false; bron = [S.cellen[van.k]];
      haal = function () { S.cellen[van.k] = null; };
    } else if (van.t === "res") {
      if (!S.reserve || !top(S.reserve[van.c])) return false; bron = [top(S.reserve[van.c])];
      haal = function () { S.reserve[van.c].pop(); };
    } else return false;
    var kaart = bron[0];
    if (naar.t === "fund") {
      if (van.t === "res" && !resNaarFund(S, kaart)) return false;
      if (bron.length !== 1) return false;
      var fi = fundIndex(S, kaart);
      if (fi < 0) return false;
      haal(); S.fund[fi].push(kaart); return na(S);
    }
    if (naar.t === "kol") {
      if (van.t === "res" && !resNaarKolom(S, kaart)) return false;
      if (van.t === "kol" && naar.c === van.c) return false;
      if (!S.kolommen[naar.c]) return false;
      if (!pastOpKolom(S, kaart, naar.c)) return false;
      haal(); for (var i = 0; i < bron.length; i++) S.kolommen[naar.c].push(bron[i]); return na(S);
    }
    if (naar.t === "cel") {
      if (!S.cellen || bron.length !== 1) return false;
      for (var k = 0; k < S.cellen.length; k++) if (!S.cellen[k]) { haal(); S.cellen[k] = kaart; return na(S); }
      return false;
    }
    if (naar.t === "res") {
      if (!RES_HERVUL || (van.t !== "kol" && van.t !== "afleg") || bron.length !== 1) return false;
      for (var r = 0; r < S.reserve.length; r++) if (!S.reserve[r].length) { haal(); S.reserve[r].push(kaart); return na(S); }
      return false;
    }
    return false;
  }

  function na(S) {
    S.zetten++; ontblootAlles(S); naZet(S);
    return true;
  }

  function bronbaar(S, plaats) {
    if (!S || S.klaar) return false;
    if (plaats.t === "kol") { var kol = S.kolommen[plaats.c]; if (plaats.i < 0 || !kol[plaats.i] || !kol[plaats.i].open) return false; return !!kolomBron(S, plaats.c, plaats.i); }
    if (plaats.t === "afleg") return !!(S.afleg && S.afleg.length);
    if (plaats.t === "cel") return !!(S.cellen && S.cellen[plaats.k]);
    if (plaats.t === "res") return !!(S.reserve && top(S.reserve[plaats.c]) && (resNaarKolom(top(S.reserve[plaats.c]), S) || resNaarFund(S, top(S.reserve[plaats.c]))));
    return false;
  }

  function actie(S, plaats) {
    if (!S || S.klaar) return;
    if (plaats.t === "stock") stockActie(S);
    else if (plaats.t === "kol") { var kol = S.kolommen[plaats.c]; if (plaats.i >= 0 && kol[plaats.i] && kol[plaats.i].open === false && plaats.i === kol.length - 1) { kol[plaats.i].open = true; S.zetten++; } }
  }

  function stockActie(S) {
    if (S.stock.length) { for (var i = 0; i < S.zicht && S.stock.length; i++) { var k = S.stock.pop(); k.open = true; S.afleg.push(k); } }
    else if (S.afleg.length && S.hergebruik !== 0) { S.stock = S.afleg.reverse().map(function (x) { x.open = false; return x; }); S.afleg = []; if (S.hergebruik > 0) S.hergebruik--; }
    ontblootAlles(S); naZet(S); return true;
  }
  function magStock(S) {
    if (!S.stock && !S.afleg) return false;
    if (S.stock.length) return true; if (S.afleg.length && S.hergebruik !== 0) return true; return false;
  }

  function zetten(S) {
    var M = [], c, i, k, bron;
    for (c = 0; c < S.kolommen.length; c++) {
      var kol = S.kolommen[c];
      for (i = 0; i < kol.length; i++) {
        if (!kol[i].open) continue;
        bron = kolomBron(S, c, i);
        if (!bron) continue;
        if (bron.length === 1 && fundIndex(S, kol[i]) >= 0) M.push({ van: { t: "kol", c: c, i: i }, naar: { t: "fund" } });
        for (k = 0; k < S.kolommen.length; k++) if (k !== c && pastOpKolom(S, kol[i], k) && !(S.kolommen[k].length === 0)) M.push({ van: { t: "kol", c: c, i: i }, naar: { t: "kol", c: k } });
        for (k = 0; k < S.kolommen.length; k++) if (S.kolommen[k].length === 0 && leegOk(kol[i], S)) { M.push({ van: { t: "kol", c: c, i: i }, naar: { t: "kol", c: k } }); break; }
        if (S.cellen && bron.length === 1) for (k = 0; k < S.cellen.length; k++) if (!S.cellen[k]) { M.push({ van: { t: "kol", c: c, i: i }, naar: { t: "cel", k: k } }); break; }
      }
    }
    if (S.afleg && S.afleg.length) {
      var a = top(S.afleg);
      if (fundIndex(S, a) >= 0) M.push({ van: { t: "afleg" }, naar: { t: "fund" } });
      for (k = 0; k < S.kolommen.length; k++) if (pastOpKolom(S, a, k)) M.push({ van: { t: "afleg" }, naar: { t: "kol", c: k } });
    }
    if (S.cellen) for (k = 0; k < S.cellen.length; k++) if (S.cellen[k]) {
      if (fundIndex(S, S.cellen[k]) >= 0) M.push({ van: { t: "cel", k: k }, naar: { t: "fund" } });
      for (var k2 = 0; k2 < S.kolommen.length; k2++) if (pastOpKolom(S, S.cellen[k], k2)) M.push({ van: { t: "cel", k: k }, naar: { t: "kol", c: k2 } });
    }
    if (S.reserve) for (k = 0; k < S.reserve.length; k++) {
      var r = top(S.reserve[k]);
      if (!r) continue;
      if (resNaarFund(S, r) && fundIndex(S, r) >= 0) M.push({ van: { t: "res", c: k }, naar: { t: "fund" } });
      if (resNaarKolom(S, r)) for (var k3 = 0; k3 < S.kolommen.length; k3++) if (pastOpKolom(S, r, k3)) M.push({ van: { t: "res", c: k }, naar: { t: "kol", c: k3 } });
    }
    if (magStock(S)) M.push({ van: { t: "stock" }, naar: { t: "stock" } });
    return M;
  }

  return { nieuw: nieuw, bronbaar: bronbaar, zet: zet, actie: actie, zetten: zetten,
           klaar: klaar, tekst: tekst, zaad: zaad, bouwtOp: bouwtOp, fundIndex: fundIndex,
           kolomBron: kolomBron, magStock: magStock, stockActie: stockActie,
           leegOk: leegOk, resNaarKolom: resNaarKolom, resNaarFund: resNaarFund, top: top };
})();

  if (typeof module !== "undefined" && module.exports) module.exports = SPEL;
  if (typeof document === "undefined") return;


var vlak = document.getElementById("vlak");
var bord = div("display:flex;flex-direction:column;gap:10px;align-items:center;");
var voet = document.createElement("p"); voet.className = "klein"; voet.style.textAlign = "center";
vlak.appendChild(bord); vlak.appendChild(voet);
var S = null;
var SEL = null;
function teken() {
  bord.innerHTML = "";
  var top = div("display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap;justify-content:center;");
  var k;
  for (k = 0; k < S.fund.length; k++) {
    (function (kk) {
      var vak = div("display:flex;flex-direction:column;align-items:center;");
      var p = S.fund[kk];
      if (p && p.length) vak.appendChild(kaartEl(p[p.length - 1], function () { klik({ t: "fund", k: kk }); }, { open: true }));
      else vak.appendChild(legeEl(function () { klik({ t: "fund", k: kk }); }, "fund"));
      top.appendChild(vak);
    })(k);
  }
  if (S.stock !== undefined) {
    var st = div("display:flex;gap:4px;align-items:flex-start;");
    var sb = knop(S.stock.length ? "Stapel\n" + S.stock.length : (S.hergebruik ? "Hergebruik" : "Leeg"),
      "min-width:60px;white-space:pre;background:#4f46e5;color:#fff;");
    sb.addEventListener("click", function () { klik({ t: "stock" }); });
    st.appendChild(sb);
    if (S.afleg && S.afleg.length) {
      var zicht = S.zicht || 1;
      var begin = Math.max(0, S.afleg.length - zicht);
      for (var t = begin; t < S.afleg.length; t++) {
        (function (idx) {
          st.appendChild(kaartEl(S.afleg[idx], function () { klik({ t: "afleg" }); }, { open: true, sel: SEL && SEL.t === "afleg" }));
        })(t);
      }
    } else st.appendChild(legeEl(null, "afleg"));
    top.appendChild(st);
  }
  if (S.cellen) for (k = 0; k < S.cellen.length; k++) {
    (function (kk) {
      var c = S.cellen[kk];
      if (c) top.appendChild(kaartEl(c, function () { klik({ t: "cel", k: kk }); }, { open: true, sel: SEL && SEL.t === "cel" && SEL.k === kk }));
      else top.appendChild(legeEl(function () { klik({ t: "cel", k: kk }); }, "vrij"));
    })(k);
  }
  bord.appendChild(top);
  if (S.reserve) {
    var rr = div("display:flex;gap:8px;justify-content:center;align-items:flex-start;");
    for (k = 0; k < S.reserve.length; k++) {
      (function (kk) {
        var p = S.reserve[kk];
        var vak = div("display:flex;flex-direction:column;gap:3px;min-width:48px;min-height:62px;align-items:center;");
        if (!p.length) vak.appendChild(legeEl(function () { klik({ t: "res", c: kk, i: -1 }); }, "res"));
        else for (var i = 0; i < p.length; i++) {
          var isTop = i === p.length - 1;
          vak.appendChild(kaartEl(p[i], isTop ? function () { klik({ t: "res", c: kk, i: p.length - 1 }); } : null,
            { open: !!p[i].open, sel: SEL && SEL.t === "res" && SEL.c === kk && SEL.i === i }));
        }
        rr.appendChild(vak);
      })(k);
    }
    bord.appendChild(rr);
  }
  var rij = div("display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap;justify-content:center;");
  for (k = 0; k < S.kolommen.length; k++) {
    (function (cc) {
      var kol = div("position:relative;width:" + ((S.breedte || 46) + 2) + "px;height:" +
        (Math.max(1, S.kolommen[cc].length) * (S.overlap || 20) + (S.hoogte || 62)) + "px;");
      S.kolommen[cc].forEach(function (kaart, idx) {
        var selv = SEL && SEL.t === "kol" && SEL.c === cc && SEL.i === idx;
        var b = kaartEl(kaart, function () { klik({ t: "kol", c: cc, i: idx }); }, { open: !!kaart.open, sel: selv, b: S.breedte, h: S.hoogte });
        b.style.position = "absolute"; b.style.left = "0"; b.style.top = (idx * (S.overlap || 20)) + "px"; b.style.zIndex = idx;
        kol.appendChild(b);
      });
      if (!S.kolommen[cc].length) {
        var leeg = legeEl(function () { klik({ t: "kol", c: cc, i: -1 }); }, null, S.breedte, S.hoogte);
        leeg.style.position = "absolute"; leeg.style.left = "0"; leeg.style.top = "0";
        kol.appendChild(leeg);
      }
      rij.appendChild(kol);
    })(k);
  }
  bord.appendChild(rij);
  voet.textContent = SPEL.tekst ? SPEL.tekst(S) : "";
}
function klik(plaats) {
  if (!S || S.klaar) return;
  if (!SEL) {
    if (SPEL.bronbaar(S, plaats)) SEL = plaats;
    else SPEL.actie(S, plaats);
    teken(); return;
  }
  if (SPEL.zet(S, SEL, plaats)) { SEL = null; naZet(); return; }
  SEL = null;
  if (SPEL.bronbaar(S, plaats)) SEL = plaats;
  else SPEL.actie(S, plaats);
  teken();
}
function naZet() {
  teken();
  if (SPEL.klaar(S)) {
    S.klaar = true;
    Speelhal.klaar({ score: S.zetten, zetten: S.zetten, tijdMs: Date.now() - S.begin, gewonnen: true, detail: "volgens de regels uitgespeeld in " + S.zetten + " zetten" });
  }
}
function nieuw() {
  S = SPEL.nieuw(SPEL.zaad());
  S.begin = Date.now(); S.zetten = 0; SEL = null;
  Speelhal.bezig(0);
  teken();
}
window.spelOpnieuw = nieuw;
nieuw();

})();
