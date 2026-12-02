// Piramide -- dit spel volgt zijn eigen echte regels.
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
  function deal(dek) {
    var S = { rijen: [], voorraad: [], afleg: [], zetten: 0, klaar: false };
    for (var r = 0; r < 7; r++) { S.rijen[r] = []; for (var p = 0; p <= r; p++) { var k = dek.pop(); k.open = true; S.rijen[r].push(k); } }
    S.voorraad = dek.slice(); for (var i = 0; i < S.voorraad.length; i++) S.voorraad[i].open = false;
    return S;
  }
  function nieuw(z) { return deal(schud(maakDeck(1, 0), z)); }
  function vrij(S, r, p) { if (!S.rijen[r][p]) return false; if (r >= 6) return true; return !S.rijen[r + 1][p] && !S.rijen[r + 1][p + 1]; }
  function leeg(S) { for (var r = 0; r < 7; r++) for (var p = 0; p <= r; p++) if (S.rijen[r][p]) return false; return true; }
  function kaart(S, plaats) { if (plaats.t === 'pyr') return S.rijen[plaats.r][plaats.p]; if (plaats.t === 'afleg') return top(S.afleg); return null; }
  function speelbaar(S, plaats) { if (plaats.t === 'pyr') return vrij(S, plaats.r, plaats.p) && !!S.rijen[plaats.r][plaats.p]; return plaats.t === 'afleg' && !!top(S.afleg); }
  function weg(S, plaats) { if (plaats.t === 'pyr') S.rijen[plaats.r][plaats.p] = null; else S.afleg.pop(); }
  function bronbaar(S, plaats) { return !S.klaar && speelbaar(S, plaats); }
  function zet(S, van, naar) {
    if (S.klaar) return false;
    if (!speelbaar(S, van) || !speelbaar(S, naar)) return false;
    if (van.t === naar.t && van.r === naar.r && van.p === naar.p) return false;
    var a = kaart(S, van), b = kaart(S, naar);
    if (!a || !b) return false;
    if (a.w + b.w !== 13) return false;
    S.zetten++; weg(S, van); weg(S, naar);
    if (leeg(S)) S.klaar = true;
    return true;
  }
  function actie(S, plaats) {
    if (S.klaar) return;
    if (plaats.t === 'alarm') {
      if (speelbaar(S, plaats) && kaart(S, plaats).w === 13) { S.zetten++; weg(S, plaats); if (leeg(S)) S.klaar = true; }
    } else if (plaats.t === 'stock') {
      if (S.voorraad.length) { var k = S.voorraad.pop(); k.open = true; S.afleg.push(k); S.zetten++; }
    }
  }
  function zetten(S) {
    var M = [], plekken = [], r, p, i, j;
    for (r = 0; r < 7; r++) for (p = 0; p <= r; p++) if (vrij(S, r, p) && S.rijen[r][p]) plekken.push({ t: 'pyr', r: r, p: p });
    if (top(S.afleg)) plekken.push({ t: 'afleg' });
    for (i = 0; i < plekken.length; i++) {
      var a = kaart(S, plekken[i]);
      if (a.w === 13) M.push({ van: plekken[i], naar: null, alleen: true });
      for (j = i + 1; j < plekken.length; j++) if (kaart(S, plekken[j]).w + a.w === 13) M.push({ van: plekken[i], naar: plekken[j], alleen: false });
    }
    if (S.voorraad.length) M.push({ van: { t: 'stock' }, naar: null, alleen: true });
    return M;
  }
  function klaar(S) { return leeg(S); }
  function tekst(S) { return "Voorraad: " + S.voorraad.length + " - weggehaald: " + S.zetten; }
  return { nieuw: nieuw, bronbaar: bronbaar, zet: zet, actie: actie, zetten: zetten, klaar: klaar, tekst: tekst, kaart: kaart, speelbaar: speelbaar, zaad: function () { return null; } };
})();

  if (typeof module !== "undefined" && module.exports) module.exports = SPEL;
  if (typeof document === "undefined") return;


var vlak = document.getElementById("vlak");
var bord = div("display:flex;flex-direction:column;gap:8px;align-items:center;");
var voet = document.createElement("p"); voet.className = "klein";
vlak.appendChild(bord); vlak.appendChild(voet);
var S = null, SEL = null;
function teken() {
  bord.innerHTML = "";
  for (var r = 0; r < 7; r++) {
    var rij = div("display:flex;gap:6px;justify-content:center;");
    var leegvak = div("width:" + ((6 - r) * 48) + "px;"); rij.appendChild(leegvak);
    for (var p = 0; p <= r; p++) {
      (function (rr, pp) {
        var k = S.rijen[rr][pp];
        if (k) {
          var b = kaartEl(k, function () { klik({ t: "pyr", r: rr, p: pp }); },
            { open: true, sel: SEL && SEL.t === "pyr" && SEL.r === rr && SEL.p === pp, b: 48, h: 52 });
          if (!SPEL.speelbaar(S, { t: "pyr", r: rr, p: pp })) b.style.opacity = "0.45";
          rij.appendChild(b);
        } else rij.appendChild(div("width:48px;height:52px;"));
      })(r, p);
    }
    bord.appendChild(rij);
  }
  var fase = div("display:flex;gap:10px;align-items:center;margin-top:6px;");
  var st = knop("Stapel (" + S.voorraad.length + ")", "min-width:80px;");
  st.addEventListener("click", function () { SPEL.actie(S, { t: "stock" }); SEL = null; teken(); });
  fase.appendChild(st);
  if (S.afleg.length) fase.appendChild(kaartEl(S.afleg[S.afleg.length - 1], function () { klik({ t: "afleg" }); }, { open: true, sel: SEL && SEL.t === "afleg", b: 48, h: 52 }));
  else fase.appendChild(legeEl(null, "afleg", 48, 52));
  bord.appendChild(fase);
  voet.textContent = SPEL.tekst(S);
  if (SPEL.klaar(S) && !S.klaar) { S.klaar = true; Speelhal.klaar({ score: S.zetten, zetten: S.zetten, tijdMs: Date.now() - S.begin, gewonnen: true, detail: "piramide leeg" }); }
}
function klik(plaats) {
  if (!S || S.klaar) return;
  if (SPEL.kaart(S, plaats) && SPEL.speelbaar(S, plaats) && SPEL.kaart(S, plaats).w === 13) { SPEL.actie(S, { t: "alarm", r: plaats.r, p: plaats.p }); SEL = null; teken(); return; }
  if (!SEL) { if (SPEL.speelbaar(S, plaats)) SEL = plaats; teken(); return; }
  if (SPEL.zet(S, SEL, plaats)) { SEL = null; teken(); return; }
  SEL = SPEL.speelbaar(S, plaats) ? plaats : null; teken();
}
function nieuw() { S = SPEL.nieuw(null); S.begin = Date.now(); SEL = null; Speelhal.bezig(0); teken(); }
window.spelOpnieuw = nieuw; nieuw();

})();
