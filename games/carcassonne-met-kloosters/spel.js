// Carcassonne met kloosters: leg passende tegels; een omsloten tegel is een klooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7, KLEUR = ["#7bbf6a", "#d9c48a", "#c98b7a"];
  var bord, deck, huidig, score, klaar, begin, gelegd, maat = 56, kladKlooster = "";
  var doek = document.createElement("canvas"), stift;
  doek.width = doek.height = N * maat;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function maakDeck() {
    var d = [], i;
    for (i = 0; i < 8; i++) d.push([0, 0, 0, 0]);
    for (i = 0; i < 5; i++) d.push([1, 1, 1, 1]);
    for (i = 0; i < 5; i++) d.push([2, 2, 2, 2]);
    for (i = 0; i < 12; i++) d.push([0, 1, 2, 0].map(function () { return Math.floor(Math.random() * 3); }));
    for (i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = d[i]; d[i] = d[j]; d[j] = t; }
    return d;
  }
  function x(i) { return i % N; }
  function y(i) { return Math.floor(i / N); }
  function rand(i, richting) {
    var a = x(i), b = y(i), kaart = [[0, -1], [1, 0], [0, 1], [-1, 0]][richting];
    var nx = a + kaart[0], ny = b + kaart[1];
    return (nx >= 0 && nx < N && ny >= 0 && ny < N) ? ny * N + nx : -1;
  }
  function kanPlaatsen(i) {
    if (bord[i]) return false;
    if (!gelegd) return i === Math.floor(N * N / 2);
    var raak = false, ok = true;
    for (var r = 0; r < 4; r++) {
      var n = rand(i, r);
      if (n >= 0 && bord[n]) {
        raak = true;
        var eigenRand = huidig[r], hunRand = bord[n].e[(r + 2) % 4];
        if (eigenRand !== hunRand) ok = false;
      }
    }
    return raak && ok;
  }
  function bestaatPlek() { for (var i = 0; i < bord.length; i++) if (kanPlaatsen(i)) return true; return false; }
  function nieuweTegel() {
    var tel = 0;
    while (deck.length && !bestaatPlek()) { huidig = deck.pop(); tel++; }
  }

  function nieuw() {
    bord = new Array(N * N).fill(null); deck = maakDeck(); huidig = deck.pop();
    score = 0; klaar = false; begin = Date.now(); gelegd = 0;
    Speelhal.bezig(0);
    nieuweTegel(); teken();
  }
  function klik(i) {
    if (klaar || !kanPlaatsen(i)) return;
    var raak = 0;
    for (var r = 0; r < 4; r++) { var n = rand(i, r); if (n >= 0 && bord[n]) raak++; }
    bord[i] = { e: huidig }; gelegd++; score += 1 + raak;
    if (raak === 4) { score += 9; kladKlooster = "Klooster! +9"; } else kladKlooster = "";
    Speelhal.bezig(score);
    if (!deck.length) { huidig = null; }
    else { huidig = deck.pop(); }
    nieuweTegel(); teken();
    if (!huidig || !bestaatPlek()) {
      klaar = true;
      Speelhal.klaar({ score: score, gewonnen: true, tijdMs: Date.now() - begin, detail: gelegd + " tegels, " + score + " punten." });
    }
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    var i;
    for (i = 0; i < bord.length; i++) if (bord[i]) {
      var px = x(i) * maat, py = y(i) * maat, e = bord[i].e;
      stift.fillStyle = "#efe7d2"; stift.fillRect(px + 1, py + 1, maat - 2, maat - 2);
      stift.fillStyle = KLEUR[e[0]]; stift.fillRect(px + 4, py + 2, maat - 8, 7);
      stift.fillStyle = KLEUR[e[2]]; stift.fillRect(px + 4, py + maat - 9, maat - 8, 7);
      stift.fillStyle = KLEUR[e[3]]; stift.fillRect(px + 2, py + 4, 7, maat - 8);
      stift.fillStyle = KLEUR[e[1]]; stift.fillRect(px + maat - 9, py + 4, 7, maat - 8);
    }
    if (huidig) {
      for (i = 0; i < bord.length; i++) if (kanPlaatsen(i)) {
        stift.strokeStyle = "#2563eb"; stift.lineWidth = 3; stift.strokeRect(x(i) * maat + 2, y(i) * maat + 2, maat - 4, maat - 4);
      }
    }
    klad.textContent = "Score " + score + " met " + gelegd + " tegels. " + kladKlooster + " Blauwe vakken passen.";
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var cx = Math.floor((e.clientX - r.left) * doek.width / r.width / maat);
    var cy = Math.floor((e.clientY - r.top) * doek.height / r.height / maat);
    if (cx >= 0 && cx < N && cy >= 0 && cy < N) klik(cy * N + cx);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
