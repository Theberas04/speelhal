// Woordzoeker: zoek de woorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 14;
  var WOORDEN = ["VOETBAL", "BASKETBAL", "TENNIS", "HOCKEY", "HANDBAL", "VOLLEYBAL", "RUGBY", "GOLF", "PINGPONG", "BADMINTON", "KORFBAL", "KEEPER", "DOELPUNT", "BAL", "TIKKERTJE"];
  var rooster, gevonden, klaar, eerste, beginTijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    rooster = new Array(N * N).fill("");
    WOORDEN.forEach(function (woord) {
      var poging = 0, gelegd = false;
      while (!gelegd && poging++ < 400) {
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
      if (!gelegd) {
        var dirs2 = [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]];
        for (var ri2 = 0; ri2 < 8 && !gelegd; ri2++) {
          var rr2 = dirs2[ri2];
          for (var yy2 = 0; yy2 < N && !gelegd; yy2++) for (var xx2 = 0; xx2 < N && !gelegd; xx2++) {
            var ex2 = xx2 + rr2[0] * (woord.length - 1), ey2 = yy2 + rr2[1] * (woord.length - 1);
            if (ex2 < 0 || ey2 < 0 || ex2 >= N || ey2 >= N) continue;
            var kan2 = true;
            for (var s2 = 0; s2 < woord.length; s2++) {
              var v2 = rooster[(yy2 + rr2[1] * s2) * N + (xx2 + rr2[0] * s2)];
              if (v2 && v2 !== woord[s2]) { kan2 = false; break; }
            }
            if (!kan2) continue;
            for (var t2 = 0; t2 < woord.length; t2++) rooster[(yy2 + rr2[1] * t2) * N + (xx2 + rr2[0] * t2)] = woord[t2];
            gelegd = true;
          }
        }
      }
    });
    for (var i = 0; i < N * N; i++) if (!rooster[i]) rooster[i] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
    gevonden = []; klaar = false; eerste = null; beginTijd = Date.now();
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
        klad.textContent = "Alle woorden gevonden!";
        Speelhal.klaar({ score: Math.max(10, 500 - sec), tijdMs: Date.now() - beginTijd, gewonnen: true, detail: "in " + sec + " seconden" });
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
    lijst.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;font:600 .85rem system-ui;justify-content:center;max-width:640px";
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
      vak.style.cssText = "width:30px;height:30px;font:600 .8rem system-ui;" + (eerste === i ? "background:#c7d7ff;" : "");
      vak.textContent = letter;
      (function (idx) { vak.addEventListener("click", function () { kies(idx); }); })(i);
      bord.appendChild(vak);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
