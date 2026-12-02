// Woordzoeker (molens): zoek 15 woorden in een rooster van 14 bij 14.
(function () {
  "use strict";
  // Alles wat je tekent komt in het element met id "vlak".
  var vlak = document.getElementById("vlak");
  var N = 14;
  var WOORDEN = ["KORENMOLEN", "PAPIERMOLEN", "ZAAGMOLEN", "WIPMOLEN", "GRONDMOLEN", "WATERMOLEN", "WINDMOLEN", "PELMOLEN", "VERFMOLEN", "TRASMOLEN", "OLIEMOLEN", "SPINMOLEN", "ROSMOLEN", "MOLEN", "KLOOSTERMOLEN"];
  var DIRECTIES = [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]];
  var rooster, gevonden, klaar, eerste, beginTijd, compleet;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  // Kies voor elk woord een plek: eerst de lange woorden, dan de korte.
  // Zo blijft er altijd ruimte over en lopen we nooit vast.
  function leg(woord) {
    var kandidaten = [];
    for (var d = 0; d < DIRECTIES.length; d++) {
      var dx = DIRECTIES[d][0], dy = DIRECTIES[d][1];
      for (var y = 0; y < N; y++) {
        for (var x = 0; x < N; x++) {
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
    }
    if (!kandidaten.length) return false;
    var k = kandidaten[Math.floor(Math.random() * kandidaten.length)];
    for (var t = 0; t < woord.length; t++) {
      rooster[(k[1] + k[3] * t) * N + (k[0] + k[2] * t)] = woord[t];
    }
    return true;
  }

  function vul() {
    rooster = new Array(N * N).fill("");
    compleet = 0;
    var gesorteerd = WOORDEN.slice().sort(function (a, b) { return b.length - a.length; });
    gesorteerd.forEach(function (woord) { if (leg(woord)) compleet++; });
    return compleet;
  }

  function nieuw() {
    // Een handvol pogingen: elk woord moet een plek krijgen. Vastgelopen
    // leggen is erger dan een spel dat het niet heeft, dus begin opnieuw.
    for (var poging = 0; poging < 80 && vul() < WOORDEN.length; poging++) { /* opnieuw */ }
    var alfabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (var i = 0; i < N * N; i++) if (!rooster[i]) rooster[i] = alfabet[Math.floor(Math.random() * 26)];
    gevonden = []; klaar = false; eerste = null; beginTijd = Date.now();
    klad.textContent = "Klik de eerste letter en dan de laatste letter van een woord.";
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
    var ms = Date.now() - beginTijd;
    var sec = Math.round(ms / 1000);
    klad.textContent = "Alle woorden gevonden!";
    Speelhal.klaar({ score: Math.max(10, 600 - sec), tijdMs: ms, gewonnen: true, detail: "in " + sec + " seconden" });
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
    var bord = document.createElement("div");
    bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(" + N + ", 30px)";
    bord.style.gap = "2px";
    rooster.forEach(function (letter, i) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:30px;height:30px;font:600 .8rem system-ui;" +
        (eerste === i ? "background:#c7d7ff;" : "");
      vak.textContent = letter;
      (function (idx) { vak.addEventListener("click", function () { kies(idx); }); })(i);
      bord.appendChild(vak);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();