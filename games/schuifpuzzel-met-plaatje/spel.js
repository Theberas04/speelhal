
// Schuifpuzzel met plaatje: de tegels vormen samen een tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, TOT = N * N, DEEL = 80;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * DEEL;
  var stift = doek.getContext("2d");
  var plaat = document.createElement("canvas");
  plaat.width = plaat.height = N * DEEL;
  var pstift = plaat.getContext("2d");
  var bord, zetten, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(doek);

  function maakPlaat() {
    var g = pstift.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, "#8fc0ff"); g.addColorStop(1, "#dceaff");
    pstift.fillStyle = g; pstift.fillRect(0, 0, 240, 240);
    pstift.fillStyle = "#ffd23b";
    pstift.beginPath(); pstift.arc(180, 50, 28, 0, Math.PI * 2); pstift.fill();
    pstift.fillStyle = "#6a8f6a"; pstift.beginPath();
    pstift.moveTo(0, 200); pstift.lineTo(80, 110); pstift.lineTo(160, 200); pstift.closePath(); pstift.fill();
    pstift.fillStyle = "#4f7350"; pstift.beginPath();
    pstift.moveTo(120, 200); pstift.lineTo(190, 120); pstift.lineTo(260, 200); pstift.closePath(); pstift.fill();
    pstift.fillStyle = "#3bb56b"; pstift.fillRect(0, 200, 240, 40);
  }

  function opgelost() {
    for (var i = 0; i < TOT - 1; i++) if (bord[i] !== i + 1) return false;
    return bord[TOT - 1] === 0;
  }
  function buur(leeg, i) {
    var lx = leeg % N, ly = Math.floor(leeg / N), ix = i % N, iy = Math.floor(i / N);
    return Math.abs(lx - ix) + Math.abs(ly - iy) === 1;
  }

  function nieuw() {
    maakPlaat();
    bord = [];
    for (var i = 0; i < TOT - 1; i++) bord.push(i + 1);
    bord.push(0);
    var leeg = TOT - 1;
    for (var m = 0; m < 80; m++) {
      var opties = [];
      for (var j = 0; j < TOT; j++) if (buur(leeg, j)) opties.push(j);
      var kies = opties[Math.floor(Math.random() * opties.length)];
      bord[leeg] = bord[kies]; bord[kies] = 0; leeg = kies;
    }
    zetten = 0; klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaarVlag) return;
    var leeg = bord.indexOf(0);
    if (!buur(leeg, i)) return;
    bord[leeg] = bord[i]; bord[i] = 0;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (opgelost()) {
      klaarVlag = true;
      Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: "plaatje compleet in " + zetten + " zetten" });
    }
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 240, 240);
    for (var i = 0; i < TOT; i++) {
      var cx = (i % N) * DEEL, cy = Math.floor(i / N) * DEEL;
      if (bord[i] === 0) {
        stift.fillStyle = "#d7deee"; stift.fillRect(cx, cy, DEEL, DEEL);
      } else {
        var p = bord[i] - 1;
        stift.drawImage(plaat, (p % N) * DEEL, Math.floor(p / N) * DEEL, DEEL, DEEL, cx, cy, DEEL, DEEL);
      }
      stift.strokeStyle = "#fff"; stift.lineWidth = 2; stift.strokeRect(cx, cy, DEEL, DEEL); stift.lineWidth = 1;
    }
    klad.textContent = "Klik een tegel naast het lege vak. Zetten: " + zetten;
  }

  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) / (r.width / N));
    var y = Math.floor((e.clientY - r.top) / (r.height / N));
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    klik(y * N + x);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
