// Blokjes stapelen: Laat de blokken precies op elkaar vallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 540, STAP = 24, DOEL = 15;
  var doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  doek.style.cssText = "width:100%;max-width:360px;touch-action:none";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Tik of spatie om het blok te laten vallen. Precies op elkaar = smal doorbouwen.";
  vlak.appendChild(klad);
  var stapel, bezig, score, loop, klaar, snaar, richting, film;

  function nieuw() {
    stapel = [{ x: B / 2 - 120 / 2, b: 120 }];
    bezig = { x: 0, b: 120, vx: 0 };
    score = 0; klaar = false; film = 0;
    richting = 1;
    bezig.x = 0; bezig.vx = 2.1;
    Speelhal.bezig(0); teken();
    clearInterval(loop);
    loop = setInterval(stap, 1000 / 60);
  }

  function cam() { return Math.max(0, stapel.length * STAP - (H - 120)); }

  function stap() {
    if (klaar) return;
    bezig.x += bezig.vx * richting;
    if (bezig.x < 0) { bezig.x = 0; richting = 1; }
    if (bezig.x + bezig.b > B) { bezig.x = B - bezig.b; richting = -1; }
    film++;
    teken();
  }

  function val() {
    if (klaar) return;
    var top = stapel[stapel.length - 1];
    var lo = Math.max(bezig.x, top.x);
    var hi = Math.min(bezig.x + bezig.b, top.x + top.b);
    var overlap = hi - lo;
    if (overlap <= 2) return einde(false);
    stapel.push({ x: lo, b: overlap });
    score += 10; Speelhal.bezig(score);
    if (stapel.length >= DOEL) return einde(true);
    bezig = { x: 0, b: overlap, vx: bezig.vx + (false ? 0.22 : 0.12) };
    klad.textContent = "Hoogte " + (stapel.length - 1) + " van " + (DOEL - 1) + ".";
  }

  function einde(gewonnen) {
    klaar = true; clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: !!gewonnen, detail: "hoogte " + (stapel.length - 1) });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    var c = cam();
    stapel.forEach(function (s, i) {
      var y = H - 20 - (i + 1) * STAP - c;
      stift.fillStyle = "#2563eb"; stift.beginPath();
      stift.roundRect ? stift.roundRect(s.x, y, s.b, STAP - 2, 4) : stift.rect(s.x, y, s.b, STAP - 2);
      stift.fill();
      if (false) { stift.fillStyle = "#9db7ff"; stift.fillRect(s.x + s.b / 2 - 2, y + 4, 4, STAP - 10); }
    });
    var my = H - 20 - (stapel.length + 1) * STAP - c;
    stift.fillStyle = "#f7c948"; stift.beginPath();
    stift.roundRect ? stift.roundRect(bezig.x, my, bezig.b, STAP - 2, 4) : stift.rect(bezig.x, my, bezig.b, STAP - 2);
    stift.fill();
    stift.strokeStyle = "#c9ceda"; stift.beginPath(); stift.moveTo(0, H - 20 - c); stift.lineTo(B, H - 20 - c); stift.stroke();
    stift.fillStyle = "#6b7280"; stift.font = "600 14px system-ui";
    stift.fillText("Hoogte " + (stapel.length - 1) + "  score " + score, 12, 22);
  }

  document.addEventListener("keydown", function (e) { if (e.key === " ") val(); });
  doek.addEventListener("mousedown", val);
  doek.addEventListener("touchstart", function (e) { e.preventDefault(); val(); }, { passive: false });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
