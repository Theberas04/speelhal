// killer-sudoku-12x12-2: sudoku-variant die zijn eigen regel afdwingt (killer).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"N":12,"BH":3,"BW":4,"variant":"killer","cel":30,"symbols":["1","2","3","4","5","6","7","8","9","A","B","C"],"opties":{"maxKooi":5,"tijdMs":2500},"uitlegKort":"Somvakjes: de cijfers in een vakje zijn samen de som en elk cijfer komt er maar één keer in voor. Vul het rooster zo dat elke rij, kolom en elk blok de cijfers 1 tot 12 bevat."};
"use strict";
// Kern van de sudoku-variantmotor: oplossingen genereren, markeringen afleiden,
// oplossingen tellen (uniciteit) en een rooster keuren tegen alle regels.
// Puur rekenwerk, geen DOM. Wordt zowel in node (test) als in de browser gebruikt.

function schud(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function maakOplossing(N, BH, BW) {
  var g = [];
  for (var r = 0; r < N; r++) { g.push(new Array(N).fill(0)); }
  function boxVan(r, c) { return Math.floor(r / BH) * (N / BW) + Math.floor(c / BW); }
  function ok(r, c, v) {
    for (var i = 0; i < N; i++) { if (g[r][i] === v) return false; if (g[i][c] === v) return false; }
    var br = Math.floor(r / BH) * BH, bc = Math.floor(c / BW) * BW;
    for (var i2 = 0; i2 < BH; i2++) for (var j = 0; j < BW; j++) if (g[br + i2][bc + j] === v) return false;
    return true;
  }
  function vul(k) {
    if (k === N * N) return true;
    var r = Math.floor(k / N), c = k % N;
    var vals = []; for (var v = 1; v <= N; v++) vals.push(v);
    schud(vals);
    for (var i = 0; i < N; i++) {
      if (ok(r, c, vals[i])) { g[r][c] = vals[i]; if (vul(k + 1)) return true; g[r][c] = 0; }
    }
    return false;
  }
  vul(0);
  return g;
}

// ---------------------------------------------------------------------------
// Hulpmiddelen om markeringen uit een oplossing af te leiden
// ---------------------------------------------------------------------------
function buren4(r, c, N) {
  var u = [];
  if (r > 0) u.push([r - 1, c]);
  if (r < N - 1) u.push([r + 1, c]);
  if (c > 0) u.push([r, c - 1]);
  if (c < N - 1) u.push([r, c + 1]);
  return u;
}

// verdeelt het rooster in verbonden kooien van elk 1..maxGrootte cellen
function maakKooien(N, opl, maxGrootte) {
  var gebruikt = [], r, c, i;
  for (r = 0; r < N; r++) { gebruikt.push(new Array(N).fill(false)); }
  var kooien = [];
  for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
    if (gebruikt[r][c]) continue;
    var leden = [[r, c]]; gebruikt[r][c] = true;
    var waarden = {}; waarden[opl[r][c]] = 1;
    var doel = 1 + Math.floor(Math.random() * maxGrootte);
    var stappen = 0;
    while (leden.length < doel && stappen < 80) {
      stappen++;
      var anker = leden[Math.floor(Math.random() * leden.length)];
      // buren met een cijfer dat nog niet in deze kooi zit (cijfers uniek in een cage)
      var opties = buren4(anker[0], anker[1], N).filter(function (p) {
        return !gebruikt[p[0]][p[1]] && !waarden[opl[p[0]][p[1]]];
      });
      if (!opties.length) continue;
      var k = opties[Math.floor(Math.random() * opties.length)];
      gebruikt[k[0]][k[1]] = true; leden.push(k); waarden[opl[k[0]][k[1]]] = 1;
    }
    var som = 0; leden.forEach(function (p) { som += opl[p[0]][p[1]]; });
    kooien.push({ leden: leden, som: som });
  }
  return kooien;
}

// oplopende thermometerpaden
function maakThermo(N, opl, aantal, minLen, maxLen) {
  var thermo = [], pogingen = aantal * 40;
  while (thermo.length < aantal && pogingen-- > 0) {
    var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
    var pad = [[r, c]], vorige = null, stappen = 0;
    var doel = minLen + Math.floor(Math.random() * (maxLen - minLen + 1));
    while (pad.length < doel && stappen++ < 20) {
      var laatste = pad[pad.length - 1];
      var opties = buren4(laatste[0], laatste[1], N).filter(function (p) {
        if (vorige && p[0] === vorige[0] && p[1] === vorige[1]) return false;
        if (pad.some(function (q) { return q[0] === p[0] && q[1] === p[1]; })) return false;
        return opl[p[0]][p[1]] > opl[laatste[0]][laatste[1]];
      });
      if (!opties.length) break;
      var k = opties[Math.floor(Math.random() * opties.length)];
      vorige = laatste; pad.push(k);
    }
    if (pad.length >= minLen) thermo.push(pad);
  }
  return thermo;
}

