// Accordion -- dit spel volgt zijn eigen echte regels.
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
  function top(a) { return a[a.length - 1]; }
  function nieuw(z) {
    var dek = schud(maakDeck(1, 0), z);
    var S = { stapels: dek.map(function (k) { return [k]; }), zetten: 0, klaar: false };
    return S;
  }
  function past(a, b) { return a.s === b.s || a.w === b.w; }
  function mag(S, i, j) {
    if (j < 0 || j >= i) return false;
    if (i - j !== 1 && i - j !== 3) return false;
    return past(top(S.stapels[i]), top(S.stapels[j]));
  }
  function doe(S, i, j) {
    if (!mag(S, i, j)) return false;
    var k = S.stapels[i].pop();
    S.stapels[j].push(k);
    if (!S.stapels[i].length) S.stapels.splice(i, 1);
    S.zetten++;
    if (S.stapels.length === 1) S.klaar = true;
    return true;
  }
  function bronbaar(S, plaats) { if (S.klaar || plaats.t !== "kol") return false; var i = plaats.c; return i > 0 && (mag(S, i, i - 1) || mag(S, i, i - 3)); }
  function zet(S, van, naar) { if (S.klaar || van.t !== "kol" || naar.t !== "kol") return false; return doe(S, van.c, naar.c); }
  function actie(S, plaats) {
    if (plaats.t !== "kol") return;
    var i = plaats.c;
    if (mag(S, i, i - 1)) doe(S, i, i - 1);
    else if (mag(S, i, i - 3)) doe(S, i, i - 3);
  }
  function zetten(S) {
    var M = [];
    for (var i = 1; i < S.stapels.length; i++) {
      if (mag(S, i, i - 1)) M.push({ van: { t: "kol", c: i }, naar: { t: "kol", c: i - 1 } });
      if (mag(S, i, i - 3)) M.push({ van: { t: "kol", c: i }, naar: { t: "kol", c: i - 3 } });
    }
    return M;
  }
  function klaar(S) { return S.stapels.length === 1; }
  function tekst(S) { return S.stapels.length + " stapels - zetten: " + S.zetten; }
  return { nieuw: nieuw, bronbaar: bronbaar, zet: zet, actie: actie, zetten: zetten, klaar: klaar, tekst: tekst, zaad: function () { return null; } };
})();

  if (typeof module !== "undefined" && module.exports) module.exports = SPEL;
  if (typeof document === "undefined") return;


var vlak = document.getElementById("vlak");
var bord = div("display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:900px;");
var voet = document.createElement("p"); voet.className = "klein";
vlak.appendChild(bord); vlak.appendChild(voet);
var S = null;
function teken() {
  bord.innerHTML = "";
  for (var i = 0; i < S.stapels.length; i++) {
    (function (ii) {
      var p = S.stapels[ii], k = p[p.length - 1];
      var b = kaartEl(k, function () { SPEL.actie(S, { t: "kol", c: ii }); teken(); }, { open: true, sel: false, b: 44, h: 58 });
      b.textContent = kaartNaam(k) + (p.length > 1 ? " (" + p.length + ")" : "");
      bord.appendChild(b);
    })(i);
  }
  voet.textContent = SPEL.tekst(S);
  if (SPEL.klaar(S) && !S.klaar) { S.klaar = true; Speelhal.klaar({ score: S.zetten, zetten: S.zetten, tijdMs: Date.now() - S.begin, gewonnen: true, detail: "één stapel in " + S.zetten + " zetten" }); }
}
function nieuw() { S = SPEL.nieuw(null); S.begin = Date.now(); Speelhal.bezig(0); teken(); }
window.spelOpnieuw = nieuw; nieuw();

})();
