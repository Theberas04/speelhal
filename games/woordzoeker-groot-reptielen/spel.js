// Woordzoeker Woordzoeker groot: reptielen: zoek de woorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 18;
  var WOORDEN = ["SLANG", "ADDER", "GECKO", "COBRA", "SKINK", "PYTHON", "HAGEDIS", "LEGUAAN", "KROKODIL", "ALLIGATOR", "SCHILDPAD", "VARAN", "MAMBA", "ANOLIS", "BASILISK", "ZANDHAGEDIS", "LUIPAARDGEKKO", "BRILSLANG", "KONINGSPYTHON"];
  var GEHEIM = null;
  var DIRECTIES = [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]];
  var rooster, gevonden, klaar, eerste, beginTijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik eerst de eerste en dan de laatste letter van een woord.";
  vlak.appendChild(klad);

  function leg(woord) {
    var kandidaten = [];
    for (var dd = 0; dd < DIRECTIES.length; dd++) {
      var dx = DIRECTIES[dd][0], dy = DIRECTIES[dd][1];
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var ex = x + dx * (woord.length - 1), ey = y + dy * (woord.length - 1);
        if (ex < 0 || ey < 0 || ex >= N || ey >= N) continue;
        var ok = true;
        for (var s = 0; s < woord.length; s++) {
          var c = rooster[(y + dy * s) * N + (x + dx * s)];
          if (c && c !== woord[s]) { ok = false; break; }
        }
        if (ok) kandidaten.push([x, y, dx, dy]);
      }
    }
    if (!kandidaten.length) return false;
    var k = kandidaten[Math.floor(Math.random() * kandidaten.length)];
    for (var t = 0; t < woord.length; t++) rooster[(k[1] + k[3] * t) * N + (k[0] + k[2] * t)] = woord[t];
    return true;
  }

  function vul() {
    rooster = new Array(N * N).fill("");
    var gesorteerd = WOORDEN.slice().sort(function (a, b) { return b.length - a.length; });
    var gelukt = 0;
    gesorteerd.forEach(function (w) { if (leg(w)) gelukt += 1; });
    return gelukt;
  }

  function nieuw() {
    var poging = 0;
    while (poging < 60 && vul() < WOORDEN.length) poging++;
    var alfabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (var i = 0; i < N * N; i++) if (!rooster[i]) rooster[i] = alfabet[Math.floor(Math.random() * 26)];
    gevonden = []; klaar = false; eerste = null; beginTijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function leesWoord(a, b) {
    var ax = a % N, ay = Math.floor(a / N), bx = b % N, by = Math.floor(b / N);
    var dx = Math.sign(bx - ax), dy = Math.sign(by - ay);
    var lengte = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) + 1;
    if (ax + dx * (lengte - 1) !== bx || ay + dy * (lengte - 1) !== by) return "";
    var woord = "";
    for (var s = 0; s < lengte; s++) woord += rooster[(ay + dy * s) * N + (ax + dx * s)];
    if (WOORDEN.indexOf(woord) >= 0) return woord;
    var om = woord.split("").reverse().join("");
    return WOORDEN.indexOf(om) >= 0 ? om : "";
  }

  function kies(i) {
    if (klaar) return;
    if (eerste === null) { eerste = i; teken(); return; }
    var woord = leesWoord(eerste, i);
    eerste = null;
    if (woord && gevonden.indexOf(woord) < 0) {
      gevonden.push(woord);
      Speelhal.bezig(gevonden.length * 10);
      if (gevonden.length === WOORDEN.length) return einde();
    }
    teken();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd, sec = Math.round(ms / 1000);
    klad.textContent = "Alle woorden gevonden!";
    Speelhal.klaar({ score: Math.max(10, 700 - sec), tijdMs: ms, zetten: WOORDEN.length, gewonnen: true, detail: "in " + sec + " seconden" });
  }

  function teken() {
    scherm.innerHTML = "";
    var lijst = document.createElement("div");
    lijst.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;font:600 .85rem system-ui;justify-content:center;max-width:660px";
    WOORDEN.forEach(function (w) {
      var span = document.createElement("span");
      var heb = gevonden.indexOf(w) >= 0;
      span.textContent = w;
      span.style.color = heb ? "#0f9d58" : "#6b7280";
      span.style.textDecoration = heb ? "line-through" : "none";
      lijst.appendChild(span);
    });
    scherm.appendChild(lijst);
    if (GEHEIM) {
      var gv = document.createElement("div");
      gv.style.cssText = "font:700 1.3rem system-ui;letter-spacing:.35rem;text-transform:uppercase;color:#7c3aed";
      gv.textContent = GEHEIM.split("").map(function (l, i) { return i < gevonden.length ? l : "\u2022"; }).join("");
      scherm.appendChild(gv);
    }
    var bord = document.createElement("div");
    bord.className = "grid";
    var M = Math.max(15, Math.min(30, Math.floor(Math.min(window.innerWidth || 360, 620) / N)));
    bord.style.gridTemplateColumns = "repeat(" + N + ", " + M + "px)";
    bord.style.gap = "2px";
    rooster.forEach(function (letter, i) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:" + M + "px;height:" + M + "px;padding:0;font-weight:600;font-size:" + (M >= 22 ? ".8rem" : ".58rem") + ";" + (eerste === i ? "background:#c7d7ff;" : "");
      vak.textContent = letter;
      (function (idx) { vak.addEventListener("click", function () { kies(idx); }); })(i);
      bord.appendChild(vak);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();