// renban: opeenvolgende cijfers (verzameling), geen herhaling, meestal rechte lijnen
function maakRenban(N, opl, aantal, minLen, maxLen) {
  var renban = [], pogingen = aantal * 40;
  while (renban.length < aantal && pogingen-- > 0) {
    var richting = Math.floor(Math.random() * 4);
    var dr = [0, 0, 1, -1][richting], dc = [1, -1, 0, 0][richting];
    var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
    var maxL = 1 + Math.floor(Math.random() * maxLen);
    if (maxL < minLen) continue;
    var pad = [], waarden = {}, ok = true;
    var mn = 99, mx = 0;
    for (var s = 0; s < maxL; s++) {
      var rr = r + dr * s, cc = c + dc * s;
      if (rr < 0 || cc < 0 || rr >= N || cc >= N) { ok = false; break; }
      if (waarden[opl[rr][cc]]) { ok = false; break; }
      var wv = opl[rr][cc];
      waarden[wv] = true; pad.push([rr, cc]);
      if (wv < mn) mn = wv; if (wv > mx) mx = wv;
      if (mx - mn > pad.length - 1) { ok = false; break; } // kan geen reeks meer worden
    }
    // alleen een echte reeks opeenvolgende cijfers (max-min == lengte-1) telt als renban
    if (ok && pad.length >= minLen && (mx - mn === pad.length - 1)) renban.push(pad);
  }
  return renban;
}

// pijlen: staartcellen waarvan de som gelijk is aan het cijfer in de pijlpunt (de cirkel)
function maakArrow(N, opl, aantal) {
  var arrow = [], pogingen = aantal * 60;
  while (arrow.length < aantal && pogingen-- > 0) {
    var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
    var doel = opl[r][c];
    // kleine staart zoeken (1..3 cellen, verbonden) met som == doel
    var opties = buren4(r, c, N);
    schud(opties);
    var gevonden = null;
    // 1 cel
    for (var i = 0; i < opties.length; i++) {
      if (opl[opties[i][0]][opties[i][1]] === doel && Math.random() < 0.15) { gevonden = [opties[i]]; break; }
    }
    // 2 cellen (hoekpad)
    if (!gevonden) {
      for (var a = 0; a < opties.length && !gevonden; a++) {
        var tweede = buren4(opties[a][0], opties[a][1], N).filter(function (p) {
          return !(p[0] === r && p[1] === c) && !(p[0] === opties[a][0] && p[1] === opties[a][1]);
        });
        schud(tweede);
        for (var b = 0; b < tweede.length; b++) {
          if (opl[opties[a][0]][opties[a][1]] + opl[tweede[b][0]][tweede[b][1]] === doel) {
            gevonden = [opties[a], tweede[b]]; break;
          }
        }
      }
    }
    if (gevonden) arrow.push({ kop: [r, c], staart: gevonden });
  }
  return arrow;
}

// little killer: diagonalen (↘ of ↙) met de som, de som staat buiten het bord
function maakLittleKiller(N, opl, aantal) {
  var kandidaten = [];
  // ↘ diagonalen: (r,c) -> (r+1,c+1)
  for (var start = -(N - 1); start <= N - 1; start++) {
    var diag = [];
    for (var r = 0; r < N; r++) {
      var c = r + start;
      if (c >= 0 && c < N) diag.push([r, c]);
    }
    if (diag.length >= 2) kandidaten.push({ diag: diag, richting: "se" });
  }
  // ↙ diagonalen: (r,c) -> (r+1,c-1)
  for (var start2 = 0; start2 <= 2 * (N - 1); start2++) {
    var diag2 = [];
    for (var r2 = 0; r2 < N; r2++) {
      var c2 = start2 - r2;
      if (c2 >= 0 && c2 < N) diag2.push([r2, c2]);
    }
    if (diag2.length >= 2) kandidaten.push({ diag: diag2, richting: "sw" });
  }
  schud(kandidaten);
  var lk = [];
  for (var i = 0; i < kandidaten.length && lk.length < aantal; i++) {
    var d = kandidaten[i];
    var som = 0; d.diag.forEach(function (p) { som += opl[p[0]][p[1]]; });
    lk.push({ diag: d.diag, richting: d.richting, som: som });
  }
  return lk;
}

// kropki: stippen tussen buren
function maakKropki(N, opl, kans, metRatio) {
  var kro = [];
  for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
    if (c + 1 < N) {
      var a = opl[r][c], b = opl[r][c + 1];
      if (Math.abs(a - b) === 1) { if (Math.random() < kans) kro.push({ a: [r, c], b: [r, c + 1], type: "wit" }); }
      else if (metRatio && (a === 2 * b || b === 2 * a)) { if (Math.random() < kans) kro.push({ a: [r, c], b: [r, c + 1], type: "zwart" }); }
    }
    if (r + 1 < N) {
      var d = opl[r][c], e = opl[r + 1][c];
      if (Math.abs(d - e) === 1) { if (Math.random() < kans) kro.push({ a: [r, c], b: [r + 1, c], type: "wit" }); }
      else if (metRatio && (d === 2 * e || e === 2 * d)) { if (Math.random() < kans) kro.push({ a: [r, c], b: [r + 1, c], type: "zwart" }); }
    }
  }
  return kro;
}

