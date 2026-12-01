// Curling: schuif de steen in de ring
// Curling -- Schuif de steen in het doel.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, vegen.
// Curling hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 520;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var DOEL = { x: 180, y: 110 }, RINGEN = [70, 48, 26, 12], start = { x: 180, y: 470 };
  var steen = null, schoten, score, levend, raf, richting = null, slepen = false;
  function nieuw() {
    steen = null; slepen = false; richting = null; schoten = 5; score = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Sleep en laat los om de steen te schuiven. " + schoten + " stenen.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * 360 / r.width, y: (e.clientY - r.top) * 520 / r.height }; }
  doek.style.cursor = "crosshair";
  doek.addEventListener("mousedown", function (e) { if (schoten > 0 && !steen) { slepen = true; richting = punt(e); } });
  doek.addEventListener("mousemove", function (e) { if (slepen) richting = punt(e); });
  doek.addEventListener("mouseup", function () {
    if (!slepen) return; slepen = false; if (!richting) return;
    var dx = richting.x - start.x, dy = richting.y - start.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    var kracht = Math.min(d, 300) * 0.06;
    steen = { x: start.x, y: start.y, vx: dx / d * kracht, vy: dy / d * kracht };
    schoten--;
  });
  function stap() {
    if (!steen) return;
    steen.x += steen.vx; steen.y += steen.vy; steen.vx *= 0.972; steen.vy *= 0.972;
    if (Math.abs(steen.vx) + Math.abs(steen.vy) < 0.35) {
      var dx = steen.x - DOEL.x, dy = steen.y - DOEL.y, dist = Math.sqrt(dx * dx + dy * dy), ptn = 0;
      for (var i = 0; i < RINGEN.length; i++) if (dist <= RINGEN[i]) ptn = (i + 1) * 5;
      score += ptn; Speelhal.bezig(score);
      klad.textContent = ptn > 0 ? "In de ring: +" + ptn + " (totaal " + score + ")." : "Naast de ring.";
      steen = null;
      if (schoten <= 0) einde();
    }
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#eef7ff"; stift.fillRect(0, 0, 360, 520);
    var kleuren = ["#dfe9f5", "#c6d7ea", "#a9c1db", "#e0632b"];
    for (var i = 0; i < RINGEN.length; i++) {
      stift.fillStyle = kleuren[i]; stift.beginPath(); stift.arc(DOEL.x, DOEL.y, RINGEN[i], 0, 6.284); stift.fill();
    }
    stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(DOEL.x, DOEL.y, 6, 0, 6.284); stift.fill();
    if (steen) { stift.fillStyle = "#1b1f2a"; stift.beginPath(); stift.arc(steen.x, steen.y, 12, 0, 6.284); stift.fill(); stift.fillStyle = "#e03b3b"; stift.beginPath(); stift.arc(steen.x, steen.y, 5, 0, 6.284); stift.fill(); }
    if (slepen && richting) { stift.strokeStyle = "#0f9d58"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(start.x, start.y); stift.lineTo(richting.x, richting.y); stift.stroke(); }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   stenen " + schoten, 14, 506);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
