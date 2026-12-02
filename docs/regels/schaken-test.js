#!/usr/bin/env node
// Verificatie van de schaakspellen: haalt de ECHTE motor uit een spelbestand en
// bewijst (a) de regels via perft en (b) dat elke puzzelstelling de beloofde
// gedwongen oplossing heeft.
// Gebruik:  node docs/regels/schaken-test.js
"use strict";
var fs = require("fs"), path = require("path"), vm = require("vm");

function laadMotor() {
  var bestand = path.join(__dirname, "..", "..", "games", "schaakmat-in-een", "spel.js");
  var tekst = fs.readFileSync(bestand, "utf8");
  var start = tekst.indexOf("var Schaak = (function");
  var eind = tekst.indexOf("\n})();", start);
  if (start < 0 || eind < 0) throw new Error("geen motor gevonden");
  var code = tekst.slice(start, eind + 5);
  var zandbak = {};
  vm.runInNewContext(code + "\n; this.Schaak = Schaak;", zandbak);
  return zandbak.Schaak;
}
var Schaak = laadMotor();
var vak = function (i) { return String.fromCharCode(97 + i % 8) + (8 - ((i / 8) | 0)); };
var maak = function (of, b) { var s = Schaak.stellingVan(of.slice(), b || "w"); s.rechten = 0; return s; };
var sc = function (st, m, d) { var k = Schaak.kopie(st); Schaak.doe(k, m); return -Schaak.zoek(k, d - 1, 1); };
var beste = function (st, d) { var z = Schaak.legaleZetten(st), s = z.map(function (m) { return { m: m, s: sc(st, m, d) }; }); s.sort(function (a, b) { return b.s - a.s; }); return s; };
var vang = function (st, m) { var p = st.b[m.van], q = st.b[m.naar]; return q && Schaak.WAARDE[q.s] > Schaak.WAARDE[p.s]; };
var fout = 0, ok = function (voorw, tekst) { if (!voorw) { fout++; console.log("  FOUT " + tekst); } else console.log("  ok   " + tekst); };

console.log("Regels (perft):");
var start = Schaak.startStelling();
ok(Schaak.perft(start, 1) === 20, "beginstand perft(1)=20");
ok(Schaak.perft(start, 2) === 400, "beginstand perft(2)=400");
ok(Schaak.perft(start, 3) === 8902, "beginstand perft(3)=8902");
ok(Schaak.perft(start, 4) === 197281, "beginstand perft(4)=197281");
var p3 = maak(["wK:a5", "wP:b5", "wR:b4", "wP:e2", "wP:g2", "bP:c7", "bP:d6", "bR:h5", "bP:f4", "bK:h4"]);
ok(Schaak.perft(p3, 4) === 43238, "stelling 3 (promotie/en passant) perft(4)=43238");
var kw = maak(["wR:a1", "wN:c3", "wB:d2", "wB:e2", "wQ:f3", "wK:e1", "wR:h1", "wP:a2", "wP:b2", "wP:c2", "wP:f2", "wP:g2", "wP:h2", "wP:d5", "wP:e4", "wN:e5", "bR:a8", "bB:a6", "bN:b6", "bQ:e7", "bK:e8", "bR:h8", "bP:a7", "bP:c7", "bP:d7", "bP:f7", "bB:g7", "bP:h3", "bP:b4", "bP:e6", "bP:g6", "bN:f6"]);
kw.rechten = 15;
ok(Schaak.perft(kw, 3) === 97862, "Kiwipete (rokade/schaak) perft(3)=97862");
// en passant, rokade, promotie
var ep = maak(["wK:e1", "wP:e5", "wR:h1", "bK:e8", "bP:d7"], "b");
var d5 = Schaak.legaleZetten(ep).filter(function (m) { return m.dubbel; })[0];
Schaak.doe(ep, d5);
ok(Schaak.legaleZetten(ep).some(function (m) { return m.ep; }), "en passant na dubbele stap");
var cas = maak(["wK:e1", "wR:h1", "wR:a1", "bK:e8"]); cas.rechten = 15;
ok(Schaak.rokadeZetten(cas, "w").length === 2, "korte en lange rokade mogelijk");
var prom = maak(["wK:e1", "wP:a7", "bK:h8"]);
ok(Schaak.legaleZetten(prom).filter(function (m) { return m.prom; }).length === 4, "vier promotiestukken");

