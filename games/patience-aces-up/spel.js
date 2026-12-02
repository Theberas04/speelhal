// Aces Up -- dit spel volgt zijn eigen echte regels.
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
  function top(a) { return a && a.length ? a[a.length - 1] : null; }
  function hoog(w) { return w === 1 ? 14 : w; }   // de aas is hoog in Aces Up
  function nieuw(z) {
    var dek = schud(maakDeck(1, 0), z), c;
    for (c = 0; c < dek.length; c++) dek[c].open = true;
    var S = { kolommen: [[], [], [], []], stock: dek, weg: 0, zetten: 0, klaar: false };
    for (c = 0; c < 4 && S.stock.length; c++) S.kolommen[c].push(S.stock.pop());
    return S;
  }
  function rest(S) { return S.kolommen[0].length + S.kolommen[1].length + S.kolommen[2].length + S.kolommen[3].length; }
  function magWeg(S, c) {
    var t = top(S.kolommen[c]); if (!t) return false;
    for (var j = 0; j < 4; j++) { if (j === c) continue; var u = top(S.kolommen[j]); if (u && u.s === t.s && hoog(u.w) > hoog(t.w)) return true; }
    return false;
  }
  function legeKolom(S) { for (var j = 0; j < 4; j++) if (!S.kolommen[j].length) return j; return -1; }
  function magNaarLeeg(S, c) { return !!top(S.kolommen[c]) && S.kolommen[c].length > 0 && legeKolom(S) >= 0 && legeKolom(S) !== c; }
  function weg(S, c) { if (!magWeg(S, c)) return false; S.kolommen[c].pop(); S.weg++; S.zetten++; if (klaar(S)) S.klaar = true; return true; }
  function verplaats(S, c) { var leeg = legeKolom(S); if (leeg < 0 || leeg === c || !top(S.kolommen[c])) return false; S.kolommen[leeg].push(S.kolommen[c].pop()); S.zetten++; return true; }
  function deel(S) { if (!S.stock.length) return false; for (var c = 0; c < 4 && S.stock.length; c++) S.kolommen[c].push(S.stock.pop()); S.zetten++; return true; }
  function klaar(S) { if (S.stock.length) return false; for (var c = 0; c < 4; c++) { if (S.kolommen[c].length !== 1 || S.kolommen[c][0].w !== 1) return false; } return true; }
  function bronbaar(S, plaats) { return !S.klaar && plaats.t === "kol" && !!top(S.kolommen[plaats.c]); }
  function zet(S, van, naar) {
    if (S.klaar || van.t !== "kol") return false;
    if (naar.t === "weg") return weg(S, van.c);
    if (naar.t === "kol") { var leeg = legeKolom(S); if (leeg !== naar.c) return false; return verplaats(S, van.c); }
    if (naar.t === "leeg") return verplaats(S, van.c);
    return false;
  }
  function actie(S, plaats) {
    if (S.klaar) return;
    if (plaats.t === "stock") { deel(S); return; }
    if (plaats.t === "kol") { if (!weg(S, plaats.c)) verplaats(S, plaats.c); return; }
  }
  function zetten(S) {
    var M = [], c, leeg = legeKolom(S);
    for (c = 0; c < 4; c++) {
      if (magWeg(S, c)) M.push({ van: { t: "kol", c: c }, naar: { t: "weg" } });
      if (leeg >= 0 && leeg !== c && S.kolommen[c].length) M.push({ van: { t: "kol", c: c }, naar: { t: "kol", c: leeg } });
    }
    if (S.stock.length) M.push({ van: { t: "stock" }, naar: null });
    return M;
  }
  function tekst(S) { return "Weggegooid: " + S.weg + " - nog te delen: " + S.stock.length + " - over: " + rest(S); }
  return { nieuw: nieuw, bronbaar: bronbaar, zet: zet, actie: actie, zetten: zetten, klaar: klaar, tekst: tekst, magWeg: magWeg, zaad: function () { return null; } };
})();

  if (typeof module !== "undefined" && module.exports) module.exports = SPEL;
  if (typeof document === "undefined") return;


var vlak = document.getElementById("vlak");
var bord = div("display:flex;flex-direction:column;gap:10px;align-items:center;");
var voet = document.createElement("p"); voet.className = "klein";
vlak.appendChild(bord); vlak.appendChild(voet);
var S = null;
function teken() {
  bord.innerHTML = "";
  var rij = div("display:flex;gap:10px;justify-content:center;align-items:flex-start;");
  for (var c = 0; c < 4; c++) {
    (function (cc) {
      var kol = div("display:flex;flex-direction:column;align-items:center;gap:4px;min-width:64px;");
      var t = S.kolommen[cc][S.kolommen[cc].length - 1];
      if (t) {
        var b = kaartEl(t, function () { SPEL.actie(S, { t: "kol", c: cc }); teken(); }, { open: true, b: 60, h: 78 });
        if (!SPEL.magWeg(S, cc)) b.style.opacity = "0.5";
        kol.appendChild(b);
      } else kol.appendChild(legeEl(null, "leeg", 60, 78));
      var lbl = div("font-size:.7rem;color:#64748b;");
      lbl.textContent = "stapel " + (cc + 1) + ": " + S.kolommen[cc].length;
      kol.appendChild(lbl);
      rij.appendChild(kol);
    })(c);
  }
  bord.appendChild(rij);
  var st = knop("Delen (" + S.stock.length + ")", "min-width:110px;background:#4f46e5;color:#fff;");
  st.addEventListener("click", function () { SPEL.actie(S, { t: "stock" }); teken(); });
  bord.appendChild(st);
  voet.textContent = SPEL.tekst(S);
  if (SPEL.klaar(S) && !S.klaar) { S.klaar = true; Speelhal.klaar({ score: S.weg, zetten: S.weg, tijdMs: Date.now() - S.begin, gewonnen: true, detail: "alleen de vier azen over" }); }
}
function nieuw() { S = SPEL.nieuw(null); S.begin = Date.now(); Speelhal.bezig(0); teken(); }
window.spelOpnieuw = nieuw; nieuw();

})();