// ---------------------------------------------------------------------------
// Oplosser met stappenbudget en constraint-pruning
// ---------------------------------------------------------------------------
function telOplossingen(N, BH, BW, start, cons, limiet, budget) {
  limiet = limiet || 2;
  budget = budget || 400000;
  var gr = start.slice();
  var nodes = 0, gevonden = 0;
  var rijMask = new Array(N).fill(0), kolMask = new Array(N).fill(0), boxMask = new Array(N).fill(0);
  // referenties per cel
  var cageVan = new Array(N * N).fill(-1);
  var thermoVan = [], renbanVan = [], arrowStaartVan = [], arrowKopVan = [], lkVan = [], kroVan = [];
  for (var i = 0; i < N * N; i++) { thermoVan.push([]); renbanVan.push([]); arrowStaartVan.push([]); arrowKopVan.push([]); lkVan.push([]); kroVan.push([]); }
  (cons.cages || []).forEach(function (kg, ki) { kg.leden.forEach(function (p) { cageVan[p[0] * N + p[1]] = ki; }); });
  (cons.thermos || []).forEach(function (line, li) { line.forEach(function (p, pi) { thermoVan[p[0] * N + p[1]].push([li, pi]); }); });
  (cons.renbans || []).forEach(function (line, li) { line.forEach(function (p, pi) { renbanVan[p[0] * N + p[1]].push([li, pi]); }); });
  (cons.arrows || []).forEach(function (ar, ai) {
    arrowKopVan[ar.kop[0] * N + ar.kop[1]].push(ai);
    ar.staart.forEach(function (p, pi) { arrowStaartVan[p[0] * N + p[1]].push([ai, pi]); });
  });
  (cons.lk || []).forEach(function (l, li) { l.diag.forEach(function (p, pi) { lkVan[p[0] * N + p[1]].push([li, pi]); }); });
  (cons.kropki || []).forEach(function (ed, ei) {
    kroVan[ed.a[0] * N + ed.a[1]].push([ei, 0]); kroVan[ed.b[0] * N + ed.b[1]].push([ei, 1]);
  });
  function boxIdx(r, c) { return Math.floor(r / BH) * (N / BW) + Math.floor(c / BW); }
  for (var k = 0; k < N * N; k++) {
    var v = gr[k];
    if (v > 0) {
      var rr = Math.floor(k / N), cc = k % N;
      rijMask[rr] |= (1 << v); kolMask[cc] |= (1 << v); boxMask[boxIdx(rr, cc)] |= (1 << v);
    }
  }
  function magPlaatsen(r, c, v) {
    if ((rijMask[r] >> v) & 1) return false;
    if ((kolMask[c] >> v) & 1) return false;
    if ((boxMask[boxIdx(r, c)] >> v) & 1) return false;
    var k = r * N + c;
    // kooien
    var ci = cageVan[k];
    if (ci >= 0) {
      var kg = cons.cages[ci], som = 0, aantal = 0, leeg = 0;
      for (var x = 0; x < kg.leden.length; x++) {
        var cv = gr[kg.leden[x][0] * N + kg.leden[x][1]];
        if (cv > 0) { if (cv === v) return false; som += cv; aantal++; } else leeg++;
      }
      if (som + v > kg.som) return false;            // te groot
      if (som + v + (leeg - 1) > kg.som) return false; // rest minimaal 1
      if (som + v + (leeg - 1) * N < kg.som) return false; // rest maximaal N
    }
    // thermometers
    var tv = thermoVan[k];
    for (var t = 0; t < tv.length; t++) {
      var line = cons.thermos[tv[t][0]], p = tv[t][1];
      if (p > 0) { var pv = gr[line[p - 1][0] * N + line[p - 1][1]]; if (pv > 0 && pv >= v) return false; }
      if (p < line.length - 1) { var nv2 = gr[line[p + 1][0] * N + line[p + 1][1]]; if (nv2 > 0 && nv2 <= v) return false; }
    }
    // renban: ontdubbel + grootte
    var rv = renbanVan[k];
    for (var q = 0; q < rv.length; q++) {
      var rline = cons.renbans[rv[q][0]];
      var mn = v, mx = v;
      for (var m = 0; m < rline.length; m++) {
        var mv = gr[rline[m][0] * N + rline[m][1]];
        if (mv > 0) { if (mv === v) return false; if (mv < mn) mn = mv; if (mv > mx) mx = mv; }
      }
      if (mx - mn > rline.length - 1) return false;
    }
    // pijlen
    var ak = arrowKopVan[k];
    for (var a1 = 0; a1 < ak.length; a1++) {
      var ar = cons.arrows[ak[a1]], s = 0, empt = 0;
      for (var y = 0; y < ar.staart.length; y++) {
        var sv = gr[ar.staart[y][0] * N + ar.staart[y][1]];
        if (sv > 0) s += sv; else empt++;
      }
      if (s + empt * 1 > v) return false;
      if (s + empt * N < v) return false;
    }
    var as2 = arrowStaartVan[k];
    for (var a2 = 0; a2 < as2.length; a2++) {
      var ar2 = cons.arrows[as2[a2][0]], p2 = as2[a2][1], s2 = v, empt2 = 0;
      for (var y2 = 0; y2 < ar2.staart.length; y2++) {
        if (y2 === p2) continue;
        var sv2 = gr[ar2.staart[y2][0] * N + ar2.staart[y2][1]];
        if (sv2 > 0) s2 += sv2; else empt2++;
      }
      var kopv = gr[ar2.kop[0] * N + ar2.kop[1]];
      if (kopv > 0) {
        if (empt2 === 0 && s2 !== kopv) return false;
        if (s2 + empt2 > kopv) return false;
        if (s2 + empt2 * N < kopv) return false;
      } else {
        if (s2 > N) return false;
      }
    }
    // little killer
    var lv = lkVan[k];
    for (var l2 = 0; l2 < lv.length; l2++) {
      var dl = cons.lk[lv[l2][0]].diag, pos = lv[l2][1], s3 = v, empt3 = dl.length - 1;
      for (var z = 0; z < dl.length; z++) {
        if (z === pos) continue;
        var dv = gr[dl[z][0] * N + dl[z][1]];
        if (dv > 0) { s3 += dv; empt3--; }
      }
      var som2 = cons.lk[lv[l2][0]].som;
      if (s3 + empt3 > som2) return false;
      if (s3 + empt3 * N < som2) return false;
    }
    // kropki
    var kv2 = kroVan[k];
    for (var e2 = 0; e2 < kv2.length; e2++) {
      var ed = cons.kropki[kv2[e2][0]], ov = gr[ed.b[0] * N + ed.b[1]];
      if (ov > 0) {
        if (ed.type === "wit") { if (Math.abs(v - ov) !== 1) return false; }
        else { if (!(v === 2 * ov || ov === 2 * v)) return false; }
      }
    }
    return true;
  }
  var gekozen = null;
  function zoek() {
    if (gevonden >= limiet) return;
    if (nodes++ > budget) return;
    // kies cel met minste kandidaten
    var beste = -1, besteN = N + 1, besteK = -1;
    var gekozenK = -1;
    for (var k = 0; k < N * N; k++) {
      if (gr[k] !== 0) continue;
      var r = Math.floor(k / N), c = k % N, n = 0, eerste = 0;
      for (var v = 1; v <= N; v++) { if (magPlaatsen(r, c, v)) { n++; if (n === 1) eerste = v; } }
      if (n === 0) return; // dood spoor
      if (n < besteN) { besteN = n; beste = k; besteK = eerste; }
      if (besteN === 1) break;
    }
    if (beste < 0) { gevonden++; return; } // volledig ingevuld
    var r2 = Math.floor(beste / N), c2 = beste % N;
    for (var v2 = 1; v2 <= N; v2++) {
      if (!magPlaatsen(r2, c2, v2)) continue;
      gr[beste] = v2;
      rijMask[r2] |= (1 << v2); kolMask[c2] |= (1 << v2); boxMask[boxIdx(r2, c2)] |= (1 << v2);
      zoek();
      rijMask[r2] &= ~(1 << v2); kolMask[c2] &= ~(1 << v2); boxMask[boxIdx(r2, c2)] &= ~(1 << v2);
      gr[beste] = 0;
      if (gevonden >= limiet) return;
    }
  }
  zoek();
  return { aantal: gevonden, nodes: nodes, budget: budget };
}

