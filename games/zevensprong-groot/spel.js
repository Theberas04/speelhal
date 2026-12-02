// Zevensprong groot: spring van 1 naar 8 naar 15 ... over aangrenzende vakjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, CEL = 62, STAP = 7, LENGTE = 12;
  var bord, cijfers, huidig, klaar, zetten, beginTijd;
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)"; rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var meld = document.createElement("p"); meld.className = "klad"; vlak.appendChild(meld);

  function nieuw() {
    cijfers = new Array(N * N).fill(0);
    // self-avoiding walk
    var huidigCel = Math.floor(Math.random() * N * N);
    var pad = [huidigCel];
    var gebruikt = {}; gebruikt[huidigCel] = true;
    var vast = 0;
    while (pad.length < LENGTE && vast++ < 500) {
      var x = huidigCel % N, y = Math.floor(huidigCel / N), opties = [];
      [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d) {
        var nx = x + d[0], ny = y + d[1];
        if (nx >= 0 && ny >= 0 && nx < N && ny < N && !gebruikt[ny * N + nx]) opties.push(ny * N + nx);
      });
      if (!opties.length) break;
      huidigCel = opties[Math.floor(Math.random() * opties.length)];
      gebruikt[huidigCel] = true;
      pad.push(huidigCel);
    }
    pad.forEach(function (cel, i) { cijfers[cel] = 1 + STAP * i; });
    for (var i = 0; i < N * N; i++) if (!cijfers[i]) cijfers[i] = 2 + STAP * (LENGTE + 1 + Math.floor(Math.random() * 12)) + Math.floor(Math.random() * 5);
    bord = pad;
    huidig = pad[0];
    zetten = 0; klaar = false; beginTijd = Date.now();
    meld.textContent = "Begin bij 1 en spring naar een aangrenzend vakje met een getal dat 7 hoger is.";
    Speelhal.bezig(0); teken();
  }
  function klik(i) {
    if (klaar) return;
    if (i === huidig) return;
    var x = i % N, y = Math.floor(i / N), hx = huidig % N, hy = Math.floor(huidig / N);
    var aangrenzend = Math.abs(x - hx) + Math.abs(y - hy) === 1;
    var goed = aangrenzend && cijfers[i] === cijfers[huidig] + STAP;
    if (!goed) { meld.textContent = "Alleen naar een aangrenzend vakje met +7."; return; }
    huidig = i;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (i === bord[bord.length - 1]) {
      klaar = true;
      meld.textContent = "Helemaal gesprongen! (" + zetten + " sprongen)";
      Speelhal.klaar({ score: Math.max(10, 200 - Math.floor(zetten / 2)), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " sprongen" });
    }
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button"); vak.type = "button"; vak.className = "knopje";
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-weight:700;font-size:1.1rem;" +
        (i === huidig ? "background:#c7d7ff;" : "background:#fff");
      vak.textContent = cijfers[i];
      (function (index) { vak.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(vak);
    }
  }
  window.spelOpnieuw = nieuw; nieuw();
})();