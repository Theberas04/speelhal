// Woordzoeker groot: vissen: Groot letterrooster met vissen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 20;
  var WOORDEN = ["HAAI", "KARPER", "SNOEK", "FOREL", "ZALM", "ROG", "BOT", "SCHOL", "PALING", "MEERVAL", "HARING", "MAKREEL", "BAARS", "VOORN", "TONIJN", "KABELJAUW", "ZEEPAAARDJE", "BRASEM", "ZEELT", "GOUVIS"];
  var GEHEIM = null;              // tekst of null
  var rooster, gevonden, klaar, eerste, beginTijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    rooster = new Array(N * N).fill("");
    WOORDEN.forEach(function (woord) {
      var poging = 0, gelegd = false;
      while (!gelegd && poging++ < 500) {
        var richtingen = [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]];
        var r = richtingen[Math.floor(Math.random() * richtingen.length)];
        var x = Math.floor(Math.random() * N), y = Math.floor(Math.random() * N);
        var ex = x + r[0] * (woord.length - 1), ey = y + r[1] * (woord.length - 1);
        if (ex < 0 || ey < 0 || ex >= N || ey >= N) continue;
        var kan = true;
        for (var s = 0; s < woord.length; s++) {
          var vak = rooster[(y + r[1] * s) * N + (x + r[0] * s)];
          if (vak && vak !== woord[s]) { kan = false; break; }
        }
        if (!kan) continue;
        for (var t = 0; t < woord.length; t++) rooster[(y + r[1] * t) * N + (x + r[0] * t)] = woord[t];
        gelegd = true;
      }
    });
    for (var i = 0; i < N * N; i++) if (!rooster[i]) rooster[i] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
    gevonden = []; klaar = false; eerste = null; beginTijd = Date.now();
    klad.textContent = "Klik het eerste en het laatste vakje van een vis.";
    Speelhal.bezig(0);
    teken();
  }

  function kies(i) {
    if (klaar) return;
    if (eerste === null) { eerste = i; teken(); return; }
    var woord = leesWoord(eerste, i);
    eerste = null;
    if (woord && WOORDEN.indexOf(woord) >= 0 && gevonden.indexOf(woord) < 0) {
      gevonden.push(woord);
      Speelhal.bezig(gevonden.length * 10);
      if (gevonden.length === WOORDEN.length) {
        klaar = true;
        var sec = Math.round((Date.now() - beginTijd) / 1000);
        klad.textContent = "Alle vissen gevonden!";
        Speelhal.klaar({ score: Math.max(10, 700 - sec), tijdMs: Date.now() - beginTijd, zetten: gevonden.length, gewonnen: true, detail: "in " + sec + " seconden" });
      }
    }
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
      var geheimvak = document.createElement("div");
      geheimvak.style.cssText = "font:700 1.4rem system-ui;letter-spacing:.4rem;text-transform:uppercase";
      geheimvak.textContent = GEHEIM.split("").map(function (l, i) { return i < gevonden.length ? l : "\u2022"; }).join("");
      scherm.appendChild(geheimvak);
    }
    var bord = document.createElement("div");
    bord.className = "grid";
    var M = Math.max(15, Math.min(30, Math.floor(Math.min(window.innerWidth || 360, 620) / N)));
    bord.style.gridTemplateColumns = "repeat(" + N + ", " + M + "px)";
    bord.style.gap = "2px";
    rooster.forEach(function (letter, i) {
      var vak = document.createElement("button");
      vak.type = "button"; vak.className = "knopje";
      vak.style.cssText = "width:" + M + "px;height:" + M + "px;padding:0;font-weight:600;font-size:" + (M >= 22 ? ".82rem" : ".6rem") + ";" + (eerste === i ? "background:#c7d7ff;" : "");
      vak.textContent = letter;
      (function (idx) { vak.addEventListener("click", function () { kies(idx); }); })(i);
      bord.appendChild(vak);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
