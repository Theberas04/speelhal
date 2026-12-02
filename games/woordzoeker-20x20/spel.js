// Woordzoeker: vind alle woorden in het rooster. Woordzoeker 20×20
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 20;
  var WOORDEN = ["TUIN", "MOLEN", "KAAS", "BOOT", "FIETS", "WIND", "BLOEM", "DIJK", "VAAS", "STOEP", "REGEN", "WOLK", "BRUG", "PAARD", "SCHAAP", "KIP"];
  var DIAG = false;
  var OMGEKEERD = false;
  var TIJD = 0;
  var CEL = N > 14 ? 26 : 34;
  var rooster, gevonden, klaar, beginTijd, eerste, timer;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function richtingen() {
    return DIAG ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]];
  }

  function nieuw() {
    if (timer) clearInterval(timer);
    rooster = new Array(N * N).fill("");
    var rs = richtingen();
    var geplaatst = [];
    WOORDEN.forEach(function (woord) {
      var tekst = OMGEKEERD ? woord.split("").reverse().join("") : woord;
      var poging = 0, klaarGelegd = false;
      while (!klaarGelegd && poging++ < 300) {
        var d = rs[Math.floor(Math.random() * rs.length)];
        var x = Math.floor(Math.random() * N), y = Math.floor(Math.random() * N);
        var ex = x + d[0] * (tekst.length - 1), ey = y + d[1] * (tekst.length - 1);
        if (ex < 0 || ey < 0 || ex >= N || ey >= N) continue;
        var kan = true;
        for (var s = 0; s < tekst.length; s++) {
          var vak = rooster[(y + d[1] * s) * N + (x + d[0] * s)];
          if (vak && vak !== tekst[s]) { kan = false; break; }
        }
        if (!kan) continue;
        for (var t = 0; t < tekst.length; t++) rooster[(y + d[1] * t) * N + (x + d[0] * t)] = tekst[t];
        klaarGelegd = true;
        geplaatst.push(woord);
      }
    });
    WOORDEN = geplaatst; // alleen de woorden die echt gelegd zijn
    var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (var i = 0; i < N * N; i++) if (!rooster[i]) rooster[i] = letters[Math.floor(Math.random() * 26)];
    gevonden = []; klaar = false; eerste = null; beginTijd = Date.now();
    klad.textContent = "Klik het eerste en het laatste vakje van een woord." + (TIJD ? " Je hebt " + TIJD + " seconden." : "");
    Speelhal.bezig(0);
    teken();
    if (TIJD) {
      timer = setInterval(function () {
        if (klaar) { clearInterval(timer); return; }
        if ((Date.now() - beginTijd) / 1000 > TIJD) {
          clearInterval(timer); klaar = true;
          klad.textContent = "De tijd is om. Druk op Opnieuw.";
          Speelhal.klaar({ score: 0, tijdMs: Date.now() - beginTijd, gewonnen: false, detail: "tijd om" });
          teken();
        }
      }, 500);
    }
  }

  function leesWoord(a, b) {
    var ax = a % N, ay = Math.floor(a / N), bx = b % N, by = Math.floor(b / N);
    var dx = Math.sign(bx - ax), dy = Math.sign(by - ay);
    if (!(dx === 0 || dy === 0 || Math.abs(bx - ax) === Math.abs(by - ay))) return "";
    var lengte = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) + 1;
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
      Speelhal.bezig(gevonden.length * 40);
      if (gevonden.length === WOORDEN.length) {
        klaar = true;
        if (timer) clearInterval(timer);
        klad.textContent = "Alle woorden gevonden!";
        Speelhal.klaar({ score: Math.max(10, 400 - Math.round((Date.now() - beginTijd) / 1000)), tijdMs: Date.now() - beginTijd, gewonnen: true, detail: WOORDEN.length + " woorden" });
      }
    }
    teken();
  }

  function gevondenCel(i) {
    // markeer: we zoeken niet opnieuw alle segmenten, maar onthouden per woord de uiteinden
    return false;
  }

  function teken() {
    scherm.innerHTML = "";
    var lijst = document.createElement("div");
    lijst.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;font-weight:600;max-width:" + (N * CEL + 40) + "px;justify-content:center";
    WOORDEN.forEach(function (w) {
      var span = document.createElement("span");
      span.textContent = w;
      var g = gevonden.indexOf(w) >= 0;
      span.style.color = g ? "#0f9d58" : "#6b7280";
      span.style.textDecoration = g ? "line-through" : "none";
      lijst.appendChild(span);
    });
    scherm.appendChild(lijst);
    var bord = document.createElement("div");
    bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)";
    bord.style.gap = "2px";
    rooster.forEach(function (letter, i) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-weight:600;font-size:" + (CEL > 30 ? 0.85 : 0.7) + "rem;" +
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