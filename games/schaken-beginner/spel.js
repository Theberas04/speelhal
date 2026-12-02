// Schaakspel volgens de echte regels (eigen motor, geen imports).
(function () {
  "use strict";
// Echte schaakmotor (JS, geen afhankelijkheden). Werkt in browser en Node.
// bord-index: i = y*8 + x ; x = bestand a..h (0..7), y = 0 is de 8e rij (zwart thuis).
// elk vak: null of {k:'w'|'b', s:'K'|'Q'|'R'|'B'|'N'|'P'}
var Schaak = (function () {
  "use strict";
  var WAARDE = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };
  var PAARD = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];

  function idx(x, y) { return y * 8 + x; }
  function binnen(x, y) { return x >= 0 && x < 8 && y >= 0 && y < 8; }
  function tegen(k) { return k === "w" ? "b" : "w"; }
  function kleurVan(p) { return p ? p.k : null; }

  function startStelling() {
    return stellingVanRij(["R", "N", "B", "Q", "K", "B", "N", "R"], ["R", "N", "B", "Q", "K", "B", "N", "R"]);
  }

  // Bouw een stelling uit achterste rijen (voor gewoon schaak en Schaken-960).
  function stellingVanRij(witRij, zwartRij) {
    var b = new Array(64).fill(null);
    for (var x = 0; x < 8; x++) {
      b[idx(x, 0)] = { k: "b", s: zwartRij[x] };
      b[idx(x, 1)] = { k: "b", s: "P" };
      b[idx(x, 6)] = { k: "w", s: "P" };
      b[idx(x, 7)] = { k: "w", s: witRij[x] };
    }
    var kf = { w: witRij.indexOf("K"), b: zwartRij.indexOf("K") };
    var tf = {
      w: [witRij.indexOf("R"), witRij.lastIndexOf("R")],
      b: [zwartRij.indexOf("R"), zwartRij.lastIndexOf("R")]
    };
    return { b: b, beurt: "w", rechten: 15, ep: -1, half: 0, vol: 1, kfile: kf, tfile: tf };
  }

  function stellingVan(stukken, beurt) {
    var b = new Array(64).fill(null);
    stukken.forEach(function (s) {
      var v = s.split(":");
      var code = v[0], vak = v[1];
      var k = code.charAt(0) === "w" ? "w" : "b", t = code.charAt(1);
      var x = vak.charCodeAt(0) - 97, y = 8 - parseInt(vak.charAt(1), 10);
      b[idx(x, y)] = { k: k, s: t };
    });
    var kf = { w: 4, b: 4 }, tf = { w: [0, 7], b: [0, 7] };
    for (var i = 0; i < 64; i++) {
      var p = b[i]; if (!p || p.s !== "K") continue;
      kf[p.k] = i % 8;
    }
    for (var i2 = 0; i2 < 64; i2++) {
      var q = b[i2]; if (!q || q.s !== "R") continue;
      if (q.k === "w") tf.w[i2 % 8 === 0 ? 0 : 1] = i2 % 8;
      else tf.b[i2 % 8 === 0 ? 0 : 1] = i2 % 8;
    }
    return { b: b, beurt: beurt || "w", rechten: 15, ep: -1, half: 0, vol: 1, kfile: kf, tfile: tf };
  }

  function kopie(st) {
    return {
      b: st.b.slice(), beurt: st.beurt, rechten: st.rechten, ep: st.ep, half: st.half, vol: st.vol,
      kfile: { w: st.kfile.w, b: st.kfile.b },
      tfile: { w: [st.tfile.w[0], st.tfile.w[1]], b: [st.tfile.b[0], st.tfile.b[1]] }
    };
  }

  function aangevallen(b, i, door) {
    var x = i % 8, y = (i / 8) | 0, q;
    var py = door === "w" ? y + 1 : y - 1;
    if (binnen(x - 1, py)) { q = b[idx(x - 1, py)]; if (q && q.k === door && q.s === "P") return true; }
    if (binnen(x + 1, py)) { q = b[idx(x + 1, py)]; if (q && q.k === door && q.s === "P") return true; }
    for (var n = 0; n < 8; n++) {
      var nx = x + PAARD[n][0], ny = y + PAARD[n][1];
      if (binnen(nx, ny)) { q = b[idx(nx, ny)]; if (q && q.k === door && q.s === "N") return true; }
    }
    for (var a = -1; a <= 1; a++) for (var c = -1; c <= 1; c++) {
      if (!a && !c) continue;
      var kx = x + a, ky = y + c;
      if (binnen(kx, ky)) { q = b[idx(kx, ky)]; if (q && q.k === door && q.s === "K") return true; }
    }
    var R = [[1, 0], [-1, 0], [0, 1], [0, -1]], B = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (var d = 0; d < 4; d++) {
      var dx = R[d][0], dy = R[d][1], rx = x + dx, ry = y + dy;
      while (binnen(rx, ry)) { q = b[idx(rx, ry)]; if (q) { if (q.k === door && (q.s === "R" || q.s === "Q")) return true; break; } rx += dx; ry += dy; }
    }
    for (var d2 = 0; d2 < 4; d2++) {
      var bx = B[d2][0], by = B[d2][1], xx = x + bx, yy = y + by;
      while (binnen(xx, yy)) { q = b[idx(xx, yy)]; if (q) { if (q.k === door && (q.s === "B" || q.s === "Q")) return true; break; } xx += bx; yy += by; }
    }
    return false;
  }

  function koningVak(b, k) {
    for (var i = 0; i < 64; i++) { var p = b[i]; if (p && p.k === k && p.s === "K") return i; }
    return -1;
  }
  function inSchaak(b, k) {
    var ki = koningVak(b, k);
    return ki >= 0 && aangevallen(b, ki, tegen(k));
  }

  function voegPion(uit, van, naar, prom) {
    if (prom) { var s = ["Q", "R", "B", "N"]; for (var i = 0; i < 4; i++) uit.push({ van: van, naar: naar, prom: s[i] }); }
    else uit.push({ van: van, naar: naar });
  }

  function pseudo(st, kleur) {
    var uit = [], b = st.b;
    for (var i = 0; i < 64; i++) {
      var p = b[i]; if (!p || p.k !== kleur) continue;
      var x = i % 8, y = (i / 8) | 0, t;
      if (p.s === "P") {
        var dir = kleur === "w" ? -1 : 1, startY = kleur === "w" ? 6 : 1, lastY = kleur === "w" ? 0 : 7;
        var y1 = y + dir;
        if (binnen(x, y1) && !b[idx(x, y1)]) {
          voegPion(uit, i, idx(x, y1), y1 === lastY);
          if (y === startY && !b[idx(x, y + 2 * dir)]) uit.push({ van: i, naar: idx(x, y + 2 * dir), dubbel: true });
        }
        for (var s = -1; s <= 1; s += 2) {
          var nx = x + s, ny = y + dir;
          if (!binnen(nx, ny)) continue;
          t = idx(nx, ny);
          if (b[t] && b[t].k !== kleur) voegPion(uit, i, t, ny === lastY);
          else if (t === st.ep && !b[t]) uit.push({ van: i, naar: t, ep: true });
        }
        continue;
      }
      if (p.s === "N") {
        for (var n = 0; n < 8; n++) {
          var nx2 = x + PAARD[n][0], ny2 = y + PAARD[n][1];
          if (binnen(nx2, ny2)) { t = idx(nx2, ny2); if (!b[t] || b[t].k !== kleur) uit.push({ van: i, naar: t }); }
        }
        continue;
      }
      if (p.s === "K") {
        for (var a = -1; a <= 1; a++) for (var c = -1; c <= 1; c++) {
          if (!a && !c) continue;
          var kx = x + a, ky = y + c;
          if (binnen(kx, ky)) { t = idx(kx, ky); if (!b[t] || b[t].k !== kleur) uit.push({ van: i, naar: t }); }
        }
        continue;
      }
      var dirs;
      if (p.s === "R") dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      else if (p.s === "B") dirs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
      else dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
      for (var d = 0; d < dirs.length; d++) {
        var dx = dirs[d][0], dy = dirs[d][1], rx = x + dx, ry = y + dy;
        while (binnen(rx, ry)) {
          t = idx(rx, ry);
          if (!b[t]) uit.push({ van: i, naar: t });
          else { if (b[t].k !== kleur) uit.push({ van: i, naar: t }); break; }
          rx += dx; ry += dy;
        }
      }
    }
    return uit;
  }

  // Rokade (kort en lang, ook volgens de Fischer-regels bij Schaken-960).
  function rokadeZetten(st, kleur) {
    var uit = [], b = st.b, y = kleur === "w" ? 7 : 0;
    var kf = st.kfile[kleur], ki = idx(kf, y);
    if (!b[ki] || b[ki].s !== "K" || b[ki].k !== kleur) return uit;
    if (inSchaak(b, kleur)) return uit;
    var rf = st.tfile[kleur];
    var casus = [
      { recht: kleur === "w" ? 1 : 4, rookFile: rf[1], kTo: 6, rTo: 5, vlag: "K" },
      { recht: kleur === "w" ? 2 : 8, rookFile: rf[0], kTo: 2, rTo: 3, vlag: "Q" }
    ];
    for (var c = 0; c < 2; c++) {
      var cas = casus[c];
      if (!(st.rechten & cas.recht)) continue;
      var ri = idx(cas.rookFile, y);
      if (!b[ri] || b[ri].s !== "R" || b[ri].k !== kleur) continue;
      var lo = Math.min(kf, cas.kTo, cas.rookFile, cas.rTo), hi = Math.max(kf, cas.kTo, cas.rookFile, cas.rTo), leeg = true;
      for (var f = lo; f <= hi; f++) {
        var sq = idx(f, y);
        if (sq === ki || sq === ri) continue;
        if (b[sq]) { leeg = false; break; }
      }
      if (!leeg) continue;
      var stap = cas.kTo > kf ? 1 : (cas.kTo < kf ? -1 : 0), vrij = true;
      if (stap !== 0) {
        for (var f2 = kf; ; f2 += stap) {
          if (aangevallen(b, idx(f2, y), tegen(kleur))) { vrij = false; break; }
          if (f2 === cas.kTo) break;
        }
      } else if (aangevallen(b, idx(kf, y), tegen(kleur))) vrij = false;
      if (vrij) uit.push({ van: ki, naar: idx(cas.kTo, y), vlag: cas.vlag });
    }
    return uit;
  }

  function legaleZetten(st) {
    var kleur = st.beurt;
    var ps = pseudo(st, kleur).concat(rokadeZetten(st, kleur));
    var uit = [];
    for (var i = 0; i < ps.length; i++) {
      var m = ps[i];
      doe(st, m);
      if (!inSchaak(st.b, kleur)) uit.push(m);
      ondoe(st, m);
    }
    return uit;
  }

  function doe(st, m) {
    var b = st.b, p = b[m.van];
    m._stuk = p;
    m._vangs = (m.van === m.naar) ? null : b[m.naar];
    m._ep = st.ep; m._rechten = st.rechten; m._half = st.half;
    m._epSlag = null;
    if (m.vlag) {
      var y = p.k === "w" ? 7 : 0, rf = st.tfile[p.k];
      if (m.vlag === "K") { b[idx(5, y)] = b[idx(rf[1], y)]; b[idx(rf[1], y)] = null; }
      else { b[idx(3, y)] = b[idx(rf[0], y)]; b[idx(rf[0], y)] = null; }
    }
    b[m.naar] = m.prom ? { k: p.k, s: m.prom } : p;
    if (m.van !== m.naar) b[m.van] = null;
    if (m.ep) {
      var vy = (m.naar / 8) | 0, vx = m.naar % 8, capY = p.k === "w" ? vy + 1 : vy - 1, ci = idx(vx, capY);
      m._epSlag = b[ci]; b[ci] = null;
    }
    var r = st.rechten;
    if (p.s === "K") r &= p.k === "w" ? ~3 : ~12;
    if (p.s === "R") {
      var yy = p.k === "w" ? 7 : 0;
      if (m.van === idx(st.tfile[p.k][0], yy)) r &= p.k === "w" ? ~2 : ~8;
      if (m.van === idx(st.tfile[p.k][1], yy)) r &= p.k === "w" ? ~1 : ~4;
    }
    if (m._vangs && m._vangs.s === "R") {
      var oy = m._vangs.k === "w" ? 7 : 0;
      if (m.naar === idx(st.tfile[m._vangs.k][0], oy)) r &= m._vangs.k === "w" ? ~2 : ~8;
      if (m.naar === idx(st.tfile[m._vangs.k][1], oy)) r &= m._vangs.k === "w" ? ~1 : ~4;
    }
    st.rechten = r;
    st.ep = (p.s === "P" && m.dubbel) ? (m.van + m.naar) / 2 : -1;
    st.half = (p.s === "P" || m._vangs) ? 0 : st.half + 1;
    st.vol++;
    st.beurt = tegen(st.beurt);
  }

  function ondoe(st, m) {
    var b = st.b;
    st.beurt = tegen(st.beurt);
    st.vol--;
    st.half = m._half; st.ep = m._ep; st.rechten = m._rechten;
    if (m.ep) {
      var vy = (m.naar / 8) | 0, vx = m.naar % 8, capY = m._stuk.k === "w" ? vy + 1 : vy - 1;
      b[idx(vx, capY)] = m._epSlag;
    }
    if (m.vlag) {
      var y = m._stuk.k === "w" ? 7 : 0, rf = st.tfile[m._stuk.k];
      if (m.vlag === "K") { b[idx(rf[1], y)] = b[idx(5, y)]; b[idx(5, y)] = null; }
      else { b[idx(rf[0], y)] = b[idx(3, y)]; b[idx(3, y)] = null; }
    }
    if (m.van !== m.naar) { b[m.van] = m._stuk; b[m.naar] = m._vangs; }
    else { b[m.naar] = m._stuk; }
  }

  // Uitkomst: 'mat' | 'pat' | 'remise' | 'gewoon'
  function uitkomst(st, stellingen) {
    var z = legaleZetten(st);
    if (!z.length) return inSchaak(st.b, st.beurt) ? "mat" : "pat";
    if (st.half >= 100) return "remise";
    if (stellingen && telHerhaling(stellingen, st) >= 3) return "remise";
    if (onvoldoendeMateriaal(st.b)) return "remise";
    return "gewoon";
  }

  function bordSleutel(st) {
    var s = "";
    for (var i = 0; i < 64; i++) { var p = st.b[i]; s += p ? (p.k + p.s) : "."; }
    return s + "|" + st.beurt + "|" + st.rechten + "|" + st.ep;
  }
  function telHerhaling(lijst, st) {
    var k = bordSleutel(st), n = 0;
    for (var i = 0; i < lijst.length; i++) if (lijst[i] === k) n++;
    return n;
  }
  function onvoldoendeMateriaal(b) {
    var stukken = [];
    for (var i = 0; i < 64; i++) if (b[i]) stukken.push(b[i]);
    if (stukken.length > 4) return false;
    var heeft = {};
    stukken.forEach(function (p) { heeft[p.s] = (heeft[p.s] || 0) + 1; });
    if (heeft.K !== 2) return false;
    if (heeft.P || heeft.Q || heeft.R) return false;
    return true; // K vs K, K+minor vs K, K+minor vs K+minor
  }

  function evalMateriaal(b, kleur) {
    var s = 0;
    for (var i = 0; i < 64; i++) { var p = b[i]; if (p) s += (p.k === kleur ? 1 : -1) * WAARDE[p.s]; }
    return s;
  }

  var M = 50000;
  // negamax met alpha-bèta, materiaal + mat-afstand; geeft score voor st.beurt.
  function zoek(st, diepte, ply, alpha, beta) {
    var z = legaleZetten(st);
    if (!z.length) return inSchaak(st.b, st.beurt) ? -(M - ply) : 0;
    if (diepte <= 0) return evalMateriaal(st.b, st.beurt);
    if (alpha === undefined) { alpha = -Infinity; beta = Infinity; }
    var beste = -Infinity;
    // schaak- en slagzetten eerst: betere afsnoeiing
    z.sort(function (a, b) {
      var va = st.b[a.naar] ? WAARDE[st.b[a.naar].s] : 0, vb = st.b[b.naar] ? WAARDE[st.b[b.naar].s] : 0;
      return (vb + (b.prom ? 800 : 0)) - (va + (a.prom ? 800 : 0));
    });
    for (var i = 0; i < z.length; i++) {
      var kind = kopie(st); doe(kind, z[i]);
      var v = -zoek(kind, diepte - 1, ply + 1, -beta, -alpha);
      if (v > beste) beste = v;
      if (v > alpha) alpha = v;
      if (alpha >= beta) break;
    }
    return beste;
  }

  // Gedwongen mat voor de partij die aan zet is, binnen n zetten? Retour: aantal zetten (of 0).
  function matInZetten(st, n) {
    if (uitkomst(st) === "mat") return 0;
    var score = zoek(st, 2 * n - 1, 0);
    if (score >= M - (2 * n - 1)) return Math.ceil((M - score + 1) / 2);
    return 0;
  }

  // Beste verdedigende/maximaliserende zet voor de partij aan zet (tegen mat: traagste).
  function aiZet(st, diepte, ruis) {
    var z = legaleZetten(st);
    if (!z.length) return null;
    var beste = -Infinity, keuze = [], i;
    for (i = 0; i < z.length; i++) {
      var kind = kopie(st); doe(kind, z[i]);
      var v = -zoek(kind, (diepte || 2) - 1, 1) + (ruis === false ? 0 : Math.random() * 6);
      if (v > beste) { beste = v; keuze = [z[i]]; }
      else if (Math.abs(v - beste) < 1e-9) keuze.push(z[i]);
    }
    return keuze[Math.floor(Math.random() * keuze.length)];
  }

  function zetNaarNotatie(st, m) {
    if (m.vlag === "K") return "O-O";
    if (m.vlag === "Q") return "O-O-O";
    var p = st.b[m.van];
    function vak(i) { return String.fromCharCode(97 + (i % 8)) + (8 - ((i / 8) | 0)); }
    var s = (p.s === "P" ? "" : p.s) + vak(m.van) + (st.b[m.naar] ? "x" : "-") + vak(m.naar);
    if (m.prom) s += "=" + m.prom;
    return s;
  }

  // perft voor de test
  function perft(st, d) {
    if (d === 0) return 1;
    var z = legaleZetten(st), n = 0;
    for (var i = 0; i < z.length; i++) {
      var kind = kopie(st); doe(kind, z[i]);
      n += perft(kind, d - 1);
    }
    return n;
  }

  return {
    idx: idx, binnen: binnen, tegen: tegen, WAARDE: WAARDE,
    startStelling: startStelling, stellingVanRij: stellingVanRij, stellingVan: stellingVan, kopie: kopie,
    legaleZetten: legaleZetten, pseudo: pseudo, rokadeZetten: rokadeZetten,
    inSchaak: inSchaak, aangevallen: aangevallen, koningVak: koningVak,
    doe: doe, ondoe: ondoe, uitkomst: uitkomst, bordSleutel: bordSleutel, telHerhaling: telHerhaling,
    evalMateriaal: evalMateriaal, zoek: zoek, matInZetten: matInZetten, aiZet: aiZet,
    zetNaarNotatie: zetNaarNotatie, perft: perft
  };
})();

