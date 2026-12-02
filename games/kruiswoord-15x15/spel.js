// Kruiswoord: vul de woorden in bij de omschrijvingen. Kruiswoord 15×15
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 15;
  var CEL = N > 13 ? 24 : 26;
  var HINTS = false;
  var WOORDEN = [{"woord": "REGENBOOG", "clue": "boog van kleuren"}, {"woord": "WATER", "clue": "nat en vloeibaar"}, {"woord": "MOLEN", "clue": "maalt graan"}, {"woord": "KAAS", "clue": "gele zuivel"}, {"woord": "KLOK", "clue": "wijst de tijd"}, {"woord": "BOOT", "clue": "vaart op water"}, {"woord": "FIETS", "clue": "twee wielen"}, {"woord": "ZON", "clue": "schijnt overdag"}, {"woord": "HOND", "clue": "blaft en kwispelt"}, {"woord": "TUIN", "clue": "achter het huis"}, {"woord": "MELK", "clue": "witte drank"}, {"woord": "BRUG", "clue": "over het water"}, {"woord": "MAAN", "clue": "licht in de nacht"}, {"woord": "BOOM", "clue": "heeft een stam"}, {"woord": "BLOEM", "clue": "bloeit in de tuin"}, {"woord": "STOEP", "clue": "langs de straat"}, {"woord": "VOGEL", "clue": "heeft veren"}, {"woord": "WIND", "clue": "waait"}, {"woord": "DIJK", "clue": "houdt het water tegen"}, {"woord": "VAAS", "clue": "voor bloemen"}, {"woord": "SCHAAP", "clue": "witte wol"}, {"woord": "TIJGER", "clue": "gestreepte kat"}, {"woord": "APPEL", "clue": "ronde vrucht"}, {"woord": "STOEL", "clue": "om op te zitten"}];
  var oplossing, plekken, richting, ingevuld, actief, beginTijd, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;justify-content:center";
  vlak.appendChild(scherm);
  var bord = document.createElement("div");
  bord.className = "grid";
  scherm.appendChild(bord);
  var zij = document.createElement("div");
  zij.style.cssText = "max-width:280px;display:flex;flex-direction:column;gap:6px";
  scherm.appendChild(zij);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function maakRooster() {
    var g = new Array(N * N).fill("");
    var plek = [];
    var l = WOORDEN.slice().sort(function (a, b) { return b.woord.length - a.woord.length; });
    var mid = Math.floor(N / 2);
    var e = l[0];
    var x0 = Math.max(0, mid - Math.floor(e.woord.length / 2));
    if (x0 + e.woord.length > N) x0 = N - e.woord.length;
    for (var i = 0; i < e.woord.length; i++) g[mid * N + x0 + i] = e.woord.charAt(i);
    plek.push({ w: e.woord, clue: e.clue, x: x0, y: mid, dx: 1, dy: 0 });
    for (var k = 1; k < l.length; k++) {
      var w = l[k], gelegd = false;
      for (var poging = 0; poging < 140 && !gelegd; poging++) {
        var anker = plek[Math.floor(Math.random() * plek.length)];
        var li = Math.floor(Math.random() * anker.w.length);
        var letter = anker.w.charAt(li);
        var m = [];
        for (var q = 0; q < w.woord.length; q++) if (w.woord.charAt(q) === letter) m.push(q);
        if (!m.length) continue;
        var mi = m[Math.floor(Math.random() * m.length)];
        var ndx = anker.dy, ndy = anker.dx;
        var ax = anker.x + anker.dx * li, ay = anker.y + anker.dy * li;
        var sx = ax - ndx * mi, sy = ay - ndy * mi;
        var ex = sx + ndx * (w.woord.length - 1), ey = sy + ndy * (w.woord.length - 1);
        if (sx < 0 || sy < 0 || ex < 0 || ey < 0 || sx >= N || sy >= N || ex >= N || ey >= N) continue;
        var ok = true, s, cx, cy;
        for (s = 0; s < w.woord.length; s++) {
          cx = sx + ndx * s; cy = sy + ndy * s;
          if (g[cy * N + cx] && g[cy * N + cx] !== w.woord.charAt(s)) { ok = false; break; }
        }
        if (!ok) continue;
        if (ndx !== 0) {
          for (s = 0; s < w.woord.length; s++) {
            cx = sx + s; cy = sy;
            if (!g[cy * N + cx]) { if (cy > 0 && g[(cy - 1) * N + cx]) { ok = false; break; } if (cy < N - 1 && g[(cy + 1) * N + cx]) { ok = false; break; } }
          }
        } else {
          for (s = 0; s < w.woord.length; s++) {
            cx = sx; cy = sy + s;
            if (!g[cy * N + cx]) { if (cx > 0 && g[cy * N + cx - 1]) { ok = false; break; } if (cx < N - 1 && g[cy * N + cx + 1]) { ok = false; break; } }
          }
        }
        if (!ok) continue;
        var bx = sx - ndx, by = sy - ndy;
        if (bx >= 0 && by >= 0 && bx < N && by < N && g[by * N + bx]) continue;
        var fx = ex + ndx, fy = ey + ndy;
        if (fx >= 0 && fy >= 0 && fx < N && fy < N && g[fy * N + fx]) continue;
        for (s = 0; s < w.woord.length; s++) g[(sy + ndy * s) * N + (sx + ndx * s)] = w.woord.charAt(s);
        plek.push({ w: w.woord, clue: w.clue, x: sx, y: sy, dx: ndx, dy: ndy });
        gelegd = true;
      }
    }
    return { oplossing: g, plekken: plek };
  }

  function nieuw() {
    var r = maakRooster();
    oplossing = r.oplossing; plekken = r.plekken;
    ingevuld = new Array(N * N).fill("");
    richting = new Array(N * N).fill(null);
    plekken.forEach(function (p) {
      for (var s = 0; s < p.w.length; s++) {
        var idx = (p.y + p.dy * s) * N + (p.x + p.dx * s);
        if (!richting[idx]) richting[idx] = { dx: p.dx, dy: p.dy };
      }
    });
    if (HINTS) {
      plekken.forEach(function (p, n) {
        if (n % 2) return;
        var s = Math.floor(Math.random() * p.w.length);
        var idx = (p.y + p.dy * s) * N + (p.x + p.dx * s);
        ingevuld[idx] = p.w.charAt(s);
      });
    }
    actief = 0;
    while (actief < N * N && !oplossing[actief]) actief++;
    klaar = false; beginTijd = Date.now();
    klad.textContent = HINTS ? "Sommige letters staan alvast. Klik een vakje en typ." : "Klik een vakje en typ de letters.";
    Speelhal.bezig(0);
    teken();
    if (HINTS) {
      var hb = document.createElement("button");
      hb.type = "button"; hb.className = "knopje klein"; hb.textContent = "Onthul een letter";
      hb.addEventListener("click", function () {
        if (klaar || !oplossing[actief]) return;
        ingevuld[actief] = oplossing[actief];
        var rr = richting[actief];
        if (rr) {
          var nx = (actief % N) + rr.dx, ny = Math.floor(actief / N) + rr.dy;
          if (nx >= 0 && ny >= 0 && nx < N && ny < N && oplossing[ny * N + nx]) actief = ny * N + nx;
        }
        teken(); controleer();
      });
      zij.appendChild(hb);
    }
  }

  function zet(letter) {
    if (klaar || !oplossing[actief]) return;
    ingevuld[actief] = letter;
    var r = richting[actief];
    if (r) {
      var nx = (actief % N) + r.dx, ny = Math.floor(actief / N) + r.dy;
      if (nx >= 0 && ny >= 0 && nx < N && ny < N && oplossing[ny * N + nx]) actief = ny * N + nx;
    }
    teken();
    controleer();
  }

  function controleer() {
    var gevuld = 0, totaal = 0;
    for (var i = 0; i < N * N; i++) if (oplossing[i]) { totaal++; if (ingevuld[i] === oplossing[i]) gevuld++; }
    Speelhal.bezig(gevuld);
    if (totaal && gevuld === totaal) {
      klaar = true;
      var ms = Date.now() - beginTijd;
      klad.textContent = "Klaar! Alles goed ingevuld.";
      Speelhal.klaar({ score: Math.max(10, 1500 - Math.round(ms / 1000)), tijdMs: ms, gewonnen: true, detail: gevuld + " letters" });
    }
  }

  function teken() {
    bord.innerHTML = "";
    bord.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)";
    bord.style.gap = "2px";
    for (var i = 0; i < N * N; i++) {
      if (!oplossing[i]) {
        var leeg = document.createElement("div");
        leeg.style.cssText = "width:" + CEL + "px;height:" + CEL + "px";
        bord.appendChild(leeg);
        continue;
      }
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-weight:700;font-size:" + (CEL > 30 ? 1.0 : 0.8) + "rem;" +
        (actief === i ? "background:#c7d7ff;" : "");
      vak.textContent = ingevuld[i] || "";
      (function (index) { vak.addEventListener("click", function () { actief = index; teken(); }); })(i);
      bord.appendChild(vak);
    }
    zij.innerHTML = "";
    if (HINTS) {
      var titel = document.createElement("div");
      titel.textContent = "Onthul een letter om verder te komen.";
      titel.style.cssText = "font-size:.85rem;color:#6b7280";
      zij.appendChild(titel);
    }
    plekken.forEach(function (p, n) {
      var regel = document.createElement("div");
      var kw = true;
      for (var s = 0; s < p.w.length; s++) {
        var idx = (p.y + p.dy * s) * N + (p.x + p.dx * s);
        if (ingevuld[idx] !== oplossing[idx]) { kw = false; break; }
      }
      regel.style.color = kw ? "#0f9d58" : "";
      regel.style.fontSize = ".85rem";
      regel.textContent = (n + 1) + (p.dx ? ". dwars " : ". neer ") + p.clue;
      zij.appendChild(regel);
    });
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (/^[a-z]$/.test(k)) zet(k.toUpperCase());
    else if (e.key === "Backspace" && oplossing[actief]) { ingevuld[actief] = ""; teken(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();