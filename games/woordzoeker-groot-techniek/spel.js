// Woordzoeker groot: techniek: zoek de woorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var N = 16, WOORDEN = ["server", "zaag", "radar", "stroom", "computer", "batterij", "internet", "sonar"], GEHEIM = "geheim", geheim = false;
  var rooster, gevonden, start = -1, klaar = false, beginTijd = 0;
  var bonus = 0, geheimLetters = [];
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik eerst de eerste letter en dan de laatste letter van een woord.";
  var lijst = document.createElement("p");
  lijst.className = "klein";
  var roosterEl = document.createElement("div");
  roosterEl.className = "grid";
  roosterEl.style.cssText = "grid-template-columns:repeat(16,30px);gap:3px;justify-content:center;margin:12px 0;touch-action:manipulation;";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(lijst); vlak.appendChild(roosterEl); vlak.appendChild(melding);

  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    klaar = false; beginTijd = Date.now(); start = -1; gevonden = []; bonus = 0; geheimLetters = [];
    var richtingen = [[0, 1], [1, 0], [1, 1], [1, -1], [0, -1], [-1, 0], [-1, -1], [-1, 1]];
    rooster = []; var i;
    for (i = 0; i < N * N; i++) rooster.push("");
    var geplaatst = [];
    schud(WOORDEN).forEach(function (w) {
      var ok = false, p = 0;
      while (!ok && p++ < 300) {
        var dv = richtingen[Math.floor(Math.random() * richtingen.length)];
        var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
        var er = r + (w.length - 1) * dv[0], ec = c + (w.length - 1) * dv[1];
        if (er < 0 || ec < 0 || er >= N || ec >= N) continue;
        var kan = true;
        for (var k = 0; k < w.length; k++) { var cur = rooster[(r + k * dv[0]) * N + (c + k * dv[1])]; if (cur && cur !== w[k]) { kan = false; break; } }
        if (!kan) continue;
        for (var k2 = 0; k2 < w.length; k2++) rooster[(r + k2 * dv[0]) * N + (c + k2 * dv[1])] = w[k2];
        geplaatst.push(w); ok = true;
      }
    });
    WOORDEN = geplaatst;
    var abc = "abcdefghijklmnopqrstuvwxyz";
    for (i = 0; i < N * N; i++) if (!rooster[i]) rooster[i] = abc[Math.floor(Math.random() * 26)];
    if (geheim) for (i = 0; i < GEHEIM.length; i++) geheimLetters.push(false);
    lijst.textContent = "Te zoeken: " + geplaatst.join(", ");
    Speelhal.bezig(0);
    teken();
  }
  function teken() {
    roosterEl.innerHTML = "";
    var open = {};
    gevonden.forEach(function (w) { w.cellen.forEach(function (i) { open[i] = true; }); });
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = rooster[i].toUpperCase();
      b.style.cssText = "width:30px;height:30px;font-size:0.85rem;padding:0;border-radius:6px;";
      if (open[i]) b.style.background = "#bbf7d0";
      if (start === i) b.style.outline = "3px solid #2563eb";
      (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
      roosterEl.appendChild(b);
    }
  }
  function lijn(a, b) {
    var ax = a % N, ay = Math.floor(a / N), bx = b % N, by = Math.floor(b / N);
    var dx = bx - ax, dy = by - ay;
    if (dx === 0 && dy === 0) return null;
    if (!(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) return null;
    var sx = Math.sign(dx), sy = Math.sign(dy), n = Math.max(Math.abs(dx), Math.abs(dy)), uit = [];
    for (var k = 0; k <= n; k++) uit.push((ay + k * sy) * N + (ax + k * sx));
    return uit;
  }
  function klik(i) {
    if (klaar) return;
    if (start < 0) { start = i; teken(); return; }
    var cellen = lijn(start, i);
    start = -1;
    if (!cellen) { teken(); return; }
    var tekst = cellen.map(function (x) { return rooster[x]; }).join("");
    var omgekeerd = tekst.split("").reverse().join("");
    var doel = null;
    for (var k = 0; k < WOORDEN.length; k++) {
      if (tekst === WOORDEN[k] || omgekeerd === WOORDEN[k]) {
        var al = gevonden.some(function (g) { return g.woord === WOORDEN[k]; });
        if (!al) { doel = WOORDEN[k]; break; }
      }
    }
    if (doel) { gevonden.push({ woord: doel, cellen: cellen }); bonus++; Speelhal.bezig(gevonden.length); melding.style.color = "#0f9d58"; melding.textContent = "Gevonden: " + doel; Speak(doel); }
    else { melding.style.color = "#c0272d"; melding.textContent = "Dat is geen woord uit de lijst."; }
    teken();
    if (gevonden.length >= WOORDEN.length) {
      klaar = true; var ms = Date.now() - beginTijd;
      var det = "alle " + WOORDEN.length + " woorden gevonden";
      if (geheim) det += "; geheim woord: " + GEHEIM;
      Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: WOORDEN.length, gewonnen: true, detail: det });
    }
  }
  function Speak(w) {
    if (!geheim) return;
    for (var i = 0; i < GEHEIM.length && i < geheimLetters.length; i++) {
      if (!geheimLetters[i]) { geheimLetters[i] = true; break; }
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