var GLYF = { K: "\u2654", Q: "\u2655", R: "\u2656", B: "\u2657", N: "\u2658", P: "\u2659",
  k: "\u265A", q: "\u265B", r: "\u265C", b: "\u265D", n: "\u265E", p: "\u265F" };
function sym(p) { return GLYF[p.k === "w" ? p.s : p.s.toLowerCase()]; }
function vak(i) { return String.fromCharCode(97 + i % 8) + (8 - ((i / 8) | 0)); }
function maakRooster(px) {
  var r = document.createElement("div");
  r.className = "grid";
  r.style.cssText = "grid-template-columns:repeat(8," + px + "px);gap:1px;justify-content:center";
  return r;
}
var BORD_PX = 46;
function toonBord(r, st, hl, klik) {
  var px = BORD_PX;
  r.innerHTML = "";
  for (var i = 0; i < 64; i++) {
    var b = document.createElement("button"); b.type = "button";
    var x = i % 8, y = (i / 8) | 0, donker = (x + y) % 2 === 1;
    var bg = donker ? "#b58863" : "#f0d9b5";
    if (hl.gekozen === i) bg = "#f6c94a";
    else if (hl.doelen && hl.doelen.indexOf(i) >= 0) bg = st.b[i] ? "#d9534f" : "#9bd07f";
    else if (hl.laatste && (hl.laatste[0] === i || hl.laatste[1] === i)) bg = "#f6e29a";
    b.style.cssText = "width:" + px + "px;height:" + px + "px;font-size:" + Math.round(px * 0.6) +
      "px;padding:0;border:0;border-radius:3px;background:" + bg + ";color:#111;line-height:1;cursor:pointer";
    var p = st.b[i];
    if (p) { b.textContent = sym(p); if (p.k === "w") { b.style.color = "#fff"; b.style.textShadow = "0 0 2px #000,0 0 1px #000"; } }
    (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
    r.appendChild(b);
  }
}


var C = {"start": "std", "modus": "normaal", "botDiepte": 1, "klok": 0, "winBy": "mat", "hint": "Jij speelt wit. Klik een stuk en dan een groen vak. Winst is schaakmat of opgeven."};
var vlak = document.getElementById("vlak");
var px = 46;
var rooster = maakRooster(px);
vlak.appendChild(rooster);
var meld = document.createElement("p"); meld.className = "klein"; meld.style.textAlign = "center";
vlak.appendChild(meld);
var klokvak = document.createElement("p"); klokvak.className = "klein"; klokvak.style.textAlign = "center";
vlak.appendChild(klokvak);
var st, gekozen, doelen, laatste, klaar, begin, zetten, sleutels, rest, klokTimer, botBeurt, promoGedaan;

function pos(of) { return Schaak.stellingVan(of, "w"); }
function achterRij() {
  var plekken = [0, 1, 2, 3, 4, 5, 6, 7], rij = new Array(8).fill("");
  function pak() { return plekken.splice(Math.floor(Math.random() * plekken.length), 1)[0]; }
  function pakKleur(par) {
    var k = plekken.filter(function (p) { return p % 2 === par; });
    var i = k[Math.floor(Math.random() * k.length)];
    plekken.splice(plekken.indexOf(i), 1); return i;
  }
  rij[pakKleur(0)] = "B"; rij[pakKleur(1)] = "B";
  rij[pak()] = "Q"; rij[pak()] = "N"; rij[pak()] = "N";
  plekken.sort(function (a, b) { return a - b; });
  rij[plekken[0]] = "R"; rij[plekken[1]] = "K"; rij[plekken[2]] = "R";
  return rij;
}
function startStelling() {
  if (C.start === "960") { var r = achterRij(); return Schaak.stellingVanRij(r, r); }
  if (C.start === "handicap") { var s = Schaak.startStelling(); s.b[Schaak.idx(3, 0)] = null; s.b[Schaak.idx(0, 0)] = null; return s; }
  if (C.start === "hulp") { var s2 = Schaak.startStelling(); s2.b[Schaak.idx(2, 5)] = { k: "w", s: "Q" }; s2.b[Schaak.idx(5, 5)] = { k: "w", s: "R" }; return s2; }
  if (C.start === "eindR") return pos(["wK:e1", "wR:a1", "bK:e5"]);
  if (C.start === "eindQ") return pos(["wK:e1", "wQ:d1", "bK:e5"]);
  if (C.start === "pion") return pos(["wK:d2", "wP:e2", "bK:e8"]);
  return Schaak.startStelling();
}
function nieuw() {
  st = startStelling(); gekozen = -1; doelen = []; laatste = null; klaar = false; zetten = 0; begin = Date.now();
  sleutels = [Schaak.bordSleutel(st)]; botBeurt = true; promoGedaan = false;
  rest = { w: C.klok, b: C.klok };
  if (klokTimer) clearInterval(klokTimer);
  if (C.klok > 0) klokTimer = setInterval(tik, 1000);
  meld.textContent = C.hint || "Jij speelt wit. Klik een stuk en dan een groen vak.";
  Speelhal.bezig(0); toon(); toonKlok();
}
function toonKlok() {
  if (C.klok > 0) klokvak.textContent = "Wit " + mmss(rest.w) + "   \u2022   Zwart " + mmss(rest.b);
  else klokvak.textContent = "";
}
function mmss(s) { s = Math.max(0, s); return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60); }
function tik() {
  if (klaar) return;
  var k = st.beurt; rest[k]--;
  toonKlok();
  if (rest[k] <= 0) { if (k === "w") verlies("De klok is om."); else win("De tegenstander ging door zijn tijd."); }
}
function toon() {
  toonBord(rooster, st, { gekozen: gekozen, doelen: doelen.map(function (m) { return m.naar; }), laatste: laatste }, klik);
  if (!klaar) {
    if (Schaak.inSchaak(st.b, st.beurt)) meld.textContent = (st.beurt === "w" ? "Je staat schaak!" : "De tegenstander staat schaak.");
    else if (C.modus === "doorgeef") meld.textContent = (st.beurt === "w" ? "Wit aan zet." : "Zwart aan zet.");
    else meld.textContent = st.beurt === "w" ? "Jouw zet." : "De tegenstander denkt na\u2026";
  }
}
function klik(i) {
  if (klaar) return;
  var kleur = st.beurt;
  if (C.modus !== "doorgeef" && kleur !== "w") return;
  if (gekozen >= 0 && doelen.some(function (m) { return m.naar === i; })) {
    var ms = doelen.filter(function (m) { return m.naar === i; });
    if (ms.length > 1 && ms[0].prom) { vraagPromotie(ms); return; }
    doeZet(ms[0]); return;
  }
  if (st.b[i] && st.b[i].k === kleur) { gekozen = i; doelen = Schaak.legaleZetten(st).filter(function (m) { return m.van === i; }); toon(); }
  else { gekozen = -1; doelen = []; toon(); }
}
function vraagPromotie(ms) {
  gekozen = -1; doelen = [];
  var kies = document.createElement("div"); kies.style.cssText = "text-align:center;margin-top:8px";
  var lbl = document.createElement("span"); lbl.textContent = "Promoveren naar: "; kies.appendChild(lbl);
  ["Q", "R", "B", "N"].forEach(function (s) {
    var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
    b.textContent = { Q: "Dame", R: "Toren", B: "Loper", N: "Paard" }[s];
    b.addEventListener("click", function () {
      kies.remove();
      var m = ms.filter(function (x) { return x.prom === s; })[0];
      doeZet(m);
    });
    kies.appendChild(b);
  });
  vlak.appendChild(kies);
}
function doeZet(m) {
  var wasPion = st.b[m.van] && st.b[m.van].s === "P";
  Schaak.doe(st, m);
  zetten++;
  laatste = [m.van, m.naar];
  if (wasPion && st.beurt === "b" && ((m.naar / 8) | 0) === 0) promoGedaan = true;
  sleutels.push(Schaak.bordSleutel(st));
  gekozen = -1; doelen = [];
  verwerkEinde();
}
function verwerkEinde() {
  var u = Schaak.uitkomst(st, sleutels);
  if (C.winBy === "promotie" && promoGedaan) { win("Je pion heeft de overkant gehaald!"); return; }
  if (u === "mat") {
    if (Schaak.inSchaak(st.b, "b")) win("Schaakmat!");
    else verlies("Schaakmat \u2014 je hebt verloren.");
    return;
  }
  if (u === "pat") { remise("Pat: geen legale zetten, remise."); return; }
  if (u === "remise") { remise("Remise (vijftigzettenregel, herhaling of te weinig materiaal)."); return; }
  toon();
  if (C.modus !== "doorgeef" && st.beurt === "b") setTimeout(botZet, 200);
}
function botZet() {
  if (klaar || st.beurt !== "b") return;
  var d = C.modus === "twee" ? (botBeurt ? C.botDiepte + 1 : Math.max(1, C.botDiepte - 1)) : C.botDiepte;
  botBeurt = !botBeurt;
  var m = Schaak.aiZet(st, d);
  if (!m) { verwerkEinde(); return; }
  Schaak.doe(st, m); zetten++; laatste = [m.van, m.naar]; sleutels.push(Schaak.bordSleutel(st));
  toon();
  verwerkEinde();
}
function score(gew) { return gew ? 1 : 0; }
function win(detail) { if (klaar) return; klaar = true; if (klokTimer) clearInterval(klokTimer); if (detail) meld.textContent = detail; toon(); Speelhal.klaar({ score: score(true), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: detail || "gewonnen" }); }
function verlies(detail) { if (klaar) return; klaar = true; if (klokTimer) clearInterval(klokTimer); if (detail) meld.textContent = detail; toon(); Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: false, detail: detail || "verloren" }); }
function remise(detail) { if (klaar) return; klaar = true; if (klokTimer) clearInterval(klokTimer); if (detail) meld.textContent = detail; toon(); Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: false, detail: detail || "remise" }); }
window.spelOpnieuw = nieuw;
nieuw();

})();
