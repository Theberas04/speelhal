// Kruiswoordpuzzel: Kruiswoordpuzzel: balsporten. Vul de woorden in het rooster met de tips.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "VOETBAL", "tip": "Je schopt de bal in het doel."}, {"w": "TENNIS", "tip": "Bal over het net met een racket."}, {"w": "HOCKEY", "tip": "Met een stick en een bal op het gras."}, {"w": "BAL", "tip": "Rond ding dat je trapt."}, {"w": "GOAL", "tip": "Waar de bal in moet."}, {"w": "NET", "tip": "Hangt tussen twee palen."}];
  var RIJEN, PLEKKEN, B, H;
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:2px;justify-content:center";
  vlak.appendChild(rooster);
  var hint = document.createElement("p");
  hint.className = "klad";
  vlak.appendChild(hint);
  var klaar = false, start, actief = -1, positie = 0, letters = {};
  var vakken = [];

  function past(w, sx, sy, dx, dy, cellen) {
    if (cellen[(sx - dx) + "," + (sy - dy)]) return false;
    if (cellen[(sx + dx * w.length) + "," + (sy + dy * w.length)]) return false;
    for (var k = 0; k < w.length; k++) {
      var x = sx + dx * k, y = sy + dy * k, c = cellen[x + "," + y];
      if (c && c !== w[k]) return false;
      if (!c) {
        var bx = dx === 0 ? 1 : 0, by = dy === 0 ? 1 : 0;
        if (cellen[(x + bx) + "," + (y + by)] || cellen[(x - bx) + "," + (y - by)]) return false;
      }
    }
    return true;
  }
  function kruist(w, sx, sy, dx, dy, cellen) {
    var n = 0;
    for (var k = 0; k < w.length; k++) if (cellen[(sx + dx * k) + "," + (sy + dy * k)]) n++;
    return n;
  }
  function leg(lijst) {
    var cellen = {}, gelegd = [];
    var e = lijst[0].w;
    for (var i = 0; i < e.length; i++) cellen[i + ",0"] = e[i];
    gelegd.push({ w: e, x: 0, y: 0, dx: 1, dy: 0, tip: lijst[0].tip });
    for (var wi = 1; wi < lijst.length; wi++) {
      var w = lijst[wi].w, beste = null;
      for (var key in cellen) {
        var ch = cellen[key];
        for (var p = 0; p < w.length; p++) {
          if (w[p] !== ch) continue;
          var xy = key.split(","), cx = +xy[0], cy = +xy[1];
          var dirs = [[1, 0], [0, 1]];
          for (var o = 0; o < 2; o++) {
            var dx = dirs[o][0], dy = dirs[o][1];
            var sx = cx - dx * p, sy = cy - dy * p;
            if (!past(w, sx, sy, dx, dy, cellen)) continue;
            var sc = kruist(w, sx, sy, dx, dy, cellen);
            if (!beste || sc > beste.sc) beste = { x: sx, y: sy, dx: dx, dy: dy, sc: sc };
          }
        }
      }
      if (!beste) continue;
      for (var m = 0; m < w.length; m++) cellen[(beste.x + beste.dx * m) + "," + (beste.y + beste.dy * m)] = w[m];
      gelegd.push({ w: w, x: beste.x, y: beste.y, dx: beste.dx, dy: beste.dy, tip: lijst[wi].tip });
    }
    return { cellen: cellen, gelegd: gelegd };
  }
  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function bouwRaster() {
    var beste = null;
    for (var poging = 0; poging < 60; poging++) {
      var lijst = poging === 0 ? WOORDEN.slice() : schud(WOORDEN.slice());
      var r = leg(lijst);
      if (!beste || r.gelegd.length > beste.gelegd.length) beste = r;
      if (beste.gelegd.length === WOORDEN.length) break;
    }
    var cellen = beste.cellen, gelegd = beste.gelegd;
    var minx = 99, miny = 99, maxx = -99, maxy = -99;
    for (var key in cellen) {
      var xy = key.split(","), x = +xy[0], y = +xy[1];
      if (x < minx) minx = x; if (y < miny) miny = y;
      if (x > maxx) maxx = x; if (y > maxy) maxy = y;
    }
    B = maxx - minx + 1; H = maxy - miny + 1;
    RIJEN = [];
    for (var y = miny; y <= maxy; y++) {
      var r = "";
      for (var x = minx; x <= maxx; x++) r += cellen[x + "," + y] || ".";
      RIJEN.push(r);
    }
    PLEKKEN = gelegd.map(function (p) {
      return { w: p.w, x: p.x - minx, y: p.y - miny, dx: p.dx, dy: p.dy, tip: p.tip };
    });
  }
  function cel(x, y) { return letters[x + "," + y] || ""; }
  function bouw() {
    bouwRaster();
    rooster.innerHTML = ""; vakken = [];
    var maat = Math.max(20, Math.min(38, Math.floor((Math.min(window.innerWidth, 900) - 60) / B)));
    rooster.style.gridTemplateColumns = "repeat(" + B + "," + maat + "px)";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var leeg = RIJEN[y][x] === ".";
      var d = document.createElement("div");
      d.style.cssText = "width:" + maat + "px;height:" + maat + "px;display:grid;place-items:center;" +
        "font-weight:700;font-size:" + Math.floor(maat * 0.5) + "px;border-radius:5px;background:#fff;" +
        "border:1px solid " + (leeg ? "transparent" : "#c9cdd6");
      if (leeg) d.style.background = "#f7f8fc";
      else {
        d.style.cursor = "pointer";
        (function (xx, yy) { d.addEventListener("click", function () { kiesVak(xx, yy); }); })(x, y);
      }
      vakken.push(d);
      rooster.appendChild(d);
    }
    beeld();
  }
  function kiesVak(x, y) {
    if (klaar) return;
    for (var i = 0; i < PLEKKEN.length; i++) {
      var p = PLEKKEN[i];
      for (var s = 0; s < p.w.length; s++) {
        if (p.x + p.dx * s === x && p.y + p.dy * s === y) { actief = i; positie = s; return beeld(); }
      }
    }
  }
  function beeld() {
    if (actief < 0) hint.textContent = "Tik een vakje of een opdracht om te beginnen.";
    else { var p = PLEKKEN[actief]; hint.textContent = p.tip + " (" + (p.dx ? "horizontaal" : "verticaal") + ")"; }
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var d = vakken[y * B + x];
      d.textContent = cel(x, y);
      d.style.background = "#fff";
      if (RIJEN[y][x] === ".") { d.style.background = "#f7f8fc"; continue; }
      if (actief >= 0) {
        var p = PLEKKEN[actief];
        for (var s = 0; s < p.w.length; s++) {
          if (p.x + p.dx * s === x && p.y + p.dy * s === y) d.style.background = s === positie ? "#c7d9ff" : "#e8efff";
        }
      }
    }
  }
  function typ(letter) {
    if (klaar || actief < 0) return;
    var p = PLEKKEN[actief];
    if (positie >= p.w.length) return;
    letters[(p.x + p.dx * positie) + "," + (p.y + p.dy * positie)] = letter;
    positie++;
    controleer();
    beeld();
  }
  function wis() {
    if (klaar || actief < 0) return;
    var p = PLEKKEN[actief];
    if (positie > 0) { positie--; delete letters[(p.x + p.dx * positie) + "," + (p.y + p.dy * positie)]; beeld(); }
  }
  function controleer() {
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++)
      if (RIJEN[y][x] !== "." && cel(x, y) !== RIJEN[y][x]) return;
    stop();
  }
  function stop() {
    klaar = true;
    var ms = Date.now() - start;
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: PLEKKEN.length, gewonnen: true,
      detail: "puzzel gevuld in " + Math.round(ms / 1000) + " s" });
  }
  var toetsen = document.createElement("div");
  toetsen.style.cssText = "display:grid;grid-template-columns:repeat(7,40px);gap:5px;justify-content:center;margin-top:.6rem";
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function (l) {
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje";
    k.style.cssText = "width:40px;height:40px;font-weight:700";
    k.textContent = l;
    k.addEventListener("click", function () { typ(l); });
    toetsen.appendChild(k);
  });
  vlak.appendChild(toetsen);
  var wk = document.createElement("button");
  wk.type = "button"; wk.className = "knopje klein";
  wk.textContent = "Wissen"; wk.style.cssText = "margin-top:.4rem";
  wk.addEventListener("click", wis);
  vlak.appendChild(wk);
  document.addEventListener("keydown", function (e) {
    var l = e.key.toUpperCase();
    if (l.length === 1 && l >= "A" && l <= "Z") typ(l);
    else if (e.key === "Backspace") wis();
  });
  function nieuw() {
    klaar = false; actief = -1; positie = 0; letters = {}; start = Date.now();
    Speelhal.bezig(0);
    bouw();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
