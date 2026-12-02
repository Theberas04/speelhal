// Woordzoeker: dieren (deel 2) -- vijftien dieren verstoppen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 14;
  var WOORDEN = ["HOND", "KAT", "MUIS", "PAARD", "KOE", "SCHAAP", "GEIT", "VARKEN", "EEND", "GANS", "VIS", "BEER", "LEEUW", "WOLF", "VOS"];
  var rooster, gevonden, klaar, beginTijd, eerste, woorden;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    rooster = [];
    for (var i = 0; i < N * N; i++) rooster.push("");
    woorden = WOORDEN.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 15);
    woorden.forEach(function (woord) {
      var poging = 0, gelegd = false;
      while (!gelegd && poging++ < 600) {
        var dx = [1, 0, 1, 1][Math.floor(Math.random() * 4)];
        var dy = [0, 1, 1, -1][Math.floor(Math.random() * 4)];
        var x = Math.floor(Math.random() * N), y = Math.floor(Math.random() * N);
        var eindX = x + dx * (woord.length - 1), eindY = y + dy * (woord.length - 1);
        if (eindX < 0 || eindY < 0 || eindX >= N || eindY >= N) continue;
        var kan = true;
        for (var s = 0; s < woord.length; s++) {
          var vak = rooster[(y + dy * s) * N + (x + dx * s)];
          if (vak && vak !== woord[s]) { kan = false; break; }
        }
        if (!kan) continue;
        for (var t = 0; t < woord.length; t++) rooster[(y + dy * t) * N + (x + dx * t)] = woord[t];
        gelegd = true;
      }
    });
    for (var i2 = 0; i2 < N * N; i2++) if (!rooster[i2]) rooster[i2] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
    gevonden = []; klaar = false; eerste = null; beginTijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function kies(i) {
    if (klaar) return;
    if (eerste === null) { eerste = i; teken(); return; }
    var woord = leesWoord(eerste, i);
    eerste = null;
    if (woord && woorden.indexOf(woord) >= 0 && gevonden.indexOf(woord) < 0) {
      gevonden.push(woord);
      Speelhal.bezig(gevonden.length * 50);
      if (gevonden.length === woorden.length) {
        klaar = true;
        klad.textContent = "Alle woorden gevonden!";
        Speelhal.klaar({ score: Math.max(10, 300 - Math.round((Date.now() - beginTijd) / 1000)), tijdMs: Date.now() - beginTijd, gewonnen: true, detail: woorden.length + " woorden" });
      }
    }
    teken();
  }

  function leesWoord(a, b) {
    var ax = a % N, ay = Math.floor(a / N), bx = b % N, by = Math.floor(b / N);
    var dx = Math.sign(bx - ax), dy = Math.sign(by - ay);
    var lengte = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) + 1;
    if (!(dx === 0 || dy === 0 || Math.abs(bx - ax) === Math.abs(by - ay))) return "";
    var woord = "";
    for (var s = 0; s < lengte; s++) woord += rooster[(ay + dy * s) * N + (ax + dx * s)];
    if (woorden.indexOf(woord) >= 0) return woord;
    // ook andersom lezen mag
    var omgekeerd = woord.split("").reverse().join("");
    return woorden.indexOf(omgekeerd) >= 0 ? omgekeerd : "";
  }

  function vakVan(woord) {
    return gevonden.indexOf(woord) >= 0;
  }

  function teken() {
    scherm.innerHTML = "";
    var lijst = document.createElement("div");
    lijst.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;font-weight:600";
    woorden.forEach(function (w) {
      var span = document.createElement("span");
      span.textContent = w;
      span.style.color = vakVan(w) ? "#0f9d58" : "#6b7280";
      span.style.textDecoration = vakVan(w) ? "line-through" : "none";
      lijst.appendChild(span);
    });
    scherm.appendChild(lijst);
    var bord = document.createElement("div");
    bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(" + N + ", 36px)";
    bord.style.gap = "3px";
    rooster.forEach(function (letter, i) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:36px;height:36px;font-weight:600;font-size:.9rem;" +
        (eerste === i ? "background:#c7d7ff;" : "");
      vak.textContent = letter;
      (function (index) { vak.addEventListener("click", function () { kies(index); }); })(i);
      bord.appendChild(vak);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
