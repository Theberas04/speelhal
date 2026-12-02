// Letterwoord zoeken: zoek de verstopt woorden in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 9;
  var WOORDEN = ["REGEN", "FIETS", "BLOEM", "KAST", "MAAN", "TAFEL"];
  var rooster, gevonden, keuze, score, gedaan, beginTijd;
  var doek = document.createElement("canvas");
  var C = 44;
  doek.width = N * C; doek.height = N * C;
  doek.style.background = "#fff";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");

  function nieuw() {
    rooster = bouw();
    gevonden = [];
    keuze = [];
    score = 0; gedaan = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    stift.bezig = null;
    teken();
    var uitleg = document.getElementById("uitleg-letterwoord");
    if (!uitleg) {
      uitleg = document.createElement("p");
      uitleg.id = "uitleg-letterwoord";
      uitleg.className = "klad";
      uitleg.textContent = "Klik letters naast elkaar om een woord te vinden.";
      doek.parentNode.insertBefore(uitleg, doek.nextSibling);
    }
  }

  function leeg() { var r = []; for (var i = 0; i < N * N; i++) r.push(""); return r; }

  function bouw() {
    var pogingen = 0;
    while (pogingen < 60) {
      pogingen++;
      var r = leeg();
      var gelukt = true;
      WOORDEN.forEach(function (w) {
        var gezet = false;
        for (var p = 0; p < 200 && !gezet; p++) {
          var dir = Math.floor(Math.random() * 4);
          var dr = [0, 1, 1, -1][dir], dc = [1, 0, 1, 1][dir];
          var rij = Math.floor(Math.random() * N), kol = Math.floor(Math.random() * N);
          var er = rij + dr * (w.length - 1), ek = kol + dc * (w.length - 1);
          if (er < 0 || ek < 0 || er >= N || ek >= N) continue;
          var past = true;
          for (var i = 0; i < w.length; i++) {
            var c = r[(rij + dr * i) * N + (kol + dc * i)];
            if (c && c !== w[i]) { past = false; break; }
          }
          if (!past) continue;
          for (var j = 0; j < w.length; j++) r[(rij + dr * j) * N + (kol + dc * j)] = w[j];
          gezet = true;
        }
        if (!gezet) gelukt = false;
      });
      if (gelukt) {
        var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        for (var k = 0; k < r.length; k++) if (!r[k]) r[k] = letters[Math.floor(Math.random() * 26)];
        return r;
      }
    }
    return rooster_fallback();
  }

  function rooster_fallback() {
    var tekst = "REGENFIETSBLOEMKASTMAANTAFEL" + "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var r = leeg();
    for (var i = 0; i < N * N; i++) r[i] = tekst[i % tekst.length];
    return r;
  }

  function vak(i) { var x = i % N, y = Math.floor(i / N); return { x: x * C + C / 2, y: y * C + C / 2 }; }

  function teken() {
    stift.fillStyle = "#fff"; stift.fillRect(0, 0, N * C, N * C);
    stift.strokeStyle = "#e6e8f0"; stift.lineWidth = 1;
    for (var i = 0; i <= N; i++) {
      stift.beginPath(); stift.moveTo(i * C, 0); stift.lineTo(i * C, N * C); stift.stroke();
      stift.beginPath(); stift.moveTo(0, i * C); stift.lineTo(N * C, i * C); stift.stroke();
    }
    keuze.forEach(function (i) {
      stift.fillStyle = "#dbeafe"; stift.fillRect((i % N) * C, Math.floor(i / N) * C, C, C);
    });
    gevonden.forEach(function (w) {
      w.cellen.forEach(function (i) {
        stift.fillStyle = "#bbf7d0"; stift.fillRect((i % N) * C, Math.floor(i / N) * C, C, C);
      });
    });
    stift.fillStyle = "#1b1f2a";
    stift.font = "bold 20px system-ui, sans-serif";
    stift.textAlign = "center"; stift.textBaseline = "middle";
    for (var j = 0; j < N * N; j++) {
      var v = vak(j);
      stift.fillText(rooster[j], v.x, v.y);
    }
    stift.textAlign = "start"; stift.textBaseline = "alphabetic";
    var lijst = document.getElementById("lijst-letterwoord");
    if (!lijst) {
      lijst = document.createElement("p");
      lijst.id = "lijst-letterwoord";
      lijst.className = "klad";
      doek.parentNode.insertBefore(lijst, doek.nextSibling);
    }
    lijst.textContent = "Te vinden: " + WOORDEN.join(", ");
  }

  function celUit(ev) {
    var r = doek.getBoundingClientRect();
    var x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
    var y = (ev.touches ? ev.touches[0].clientY : ev.clientY) - r.top;
    var kol = Math.floor(x / (r.width / N)), rij = Math.floor(y / (r.height / N));
    if (kol < 0 || rij < 0 || kol >= N || rij >= N) return -1;
    return rij * N + kol;
  }

  function kies(i) {
    if (gedaan || i < 0) return;
    var vorige = keuze[keuze.length - 1];
    if (vorige !== undefined) {
      var dr = Math.abs((i % N) - (vorige % N)), dc = Math.abs(Math.floor(i / N) - Math.floor(vorige / N));
      if (dr > 1 || dc > 1 || i === vorige) { keuze = [i]; teken(); return; }
    }
    keuze.push(i);
    keur();
    teken();
  }

  function keur() {
    var woord = keuze.map(function (i) { return rooster[i]; }).join("");
    var al = gevonden.map(function (w) { return w.woord; });
    var treffer = WOORDEN.filter(function (w) { return (w === woord || w === woord.split("").reverse().join("")) && al.indexOf(w) < 0; })[0];
    if (treffer) {
      gevonden.push({ woord: treffer, cellen: keuze.slice() });
      score += treffer.length * 10;
      keuze = [];
      Speelhal.bezig(score);
      if (gevonden.length === WOORDEN.length) eindig();
    }
  }

  function eindig() {
    gedaan = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: WOORDEN.length, gewonnen: true,
      detail: "alle woorden gevonden" });
  }

  doek.addEventListener("click", function (e) { kies(celUit(e)); });
  doek.addEventListener("mousemove", function (e) { if (e.buttons) kies(celUit(e)); });
  doek.addEventListener("touchmove", function (e) { e.preventDefault(); kies(celUit(e)); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === "Enter") { keur(); teken(); } if (e.key === "Escape") { keuze = []; teken(); } });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
