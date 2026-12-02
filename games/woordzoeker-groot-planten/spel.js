// Woordzoeker -- zoek de woorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 16;
  var WOORDEN_LIJST = ["TULP", "ROOS", "NARCIS", "DAHLIA", "CROCUS", "LELIE", "ANJER", "BEGONIA", "MADELIEF", "KLAPROOS", "ZONNEBLOEM", "HYACINT", "GERANIUM", "ORCHIDEE", "VIOOLTJE"];
  var RICHTINGEN = [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]];
  var GEHEIM = null;
  var WOORDEN = [], rooster, gevonden, klaar, eerste, beginTijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    rooster = new Array(N * N).fill("");
    WOORDEN = [];
    WOORDEN_LIJST.forEach(function (woord) {
      var poging = 0, gelegd = false;
      while (!gelegd && poging++ < 500) {
        var r = RICHTINGEN[Math.floor(Math.random() * RICHTINGEN.length)];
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
      if (gelegd) WOORDEN.push(woord);
    });
    for (var i = 0; i < N * N; i++) if (!rooster[i]) rooster[i] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
    gevonden = []; klaar = false; eerste = null; beginTijd = Date.now();
    klad.textContent = "Zoek de woorden. Tik de eerste letter en dan de laatste.";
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
      klad.textContent = "Gevonden: " + gevonden.join(", ");
      if (gevonden.length === WOORDEN.length && WOORDEN.length) {
        klaar = true;
        var sec = Math.round((Date.now() - beginTijd) / 1000);
        klad.textContent = "Alle woorden gevonden!" + (GEHEIM ? " Het geheime woord is " + GEHEIM + "." : "");
        Speelhal.klaar({ score: Math.max(10, 600 - sec), tijdMs: Date.now() - beginTijd, gewonnen: true, detail: "in " + sec + " seconden" });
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
    lijst.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;font:600 .82rem system-ui;justify-content:center;max-width:640px";
    WOORDEN.forEach(function (w) {
      var span = document.createElement("span");
      var heb = gevonden.indexOf(w) >= 0;
      span.textContent = heb ? w : "? ".repeat(w.length).trim();
      span.title = w;
      span.style.color = heb ? "#0f9d58" : "#6b7280";
      if (heb) span.style.textDecoration = "line-through";
      lijst.appendChild(span);
    });
    scherm.appendChild(lijst);
    var bord = document.createElement("div");
    bord.className = "grid";
    var M = Math.max(18, Math.min(30, Math.floor((Math.min(window.innerWidth || 360, 620) - 20) / N)));
    bord.style.gridTemplateColumns = "repeat(" + N + ", " + M + "px)";
    bord.style.gap = "2px";
    rooster.forEach(function (letter, i) {
      var vak = document.createElement("button");
      vak.type = "button"; vak.className = "knopje";
      vak.style.cssText = "width:" + M + "px;height:" + M + "px;font:600 .72rem system-ui;" + (eerste === i ? "background:#c7d7ff;" : "");
      vak.textContent = letter;
      (function (idx) { vak.addEventListener("click", function () { kies(idx); }); })(i);
      bord.appendChild(vak);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
