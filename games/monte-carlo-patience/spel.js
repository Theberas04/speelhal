// Monte Carlo -- dit spel volgt zijn eigen echte regels.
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
  var N = 5, TOT = 25;
  function buur(a, b) { var ax = a % N, ay = Math.floor(a / N), bx = b % N, by = Math.floor(b / N); return Math.max(Math.abs(ax - bx), Math.abs(ay - by)) === 1; }
  function nieuw(z) {
    var dek = schud(maakDeck(1, 0), z), i;
    for (i = 0; i < dek.length; i++) dek[i].open = true;
    var S = { bord: new Array(TOT).fill(null), hand: dek, weg: 0, zetten: 0, klaar: false };
    for (i = 0; i < TOT; i++) S.bord[i] = S.hand.pop();
    return S;
  }
  function compact(S) {
    for (var y = 0; y < N; y++) { var rij = []; for (var x = 0; x < N; x++) if (S.bord[y * N + x]) rij.push(S.bord[y * N + x]); for (var x2 = 0; x2 < N; x2++) S.bord[y * N + x2] = x2 < rij.length ? rij[x2] : null; }
    for (var x3 = 0; x3 < N; x3++) { var kol = []; for (var y2 = 0; y2 < N; y2++) if (S.bord[y2 * N + x3]) kol.push(S.bord[y2 * N + x3]); for (var y3 = 0; y3 < N; y3++) S.bord[y3 * N + x3] = y3 < kol.length ? kol[y3] : null; }
  }
  function opBord(S) { var r = 0; for (var i = 0; i < TOT; i++) if (S.bord[i]) r++; return r; }
  function rest(S) { return opBord(S) + S.hand.length; }
  function heeftZet(S) { for (var a = 0; a < TOT; a++) if (S.bord[a]) for (var b = a + 1; b < TOT; b++) if (S.bord[b] && S.bord[a].w === S.bord[b].w && buur(a, b)) return true; return false; }
  function schudOpnieuw(S) {
    var over = S.hand.slice();
    for (var i = 0; i < TOT; i++) if (S.bord[i]) over.push(S.bord[i]);
    schud(over, null);
    S.bord = new Array(TOT).fill(null); S.hand = over;
    for (var j = 0; j < TOT && S.hand.length; j++) S.bord[j] = S.hand.pop();
    S.zetten++;
  }
  function bronbaar(S, plaats) { return !S.klaar && plaats.t === "vak" && !!S.bord[plaats.i]; }
  function zet(S, van, naar) {
    if (S.klaar || van.t !== "vak" || naar.t !== "vak" || van.i === naar.i) return false;
    if (!S.bord[van.i] || !S.bord[naar.i]) return false;
    if (S.bord[van.i].w !== S.bord[naar.i].w || !buur(van.i, naar.i)) return false;
    S.bord[van.i] = null; S.bord[naar.i] = null; S.weg++; S.zetten++; compact(S);
    if (rest(S) === 0) S.klaar = true;
    return true;
  }
  function actie(S, plaats) {
    if (plaats.t === "schud" && rest(S) > 0 && !heeftZet(S)) schudOpnieuw(S);
  }
  function zetten(S) {
    var M = [];
    for (var a = 0; a < TOT; a++) if (S.bord[a]) for (var b = a + 1; b < TOT; b++) if (S.bord[b] && S.bord[a].w === S.bord[b].w && buur(a, b)) M.push({ van: { t: "vak", i: a }, naar: { t: "vak", i: b } });
    if (rest(S) > 0 && !heeftZet(S)) M.push({ van: { t: "schud" }, naar: null });
    return M;
  }
  function klaar(S) { return rest(S) === 0; }
  function tekst(S) { return "Paren: " + S.weg + " - op bord: " + opBord(S) + " - in de hand: " + S.hand.length + (heeftZet(S) ? "" : (rest(S) ? " - schud opnieuw!" : "")); }
  return { nieuw: nieuw, bronbaar: bronbaar, zet: zet, actie: actie, zetten: zetten, klaar: klaar, tekst: tekst, heeftZet: heeftZet, zaad: function () { return null; } };
})();

  if (typeof module !== "undefined" && module.exports) module.exports = SPEL;
  if (typeof document === "undefined") return;


var vlak = document.getElementById("vlak");
var bord = div("display:flex;flex-direction:column;gap:8px;align-items:center;");
var voet = document.createElement("p"); voet.className = "klein";
vlak.appendChild(bord); vlak.appendChild(voet);
var S = null, SEL = -1;
function teken() {
  bord.innerHTML = "";
  var veld = div("display:grid;gap:6px;grid-template-columns:repeat(5,62px);");
  for (var i = 0; i < 25; i++) {
    (function (ii) {
      var k = S.bord[ii];
      var b = k ? kaartEl(k, function () { klik(ii); }, { open: true, sel: SEL === ii, b: 62, h: 56 }) : knop("", "width:62px;height:56px;visibility:hidden;");
      veld.appendChild(b);
    })(i);
  }
  bord.appendChild(veld);
  var schudKnop = knop("Opnieuw schudden", "min-width:150px;");
  schudKnop.addEventListener("click", function () { SPEL.actie(S, { t: "schud" }); SEL = -1; teken(); });
  bord.appendChild(schudKnop);
  voet.textContent = SPEL.tekst(S);
  if (SPEL.klaar(S) && !S.klaar) { S.klaar = true; Speelhal.klaar({ score: S.weg, zetten: S.weg, tijdMs: Date.now() - S.begin, gewonnen: true, detail: "bord leeg" }); }
}
function klik(i) {
  if (!S || S.klaar || !S.bord[i]) return;
  if (SEL < 0) { SEL = i; teken(); return; }
  if (SEL === i) { SEL = -1; teken(); return; }
  if (SPEL.zet(S, { t: "vak", i: SEL }, { t: "vak", i: i })) { SEL = -1; teken(); return; }
  SEL = i; teken();
}
function nieuw() { S = SPEL.nieuw(null); S.begin = Date.now(); SEL = -1; Speelhal.bezig(0); teken(); }
window.spelOpnieuw = nieuw; nieuw();

})();