console.log("Matpuzzels (gedwongen mat):");
[["mat1a", ["wK:e6", "wR:a1", "bK:h8", "bP:g7", "bP:h7"], 1], ["mat1b", ["wK:f6", "wQ:g6", "bK:h8"], 1],
 ["mat2a", ["wK:e1", "wR:a1", "wR:b1", "bK:h8"], 2], ["mat2b", ["wK:d4", "wQ:d2", "bK:b1"], 2],
 ["mat3a", ["wK:f5", "wR:d1", "wR:g1", "bK:a5"], 3], ["toren", ["wR:g7", "wK:g6", "bK:h8"], 2],
 ["dame", ["wK:g6", "wQ:a6", "bK:f8"], 2], ["lopers", ["wB:f5", "wB:e3", "wK:f2", "bK:h1"], 3]].forEach(function (p) {
  var st = maak(p[1]), n = p[2];
  ok(Schaak.matInZetten(st, n) === n && Schaak.matInZetten(st, n - 1) === 0, p[0] + " = mat in precies " + n);
});
var promo = maak(["wK:f6", "wR:g1", "wP:g7", "bK:h8"]);
ok(Schaak.legaleZetten(promo).some(function (m) { return m.prom === "Q" && Schaak.uitkomst(maakK(promo, m)) === "mat"; }), "pionpromotie geeft mat");
function maakK(st, m) { var k = Schaak.kopie(st); Schaak.doe(k, m); return k; }
var off = maak(["wK:a1", "wQ:d5", "wN:h6", "bK:h8", "bR:f8", "bP:g7", "bP:h7"]);
ok(Schaak.matInZetten(off, 2) === 2 && Schaak.matInZetten(off, 1) === 0 &&
  Schaak.legaleZetten(off).some(function (m) { return sc(off, m, 3) > 49990 && Schaak.aangevallen(off.b, m.naar, "b"); }), "offer: gedwongen mat in 2 met opgeofferde dame");

console.log("Tactiekpuzzels (winstmateriaal):");
[["vork", ["wK:e1", "wN:d5", "bK:e8", "bR:a8", "bP:h7"]], ["penning", ["wK:g1", "wB:b5", "bK:e8", "bQ:d7"]],
 ["ontdekking", ["wK:c1", "wR:e3", "wB:e4", "bK:f1", "bQ:e8", "bN:c4"]]].forEach(function (p) {
  var st = maak(p[1]), b = beste(st, 4);
  ok(b[0].s - b[1].s >= 150 && (vang(st, b[0].m) || b[0].s >= 200), p[0] + ": " + vak(b[0].m.van) + vak(b[0].m.naar) + " wint (" + b[0].s + " tegen " + b[1].s + ")");
});

console.log("Verdedigingspuzzels (enige redding):");
[["verdedigA", ["wR:f5", "bB:h4", "bQ:g3", "wK:f1", "bK:h1"]], ["verdedigB", ["wR:b8", "wK:g8", "bQ:d7", "bK:h6", "bB:b4"]]].forEach(function (p) {
  var st = maak(p[1]), dreig = Schaak.kopie(st); dreig.beurt = "b";
  var veilig = Schaak.legaleZetten(st).filter(function (m) {
    var k = Schaak.kopie(st); Schaak.doe(k, m); if (Schaak.inSchaak(k.b, "w")) return false;
    var b2 = Schaak.kopie(k); b2.beurt = "b"; return !Schaak.matInZetten(b2, 1);
  });
  ok(Schaak.matInZetten(dreig, 1) > 0 && veilig.length === 1, p[0] + ": dreiging mat-in-1 en precies \u00e9\u00e9n redding (" + (veilig[0] ? vak(veilig[0].van) + vak(veilig[0].naar) : "-") + ")");
});

console.log(fout ? "\n" + fout + " FOUTEN" : "\nAlles klopt.");
process.exit(fout ? 1 : 0);