// Volledige keuring van een compleet (of bijna compleet) rooster tegen alle regels.
function keurRooster(N, BH, BW, gr, cons) {
  function boxIdx(r, c) { return Math.floor(r / BH) * (N / BW) + Math.floor(c / BW); }
  function boxVan(r, c) { return boxIdx(r, c); }
  // rijen/kolommen/blokken
  var r, c, i;
  for (r = 0; r < N; r++) { var gez = {}; for (c = 0; c < N; c++) { var v = gr[r][c]; if (v <= 0) return { ok: false, reden: "Er zijn nog lege vakjes." }; if (gez[v]) return { ok: false, reden: "Dubbel cijfer in rij " + (r + 1) + "." }; gez[v] = 1; } }
  for (c = 0; c < N; c++) { var gez2 = {}; for (r = 0; r < N; r++) { var v2 = gr[r][c]; if (gez2[v2]) return { ok: false, reden: "Dubbel cijfer in kolom " + (c + 1) + "." }; gez2[v2] = 1; } }
  var blokken = {};
  for (r = 0; r < N; r++) for (c = 0; c < N; c++) { var b = boxIdx(r, c); (blokken[b] = blokken[b] || {}); var v3 = gr[r][c]; if (blokken[b][v3]) return { ok: false, reden: "Dubbel cijfer in een blok." }; blokken[b][v3] = 1; }
  // kooien
  for (i = 0; i < (cons.cages || []).length; i++) {
    var kg = cons.cages[i], som = 0, gezien = {};
    for (var x = 0; x < kg.leden.length; x++) {
      var cv = gr[kg.leden[x][0]][kg.leden[x][1]];
      if (gezien[cv]) return { ok: false, reden: "Herhaald cijfer in een somvakje." };
      gezien[cv] = 1; som += cv;
    }
    if (som !== kg.som) return { ok: false, reden: "Een somvakje telt " + som + " maar moet " + kg.som + " zijn." };
  }
  // thermometers
  for (i = 0; i < (cons.thermos || []).length; i++) {
    var line = cons.thermos[i];
    for (var t = 1; t < line.length; t++) {
      var a = gr[line[t - 1][0]][line[t - 1][1]], b2 = gr[line[t][0]][line[t][1]];
      if (!(a < b2)) return { ok: false, reden: "Een thermometer loopt niet op (moet van bolletje naar punt stijgen)." };
    }
  }
  // renban
  for (i = 0; i < (cons.renbans || []).length; i++) {
    var rline = cons.renbans[i], mn = 99, mx = 0, gezien2 = {};
    for (var m = 0; m < rline.length; m++) {
      var mv = gr[rline[m][0]][rline[m][1]];
      if (gezien2[mv]) return { ok: false, reden: "Een renban-spoor heeft een dubbel cijfer." };
      gezien2[mv] = 1; if (mv < mn) mn = mv; if (mv > mx) mx = mv;
    }
    if (mx - mn !== rline.length - 1) return { ok: false, reden: "Een renban-spoor is geen reeks opeenvolgende cijfers." };
  }
  // pijlen
  for (i = 0; i < (cons.arrows || []).length; i++) {
    var ar = cons.arrows[i], s = 0;
    for (var y = 0; y < ar.staart.length; y++) s += gr[ar.staart[y][0]][ar.staart[y][1]];
    var kop = gr[ar.kop[0]][ar.kop[1]];
    if (s !== kop) return { ok: false, reden: "De pijl telt " + s + " maar het pijlpuntvakje is " + kop + "." };
  }
  // little killer
  for (i = 0; i < (cons.lk || []).length; i++) {
    var dl = cons.lk[i].diag, s2 = 0;
    for (var z = 0; z < dl.length; z++) s2 += gr[dl[z][0]][dl[z][1]];
    if (s2 !== cons.lk[i].som) return { ok: false, reden: "Een diagonaal buiten het bord telt " + s2 + " maar moet " + cons.lk[i].som + " zijn." };
  }
  // kropki
  for (i = 0; i < (cons.kropki || []).length; i++) {
    var ed = cons.kropki[i], va = gr[ed.a[0]][ed.a[1]], vb = gr[ed.b[0]][ed.b[1]];
    if (ed.type === "wit") { if (Math.abs(va - vb) !== 1) return { ok: false, reden: "Een witte stip vraagt om cijfers die 1 verschillen." }; }
    else { if (!(va === 2 * vb || vb === 2 * va)) return { ok: false, reden: "Een zwarte stip vraagt om het dubbele." }; }
  }
  return { ok: true, reden: "" };
}

