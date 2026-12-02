// Astronaut in het ruimtestation: Repareer alles op tijd.
// Klik of tik het gemarkeerde doelwit zo vaak als nodig.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 320;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");

  var KLEUR = "#38bdf8";
  var VORM = "vierkant";           // "rond" of "vierkant"
  var AANTAL = 5;
  var RONDES = 8;
  var BEWEEGT = 1;       // 1 = de doelwitten bewegen
  var TIJD = 0;             // seconden; 0 = geen tijdslimiet

  var kandidaten, doelwit, ronde, score, zetten, klaar, raf = 0, laatste = 0, startTijd = 0, eindeTijd = 0;

  function nieuw() {
    ronde = 0; score = 0; zetten = 0; klaar = false; laatste = 0;
    startTijd = performance.now();
    eindeTijd = TIJD > 0 ? startTijd + TIJD * 1000 : 0;
    plaats();
    Speelhal.bezig(0);
    teken();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function plaats() {
    kandidaten = [];
    for (var i = 0; i < AANTAL; i++) {
      kandidaten.push({
        x: 50 + Math.random() * (B - 100),
        y: 50 + Math.random() * (H - 130),
        r: 24,
        dx: BEWEEGT ? (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.7) : 0,
        dy: BEWEEGT ? (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.7) : 0
      });
    }
    doelwit = Math.floor(Math.random() * AANTAL);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67;
    laatste = ts;
    for (var i = 0; i < kandidaten.length; i++) {
      var k = kandidaten[i];
      k.x += k.dx * dt; k.y += k.dy * dt;
      if (k.x < k.r) { k.x = k.r; k.dx *= -1; }
      if (k.x > B - k.r) { k.x = B - k.r; k.dx *= -1; }
      if (k.y < k.r) { k.y = k.r; k.dy *= -1; }
      if (k.y > H - k.r - 22) { k.y = H - k.r - 22; k.dy *= -1; }
    }
    if (eindeTijd && performance.now() > eindeTijd) { einde(ronde > 0); return; }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    for (var i = 0; i < kandidaten.length; i++) {
      var k = kandidaten[i];
      stift.fillStyle = (i === doelwit) ? KLEUR : "#334155";
      if (VORM === "vierkant") stift.fillRect(k.x - k.r, k.y - k.r, k.r * 2, k.r * 2);
      else { stift.beginPath(); stift.arc(k.x, k.y, k.r, 0, Math.PI * 2); stift.fill(); }
    }
    stift.fillStyle = "#94a3b8";
    stift.font = "14px system-ui, sans-serif";
    if (TIJD > 0) {
      var over = Math.max(0, Math.ceil((eindeTijd - performance.now()) / 1000));
      stift.fillText("Nog " + over + " s   Geraakt: " + ronde + "   Score " + score, 12, H - 8);
    } else {
      stift.fillText("Gevonden: " + ronde + " van " + RONDES + "   Score " + score, 12, H - 8);
    }
  }

  function klik(e) {
    if (klaar) return;
    var q = punt(e);
    zetten++;
    for (var i = 0; i < kandidaten.length; i++) {
      var k = kandidaten[i];
      var dx = q.x - k.x, dy = q.y - k.y;
      if (dx * dx + dy * dy <= (k.r + 8) * (k.r + 8)) {
        if (i === doelwit) {
          score += 10; ronde++; Speelhal.bezig(score);
          if (TIJD === 0 && ronde >= RONDES) { einde(true); return; }
          plaats();
        } else {
          score = Math.max(0, score - 3); Speelhal.bezig(score);
        }
        return;
      }
    }
  }

  function einde(gewonnen) {
    klaar = true;
    cancelAnimationFrame(raf);
    Speelhal.klaar({ score: score, tijdMs: Math.round(performance.now() - startTijd), zetten: zetten, gewonnen: gewonnen, detail: ronde + " keer geraakt" });
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height };
  }
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); klik(e); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
