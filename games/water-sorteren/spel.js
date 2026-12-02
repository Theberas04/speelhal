// Water sorteren: giet water over tot elke buis één kleur heeft.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["#e23b3b", "#2f6ed4", "#4caf50", "#f4a51c"];
  var CAP = 4, B = 420, H = 340;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik een buis aan om te kiezen en tik daarna een andere om over te gieten.";
  vlak.appendChild(klad);

  var buizen, gekozen, zetten, klaar, raf = 0, laatste = 0;

  function nieuw() {
    buizen = [];
    for (var i = 0; i < 4; i++) { var t = []; for (var j = 0; j < CAP; j++) t.push(i); buizen.push(t); }
    buizen.push([]); buizen.push([]);
    for (var k = 0; k < 60; k++) { var a = Math.floor(Math.random() * buizen.length), b = Math.floor(Math.random() * buizen.length); if (a !== b) giet(a, b, true); }
    gekozen = -1; zetten = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function giet(a, b, stil) {
    var van = buizen[a], naar = buizen[b];
    if (!van.length || naar.length >= CAP) return false;
    var kleur = van[van.length - 1];
    if (naar.length && naar[naar.length - 1] !== kleur) return false;
    var n = 0;
    while (van.length && van[van.length - 1] === kleur && naar.length + n < CAP) { van.pop(); n++; }
    for (var i = 0; i < n; i++) naar.push(kleur);
    if (!stil) { zetten++; Speelhal.bezig(Math.max(0, 400 - zetten * 4)); }
    return n > 0;
  }
  function opgelost() {
    return buizen.every(function (b) { return b.length === 0 || (b.length === CAP && b.every(function (c) { return c === b[0]; })); });
  }

  function loop(ts) { if (klaar) return; laatste = ts; teken(); raf = requestAnimationFrame(loop); }

  function teken() {
    stift.fillStyle = "#eef3fb"; stift.fillRect(0, 0, B, H);
    var breed = 44, hoog = 150, gapX = 60, startX = 40, startY = 70;
    buizen.forEach(function (b, i) {
      var x = startX + i * gapX;
      stift.strokeStyle = i === gekozen ? "#111" : "#b9c6da"; stift.lineWidth = i === gekozen ? 4 : 2;
      stift.strokeRect(x, startY, breed, hoog);
      for (var s = 0; s < b.length; s++) {
        stift.fillStyle = KLEUREN[b[s]];
        stift.fillRect(x + 2, startY + hoog - (s + 1) * (hoog / CAP) + 2, breed - 4, hoog / CAP - 2);
      }
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Zetten " + zetten, 40, 40);
    stift.font = "14px system-ui, sans-serif";
    stift.fillText("Elke buis één kleur is gewonnen.", 40, H - 20);
  }

  doek.addEventListener("pointerdown", function (e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * B / r.width;
    var i = Math.round((x - 40 - 22) / 60);
    if (i < 0 || i >= buizen.length) return;
    if (gekozen === -1) { if (buizen[i].length) gekozen = i; }
    else if (gekozen === i) gekozen = -1;
    else { giet(gekozen, i); gekozen = -1; if (opgelost()) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: Math.max(0, 400 - zetten * 4), zetten: zetten, gewonnen: true, detail: "gesorteerd in " + zetten + " zetten" }); } }
    teken();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