// Genereert een puzzel: oplossing, givens en markeringen, met bewezen unieke oplossing.
function genereerPuzzel(N, BH, BW, variant, opties) {
  opties = opties || {};
  var opl = maakOplossing(N, BH, BW);
  var cons = { cages: [], thermos: [], renbans: [], arrows: [], lk: [], kropki: [] };
  if (variant === "killer") cons.cages = maakKooien(N, opl, opties.maxKooi || 4);
  if (variant === "thermo") cons.thermos = maakThermo(N, opl, opties.aantal || 10, opties.minLen || 3, opties.maxLen || 5);
  if (variant === "renban") cons.renbans = maakRenban(N, opl, opties.aantal || 8, opties.minLen || 3, opties.maxLen || 5);
  if (variant === "arrow") cons.arrows = maakArrow(N, opl, opties.aantal || 8);
  if (variant === "littlekiller") cons.lk = maakLittleKiller(N, opl, opties.aantal || 8);
  if (variant === "kropki") cons.kropki = maakKropki(N, opl, opties.kans || 0.9, !!opties.ratio);
  // givens: begin met alles, haal weg zolang de oplossing uniek blijft
  var given = [];
  for (var r = 0; r < N; r++) { given.push(opl[r].slice()); }
  var cellen = [];
  for (var k = 0; k < N * N; k++) cellen.push(k);
  schud(cellen);
  var budget = opties.budget || 15000;
  var limietPogingen = opties.limietPogingen || cellen.length;
  var deadline = opties.tijdMs ? Date.now() + opties.tijdMs : Infinity;
  var weggehaald = 0;
  for (var i = 0; i < limietPogingen; i++) {
    if (Date.now() > deadline) break;
    var kk = cellen[i], rr = Math.floor(kk / N), cc = kk % N;
    var bewaard = given[rr][cc];
    given[rr][cc] = 0;
    var flat = [];
    for (var a = 0; a < N; a++) for (var b = 0; b < N; b++) flat.push(given[a][b]);
    var res = telOplossingen(N, BH, BW, flat, cons, 2, budget);
    if (res.aantal === 1 && res.nodes <= budget) { weggehaald++; }
    else { given[rr][cc] = bewaard; }
  }
  return { oplossing: opl, given: given, cons: cons };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { maakOplossing: maakOplossing, genereerPuzzel: genereerPuzzel, telOplossingen: telOplossingen, keurRooster: keurRooster, schud: schud };
}

  var N = CFG.N, BH = CFG.BH, BW = CFG.BW, SYM = CFG.symbols;
  var soort = CFG.variant;
  var rand = (soort === "littlekiller");           // marge buiten het bord nodig
  var cel = CFG.cel;
  var off = rand ? cel : 0;

  var oplossing, bord, gegeven, cons, gekozen = -1, afgelopen, startTijd, zetten, gehint;

  function maakLeeg(v) {
    var g = [];
    for (var r = 0; r < N; r++) { g.push(new Array(N).fill(v)); }
    return g;
  }

  // ---- tekenen ----
  var houder = document.createElement("div");
  houder.style.cssText = "display:flex;flex-direction:column;align-items:center;";
  vlak.appendChild(houder);
  var palet = document.createElement("div");
  palet.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px;max-width:560px;";
  vlak.appendChild(palet);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function boxIdx(r, c) { return Math.floor(r / BH) * (N / BW) + Math.floor(c / BW); }

  // markeert alle cellen die een regel overtreden (voor rode vakjes)
  function overtredingen(g) {
    var slecht = {};
    function mark(p) { slecht[p[0] * N + p[1]] = 1; }
    var r, c, i;
    // rijen/kolommen/blokken
    for (r = 0; r < N; r++) {
      var gez = {};
      for (c = 0; c < N; c++) { var v = g[r][c]; if (v <= 0) continue; if (gez[v] != null) { mark([r, c]); mark(gez[v]); } else gez[v] = [r, c]; }
    }
    for (c = 0; c < N; c++) {
      var gez2 = {};
      for (r = 0; r < N; r++) { var v2 = g[r][c]; if (v2 <= 0) continue; if (gez2[v2] != null) { mark([r, c]); mark(gez2[v2]); } else gez2[v2] = [r, c]; }
    }
    var blok = {};
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
      var v3 = g[r][c]; if (v3 <= 0) continue; var b = boxIdx(r, c);
      blok[b] = blok[b] || {};
      if (blok[b][v3] != null) { mark([r, c]); mark(blok[b][v3]); } else blok[b][v3] = [r, c];
    }
    // kooien
    (cons.cages || []).forEach(function (k) {
      var som = 0, volledig = true, waarden = {};
      k.leden.forEach(function (p) {
        var v = g[p[0]][p[1]];
        if (v <= 0) { volledig = false; return; }
        som += v;
        if (waarden[v] != null) { mark(p); mark(waarden[v]); } else waarden[v] = p;
      });
      if (som > k.som || (volledig && som !== k.som)) k.leden.forEach(mark);
    });
    // thermometers
    (cons.thermos || []).forEach(function (line) {
      for (i = 1; i < line.length; i++) {
        var a = g[line[i - 1][0]][line[i - 1][1]], b = g[line[i][0]][line[i][1]];
        if (a > 0 && b > 0 && !(a < b)) { mark(line[i - 1]); mark(line[i]); }
      }
    });
    // renban
    (cons.renbans || []).forEach(function (line) {
      var waarden = {}, mn = 99, mx = 0, volledig = true;
      line.forEach(function (p) {
        var v = g[p[0]][p[1]];
        if (v <= 0) { volledig = false; return; }
        if (waarden[v] != null) { mark(p); mark(waarden[v]); } else waarden[v] = p;
        if (v < mn) mn = v; if (v > mx) mx = v;
      });
      if (volledig && mx - mn !== line.length - 1) line.forEach(mark);
    });
    // pijlen
    (cons.arrows || []).forEach(function (ar) {
      var som = 0, volledig = true;
      ar.staart.forEach(function (p) { var v = g[p[0]][p[1]]; if (v <= 0) volledig = false; else som += v; });
      var kop = g[ar.kop[0]][ar.kop[1]];
      if (kop > 0 && som > kop) { mark(ar.kop); ar.staart.forEach(mark); }
      if (volledig && kop > 0 && som !== kop) { mark(ar.kop); ar.staart.forEach(mark); }
    });
    // little killer
    (cons.lk || []).forEach(function (l) {
      var som = 0, volledig = true;
      l.diag.forEach(function (p) { var v = g[p[0]][p[1]]; if (v <= 0) volledig = false; else som += v; });
      if (som > l.som || (volledig && som !== l.som)) l.diag.forEach(mark);
    });
    // kropki
    (cons.kropki || []).forEach(function (ed) {
      var a = g[ed.a[0]][ed.a[1]], b = g[ed.b[0]][ed.b[1]];
      if (a <= 0 || b <= 0) return;
      var fout = ed.type === "wit" ? Math.abs(a - b) !== 1 : !(a === 2 * b || b === 2 * a);
      if (fout) { mark(ed.a); mark(ed.b); }
    });
    return slecht;
  }

  function isGegeven(r, c) { return gegeven[r][c]; }

  function maakCel(R, C, slecht, lkLabel) {
    var vak = document.createElement("div");
    var v = bord[R][C];
    var bg = isGegeven(R, C) ? "#eef1f9" : "#ffffff";
    if (cons.cages.length) { var kk = kooiVan(R, C); bg = ["#f8fafc", "#eef2ff", "#ecfeff", "#fef9c3", "#f0fdf4", "#fdf2f8"][kk % 6]; }
    if (soort === "thermo") { if (opThermo(R, C)) bg = "#fee2e2"; }
    if (soort === "renban") { if (opRenban(R, C) >= 0) bg = ["#e0e7ff", "#dcfce7", "#fae8ff", "#ffedd5"][opRenban(R, C) % 4]; }
    if (soort === "arrow") { if (opArrow(R, C)) bg = "#dbeafe"; }
    if (isGegeven(R, C)) bg = "#e8ecf6";
    if (gekozen === R * N + C) bg = "#bfdbfe";
    if (slecht[R * N + C]) bg = "#fecaca";
    var randkleur = "#cbd5e1";
    // dikke blokranden
    var bt = (R % BH === 0) ? "2px" : "1px", bl = (C % BW === 0) ? "2px" : "1px";
    var bb = ((R + 1) % BH === 0) ? "2px" : "1px", br = ((C + 1) % BW === 0) ? "2px" : "1px";
    vak.style.cssText = "width:" + cel + "px;height:" + cel + "px;box-sizing:border-box;display:grid;place-items:center;" +
      "border-style:solid;border-color:" + randkleur + ";border-width:" + bt + " " + br + " " + bb + " " + bl + ";" +
      "background:" + bg + ";cursor:pointer;user-select:none;position:relative;" +
      "font-weight:" + (isGegeven(R, C) ? "700" : "600") + ";font-size:" + (cel < 34 ? "0.95rem" : "1.15rem") + ";" +
      "color:" + (isGegeven(R, C) ? "#111827" : "#1d4ed8") + ";";
    if (v > 0) vak.textContent = SYM[v - 1];
    // kooilabel
    if (cons.cages.length) {
      var k2 = cons.cages[kooiVan(R, C)];
      var isAnker = k2.leden.every(function (p) { return p[0] > R || (p[0] === R && p[1] >= C); });
      if (isAnker) {
        var lab = document.createElement("span");
        lab.style.cssText = "position:absolute;top:0;left:2px;font-size:" + (cel < 34 ? "0.55rem" : "0.65rem") + ";color:#b91c1c;font-weight:700;";
        lab.textContent = k2.som;
        vak.appendChild(lab);
      }
    }
    vak.addEventListener("click", function () { gekozen = R * N + C; teken(); });
    return vak;
  }

  function opThermo(R, C) {
    for (var i = 0; i < cons.thermos.length; i++) for (var j = 0; j < cons.thermos[i].length; j++) if (cons.thermos[i][j][0] === R && cons.thermos[i][j][1] === C) return true;
    return false;
  }
  function opRenban(R, C) {
    for (var i = 0; i < cons.renbans.length; i++) for (var j = 0; j < cons.renbans[i].length; j++) if (cons.renbans[i][j][0] === R && cons.renbans[i][j][1] === C) return i;
    return -1;
  }
  function opArrow(R, C) {
    for (var i = 0; i < cons.arrows.length; i++) {
      if (cons.arrows[i].kop[0] === R && cons.arrows[i].kop[1] === C) return true;
      for (var j = 0; j < cons.arrows[i].staart.length; j++) if (cons.arrows[i].staart[j][0] === R && cons.arrows[i].staart[j][1] === C) return true;
    }
    return false;
  }
  function kooiVan(R, C) {
    for (var i = 0; i < cons.cages.length; i++) for (var j = 0; j < cons.cages[i].leden.length; j++) if (cons.cages[i].leden[j][0] === R && cons.cages[i].leden[j][1] === C) return i;
    return 0;
  }

  function mid(r, c) { return [off + c * cel + cel / 2, off + r * cel + cel / 2]; }

  function maakSVG(kol) {
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    var grootte = kol * cel;
    svg.setAttribute("width", grootte); svg.setAttribute("height", grootte);
    svg.style.cssText = "position:absolute;left:0;top:0;pointer-events:none;";
    function lijn(punten, kleur, dik, extra) {
      var pl = document.createElementNS(NS, "polyline");
      pl.setAttribute("points", punten.map(function (p) { return p[0] + "," + p[1]; }).join(" "));
      pl.setAttribute("fill", "none");
      pl.setAttribute("stroke", kleur);
      pl.setAttribute("stroke-width", dik);
      pl.setAttribute("stroke-linecap", "round");
      pl.setAttribute("stroke-linejoin", "round");
      if (extra) pl.setAttribute("opacity", extra);
      svg.appendChild(pl);
    }
    function bol(x, y, rr, vulling) {
      var ci = document.createElementNS(NS, "circle");
      ci.setAttribute("cx", x); ci.setAttribute("cy", y); ci.setAttribute("r", rr);
      ci.setAttribute("fill", vulling || "#dc2626");
      svg.appendChild(ci);
    }
    var i, j, pts;
    if (soort === "thermo") {
      cons.thermos.forEach(function (line) {
        pts = line.map(function (p) { return mid(p[0], p[1]); });
        lijn(pts, "#dc2626", Math.max(2, cel * 0.16));
        bol(pts[0][0], pts[0][1], cel * 0.16, "#dc2626");
      });
    }
    if (soort === "renban") {
      cons.renbans.forEach(function (line) {
        pts = line.map(function (p) { return mid(p[0], p[1]); });
        lijn(pts, "#7c3aed", Math.max(2, cel * 0.18), 0.7);
      });
    }
    if (soort === "arrow") {
      cons.arrows.forEach(function (ar) {
        var vol = ar.staart.concat([ar.kop]);
        pts = vol.map(function (p) { return mid(p[0], p[1]); });
        lijn(pts, "#2563eb", Math.max(2, cel * 0.14));
        var kp = mid(ar.kop[0], ar.kop[1]);
        var ci = document.createElementNS(NS, "circle");
        ci.setAttribute("cx", kp[0]); ci.setAttribute("cy", kp[1]); ci.setAttribute("r", cel * 0.34);
        ci.setAttribute("fill", "none"); ci.setAttribute("stroke", "#2563eb"); ci.setAttribute("stroke-width", Math.max(2, cel * 0.1));
        svg.appendChild(ci);
      });
    }
    return svg;
  }

  function teken() {
    var slecht = overtredingen(bord);
    houder.innerHTML = "";
    var kol = N + (rand ? 2 : 0);
    var bordEl = document.createElement("div");
    bordEl.style.cssText = "position:relative;display:grid;grid-template-columns:repeat(" + kol + "," + cel + "px);";
    for (var rr = 0; rr < kol; rr++) for (var cc = 0; cc < kol; cc++) {
      var opRand = rand && (rr === 0 || cc === 0 || rr === kol - 1 || cc === kol - 1);
      if (opRand) {
        var b = document.createElement("div");
        b.style.cssText = "width:" + cel + "px;height:" + cel + "px;display:grid;place-items:center;font-size:" + (cel < 34 ? "0.65rem" : "0.8rem") + ";color:#475569;font-weight:700;";
        if (lkLabel && lkLabel[rr + "," + cc]) b.textContent = lkLabel[rr + "," + cc];
        bordEl.appendChild(b);
      } else {
        bordEl.appendChild(maakCel(rr - off / cel, cc - off / cel, slecht));
      }
    }
    if (soort === "thermo" || soort === "renban" || soort === "arrow") bordEl.appendChild(maakSVG(kol));
    // kropki-stippen
    if (cons.kropki.length) {
      cons.kropki.forEach(function (ed) {
        var midden;
        if (ed.a[0] === ed.b[0]) midden = [off + (ed.a[1] + 1) * cel, off + (ed.a[0] + 0.5) * cel];
        else midden = [off + (ed.a[1] + 0.5) * cel, off + (ed.a[0] + 1) * cel];
        var d = document.createElement("div");
        var r = cel * 0.22;
        var achtergrond = ed.type === "wit" ? "#ffffff" : "#111827";
        d.style.cssText = "position:absolute;width:" + (2 * r) + "px;height:" + (2 * r) + "px;border-radius:50%;" +
          "background:" + achtergrond + ";border:1px solid #64748b;left:" + (midden[0] - r) + "px;top:" + (midden[1] - r) + "px;";
        bordEl.appendChild(d);
      });
    }
    houder.appendChild(bordEl);
    // palet
    palet.innerHTML = "";
    for (var i = 0; i < N; i++) {
      (function (val) {
        var kn = document.createElement("button");
        kn.type = "button"; kn.className = "knopje klein";
        kn.style.cssText = "min-width:38px;min-height:38px;font-size:1rem;font-weight:700;";
        kn.textContent = SYM[val];
        kn.addEventListener("click", function () { zet(val + 1); });
        palet.appendChild(kn);
      })(i);
    }
    var wis = document.createElement("button");
    wis.type = "button"; wis.className = "knopje klein"; wis.style.cssText = "min-width:38px;min-height:38px;";
    wis.textContent = "Wissen";
    wis.addEventListener("click", function () { zet(0); });
    palet.appendChild(wis);
    var tip = document.createElement("button");
    tip.type = "button"; tip.className = "knopje klein"; tip.style.cssText = "min-width:38px;min-height:38px;";
    tip.textContent = "Tip";
    tip.addEventListener("click", geefTip);
    palet.appendChild(tip);
  }

  function zet(val) {
    if (afgelopen || gekozen < 0) return;
    var R = Math.floor(gekozen / N), C = gekozen % N;
    if (gegeven[R][C]) return;
    if (bord[R][C] === val) return;
    bord[R][C] = val; zetten++;
    Speelhal.bezig(gevuld());
    teken();
    var vol = bord.every(function (row) { return row.every(function (x) { return x > 0; }); });
    if (vol) {
      var keur = keurRooster(N, BH, BW, bord, cons);
      if (keur.ok) win();
      else klad.textContent = "Nog niet goed: " + keur.reden + " Verbeter de rode vakjes.";
    }
  }
  function geefTip() {
    if (afgelopen) return;
    var leeg = [];
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] <= 0) leeg.push([r, c]);
    if (!leeg.length) return;
    var k = leeg[Math.floor(Math.random() * leeg.length)];
    bord[k[0]][k[1]] = oplossing[k[0]][k[1]];
    gehint++; zetten++;
    gekozen = k[0] * N + k[1];
    teken();
    if (bord.every(function (row, rr) { return row.every(function (x, cc) { return x === oplossing[rr][cc]; }); })) win();
  }
  function gevuld() {
    var n = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] > 0) n++;
    return n;
  }
  function win() {
    afgelopen = true;
    klad.textContent = "Opgelost!";
    var sec = Math.round((Date.now() - startTijd) / 1000);
    Speelhal.bezig(N * N);
    Speelhal.klaar({ score: Math.max(0, N * N * 12 - sec), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "ingevuld in " + sec + " s" + (gehint ? " (" + gehint + " tips)" : "") });
  }

  var lkLabel = null;
  function maakLittleKillerLabels() {
    lkLabel = {};
    var kol = N + 2;
    cons.lk.forEach(function (l) {
      var start = l.diag[0], rr, cc;
      if (start[0] === 0) { rr = 0; cc = start[1] + 1; }
      else if (l.richting === "se") { rr = start[0] + 1; cc = 0; }
      else { rr = start[0] + 1; cc = kol - 1; }
      lkLabel[rr + "," + cc] = l.som;
    });
  }

  function nieuwBord() {
    var p = genereerPuzzel(N, BH, BW, soort, CFG.opties);
    oplossing = p.oplossing; gegeven = p.given; cons = p.cons;
    bord = maakLeeg(0);
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (gegeven[r][c]) bord[r][c] = gegeven[r][c];
    if (rand) maakLittleKillerLabels();
    gekozen = -1;
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; gehint = 0;
    klad.textContent = CFG.uitlegKort;
    nieuwBord();
    Speelhal.bezig(gevuld());
    teken();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowUp" || k === "ArrowDown" || k === "ArrowLeft" || k === "ArrowRight") {
      if (gekozen < 0) gekozen = 0;
      var R = Math.floor(gekozen / N), C = gekozen % N;
      if (k === "ArrowUp" && R > 0) R--;
      if (k === "ArrowDown" && R < N - 1) R++;
      if (k === "ArrowLeft" && C > 0) C--;
      if (k === "ArrowRight" && C < N - 1) C++;
      gekozen = R * N + C; teken(); return;
    }
    if (k === "Backspace" || k === "Delete" || k === "0") { zet(0); return; }
    if (k === " ") { var leeg = []; for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] <= 0) leeg.push(r * N + c); if (leeg.length) { gekozen = leeg[0]; teken(); } return; }
    var val = 0;
    for (var i2 = 0; i2 < N; i2++) {
      var s2 = "" + SYM[i2];
      if (s2.toLowerCase() === k.toLowerCase()) { val = i2 + 1; break; }
    }
    if (val > 0) zet(val);
  });

  window.spelOpnieuw = nieuw;
  nieuw();

})();
