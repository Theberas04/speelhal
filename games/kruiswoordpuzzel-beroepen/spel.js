// Kruiswoordpuzzel: vul de beroepen in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RIJEN = ["......VISSER", ".........L..", ".........A..", ".D.......G..",
    "BOER....LE..", "AK.PBAKKER..", "ATUINMANR...", "SE.L..P.ARTS",
    ".R.O..P.A...", "..KOK.E.R...", "...T..R....."];
  var PLEKKEN = [
    { w: "VISSER", x: 6, y: 0, dx: 1, dy: 0, tip: "Vangt vis met een net." },
    { w: "SLAGER", x: 9, y: 0, dx: 0, dy: 1, tip: "Verkoopt vlees en worst." },
    { w: "DOKTER", x: 1, y: 3, dx: 0, dy: 1, tip: "Maakt zieke mensen beter." },
    { w: "BOER", x: 0, y: 4, dx: 1, dy: 0, tip: "Werkt op het land." },
    { w: "BAAS", x: 0, y: 4, dx: 0, dy: 1, tip: "Geeft leiding aan anderen." },
    { w: "LERAAR", x: 8, y: 4, dx: 0, dy: 1, tip: "Geeft les op school." },
    { w: "PILOOT", x: 3, y: 5, dx: 0, dy: 1, tip: "Vliegt een vliegtuig." },
    { w: "BAKKER", x: 4, y: 5, dx: 1, dy: 0, tip: "Bakt brood en taart." },
    { w: "KAPPER", x: 6, y: 5, dx: 0, dy: 1, tip: "Knipt je haar." },
    { w: "TUINMAN", x: 1, y: 6, dx: 1, dy: 0, tip: "Zorgt voor planten en gras." },
    { w: "ARTS", x: 8, y: 7, dx: 1, dy: 0, tip: "Ander woord voor dokter." },
    { w: "KOK", x: 2, y: 9, dx: 1, dy: 0, tip: "Maakt eten in een restaurant." }
  ];
  var B = RIJEN[0].length, H = RIJEN.length;

  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:2px;justify-content:center";
  vlak.appendChild(rooster);
  var hint = document.createElement("p");
  hint.className = "klad";
  vlak.appendChild(hint);
  var klaar = false, start, actief = -1, positie = 0, letters = {};
  var vakken = [];

  function cel(x, y) { return letters[x + "," + y] || ""; }
  function oplossing(x, y) { return RIJEN[y][x].charAt(0); }

  function bouw() {
    rooster.innerHTML = ""; vakken = [];
    var maat = Math.max(22, Math.min(36, Math.floor((Math.min(window.innerWidth, 900) - 60) / B)));
    rooster.style.gridTemplateColumns = "repeat(" + B + "," + maat + "px)";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var leeg = RIJEN[y][x] === ".";
      var d = document.createElement("div");
      d.style.cssText = "width:" + maat + "px;height:" + maat + "px;display:grid;place-items:center;" +
        "font-weight:700;font-size:" + Math.floor(maat * 0.5) + "px;border-radius:5px;background:#fff;" +
        "border:1px solid " + (leeg ? "transparent" : "#c9cdd6");
      if (leeg) { d.style.background = "#f7f8fc"; d.style.border = "1px solid transparent"; }
      else {
        d.style.cursor = "pointer";
        (function (xx, yy) {
          d.addEventListener("click", function () { kiesVak(xx, yy); });
        })(x, y);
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
        if (p.x + p.dx * s === x && p.y + p.dy * s === y) {
          if (actief === i && positie !== s) { actief = i; positie = s; }
          else { actief = i; positie = s; }
          return beeld();
        }
      }
    }
  }

  function beeld() {
    if (actief < 0) {
      hint.textContent = "Tik een vakje of een opdracht om te beginnen.";
    } else {
      var p = PLEKKEN[actief];
      hint.textContent = p.tip + " (" + (p.dx ? "horizontaal" : "verticaal") + ")";
    }
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var d = vakken[y * B + x];
      d.textContent = cel(x, y);
      d.style.background = "#fff";
      if (RIJEN[y][x] === ".") { d.style.background = "#f7f8fc"; continue; }
      if (actief >= 0) {
        var p = PLEKKEN[actief];
        for (var s = 0; s < p.w.length; s++) {
          if (p.x + p.dx * s === x && p.y + p.dy * s === y) {
            d.style.background = "#e8efff";
            if (s === positie) { d.style.background = "#c7d9ff"; }
          }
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
    if (positie > 0) {
      positie--;
      delete letters[(p.x + p.dx * positie) + "," + (p.y + p.dy * positie)];
      beeld();
    }
  }

  function controleer() {
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      if (RIJEN[y][x] !== "." && cel(x, y) !== RIJEN[y][x]) return;
    }
    stop();
  }

  function stop() {
    klaar = true;
    var ms = Date.now() - start;
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: 12, gewonnen: true,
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
  wk.textContent = "Wissen";
  wk.style.cssText = "margin-top:.4rem";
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
