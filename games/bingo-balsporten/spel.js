// Bingo: tik het vakje met het woord uit balsporten dat omgeroepen wordt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["voetbal", "tennis", "basketbal", "volleybal", "handbal", "honkbal", "korfbal", "tafeltennis", "badminton", "squash", "golf", "bowling", "pingpong", "waterpolo", "cricket", "rugby", "hockey", "strafschop", "doelpunt", "keeper", "scheidsrechter", "racket", "bal", "net", "goal"];
  var N = 5;
  var kaart, mark, geroepen, score, goed, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 96px)";
  vlak.appendChild(rooster);
  var oproep = document.createElement("div");
  oproep.style.cssText = "font:800 1.6rem system-ui;color:#2563eb;min-height:2rem";
  vlak.appendChild(oproep);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    var pool = POOL.slice();
    kaart = [];
    for (var i = 0; i < N * N; i++) {
      if (!pool.length) pool = POOL.slice();
      var r = Math.floor(Math.random() * pool.length);
      kaart.push(pool.splice(r, 1)[0]);
    }
    mark = kaart.map(function () { return false; });
    score = 0; goed = 0; klaar = false;
    Speelhal.bezig(0);
    roep();
    teken();
  }
  function roep() {
    var vrij = [];
    for (var i = 0; i < kaart.length; i++) if (!mark[i]) vrij.push(kaart[i]);
    geroepen = vrij[Math.floor(Math.random() * vrij.length)];
    oproep.textContent = geroepen;
    klad.textContent = "Tik hetzelfde woord aan.";
  }
  function lijn() {
    for (var y = 0; y < N; y++) {
      var rij = true, kol = true;
      for (var x = 0; x < N; x++) {
        if (!mark[y * N + x]) rij = false;
        if (!mark[x * N + y]) kol = false;
      }
      if (rij || kol) return true;
    }
    var d1 = true, d2 = true;
    for (var i = 0; i < N; i++) {
      if (!mark[i * N + i]) d1 = false;
      if (!mark[i * N + (N - 1 - i)]) d2 = false;
    }
    return d1 || d2;
  }
  function klik(i) {
    if (klaar || mark[i]) return;
    if (kaart[i] === geroepen) {
      mark[i] = true; goed++; score += 10;
      Speelhal.bezig(score);
      if (lijn()) { einde(); return; }
      roep(); teken();
    } else {
      score = Math.max(0, score - 2);
      Speelhal.bezig(score);
      klad.textContent = "Dat is niet het omgeroepen woord.";
    }
  }
  function einde() {
    klaar = true;
    teken();
    klad.textContent = "Bingo! " + goed + " woorden.";
    Speelhal.klaar({ score: score + 100, zetten: goed, gewonnen: true, detail: "bingo na " + goed + " woorden" });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.cssText = "font-size:.95rem;min-height:48px";
      k.textContent = kaart[i];
      if (mark[i]) { k.style.background = "#e6f4ec"; k.style.color = "#0f9d58"; }
      k.addEventListener("click", function (ii) { return function () { klik(ii); }; }(i));
      rooster.appendChild(k);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();