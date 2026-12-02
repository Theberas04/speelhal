// Kruiswoordpuzzel: Kruiswoordpuzzel: sport. Vul de woorden in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RIJEN = [".....SURFEN", "..Z..C.....", ".HW..H.....", "VOETBAL....", ".CME.A.....", ".KMN.TURNEN", ".EEN.S.....", ".YNIRENNEN.", "BOKSEN....."];
  var PLEKKEN = [{"w": "VOETBAL", "x": 0, "y": 3, "dx": 1, "dy": 0, "tip": "Je schopt de bal in het doel."}, {"w": "TENNIS", "x": 3, "y": 3, "dx": 0, "dy": 1, "tip": "Bal over het net met een racket."}, {"w": "ZWEMMEN", "x": 2, "y": 1, "dx": 0, "dy": 1, "tip": "Snel door het water."}, {"w": "HOCKEY", "x": 1, "y": 2, "dx": 0, "dy": 1, "tip": "Met een stick op het gras."}, {"w": "SCHAATSEN", "x": 5, "y": 0, "dx": 0, "dy": 1, "tip": "Glijden op het ijs."}, {"w": "TURNEN", "x": 5, "y": 5, "dx": 1, "dy": 0, "tip": "Springen en zwaaien op toestellen."}, {"w": "BOKSEN", "x": 0, "y": 8, "dx": 1, "dy": 0, "tip": "Vechten met handschoenen in de ring."}, {"w": "RENNEN", "x": 4, "y": 7, "dx": 1, "dy": 0, "tip": "Zo snel mogelijk op je benen."}, {"w": "SURFEN", "x": 5, "y": 0, "dx": 1, "dy": 0, "tip": "Op een plank over de golven."}];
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
      if (leeg) { d.style.background = "#f7f8fc"; }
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
          if (p.x + p.dx * s === x && p.y + p.dy * s === y) {
            d.style.background = s === positie ? "#c7d9ff" : "#e8efff";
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