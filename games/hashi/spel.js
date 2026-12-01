// Hashi: verbind de eilanden met bruggen zó dat elk eiland het juiste aantal heeft.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ISL = [
    { x: 0, y: 0, n: 2 }, { x: 2, y: 0, n: 3 }, { x: 4, y: 0, n: 2 },
    { x: 0, y: 2, n: 3 }, { x: 2, y: 2, n: 4 }, { x: 4, y: 2, n: 3 },
    { x: 0, y: 4, n: 2 }, { x: 2, y: 4, n: 3 }, { x: 4, y: 4, n: 2 }
  ];
  var CEL = 90, RAND = 55;
  var doek = document.createElement("canvas");
  doek.width = doek.height = CEL * 4 + RAND * 2;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var brug, selectie, klaar;

  function px(p) { return RAND + p * CEL; }
  function sleutel(i, j) { return Math.min(i, j) + "-" + Math.max(i, j); }

  function tussenVrij(i, j) {
    var a = ISL[i], b = ISL[j];
    if (a.x !== b.x && a.y !== b.y) return false;
    for (var k = 0; k < ISL.length; k++) {
      if (k === i || k === j) continue;
      var p = ISL[k];
      if (a.x === b.x && p.x === a.x && p.y > Math.min(a.y, b.y) && p.y < Math.max(a.y, b.y)) return false;
      if (a.y === b.y && p.y === a.y && p.x > Math.min(a.x, b.x) && p.x < Math.max(a.x, b.x)) return false;
    }
    return true;
  }

  function graad(i) {
    var som = 0;
    for (var j = 0; j < ISL.length; j++) if (j !== i) som += brug[sleutel(i, j)] || 0;
    return som;
  }

  function klik(i) {
    if (klaar) return;
    if (selectie === -1) { selectie = i; }
    else if (selectie === i) { selectie = -1; }
    else if (tussenVrij(selectie, i)) {
      var s = sleutel(selectie, i);
      brug[s] = ((brug[s] || 0) + 1) % 3;
      selectie = -1;
      controleer();
    } else selectie = i;
    teken();
  }

  function verbonden() {
    var gezien = {}, rij = [0]; gezien[0] = true; var stappen = 0;
    while (rij.length && stappen++ < 100) {
      var i = rij.shift();
      for (var j = 0; j < ISL.length; j++) {
        if (j !== i && !gezien[j] && (brug[sleutel(i, j)] || 0) > 0) { gezien[j] = true; rij.push(j); }
      }
    }
    return Object.keys(gezien).length === ISL.length;
  }

  function controleer() {
    for (var i = 0; i < ISL.length; i++) if (graad(i) !== ISL[i].n) return;
    if (!verbonden()) { meld.textContent = "Alle aantallen kloppen, maar de bruggen hangen nog niet aan elkaar."; return; }
    klaar = true;
    meld.textContent = "Alle eilanden zijn verbonden!";
    Speelhal.klaar({ score: 0, gewonnen: true, detail: "hashi opgelost" });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < ISL.length; i++) for (var j = i + 1; j < ISL.length; j++) {
      var g = brug[sleutel(i, j)] || 0;
      if (!g) continue;
      var a = ISL[i], b = ISL[j];
      var x1 = px(a.x), y1 = px(a.y), x2 = px(b.x), y2 = px(b.y);
      stift.strokeStyle = "#2563eb"; stift.lineWidth = 4;
      for (var k = 0; k < g; k++) {
        var off = g === 2 ? (k === 0 ? -5 : 5) : 0;
        stift.beginPath();
        if (y1 === y2) { stift.moveTo(x1 + 14, y1 + off); stift.lineTo(x2 - 14, y2 + off); }
        else { stift.moveTo(x1 + off, y1 + 14); stift.lineTo(x2 + off, y2 - 14); }
        stift.stroke();
      }
    }
    for (var m = 0; m < ISL.length; m++) {
      var x = px(ISL[m].x), y = px(ISL[m].y);
      stift.beginPath(); stift.arc(x, y, 20, 0, Math.PI * 2);
      stift.fillStyle = selectie === m ? "#fde68a" : (graad(m) === ISL[m].n ? "#dcf5e6" : "#ffffff");
      stift.fill(); stift.lineWidth = 3; stift.strokeStyle = "#1b1f2a"; stift.stroke();
      stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui"; stift.textAlign = "center"; stift.textBaseline = "middle";
      stift.fillText(String(ISL[m].n), x, y);
    }
  }

  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (doek.width / r.width), my = (e.clientY - r.top) * (doek.height / r.height);
    for (var i = 0; i < ISL.length; i++) {
      if ((mx - px(ISL[i].x)) * (mx - px(ISL[i].x)) + (my - px(ISL[i].y)) * (my - px(ISL[i].y)) <= 24 * 24) { klik(i); return; }
    }
  });

  function nieuw() {
    brug = {}; selectie = -1; klaar = false;
    meld.textContent = "Klik twee eilanden op één lijn: een keer is één brug, nog een keer is dubbel.";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
