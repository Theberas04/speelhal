// Bliksemontwijker: Wijk uit voor de bliksem.
// Beweeg met de pijltjes of WASD en blijf uit de buurt van de vallende dingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");

  var DOELTIJD = 30;         // seconden overleven om te winnen
  var SOORT = "punten";             // "tijd" of "punten"
  var KLEUR_SPELER = "#22d3ee";
  var KLEUR_VIJAND = "#facc15";
  var TEKEN_VIJAND = "bliksem"; // "bliksem" of "blok"
  var SPELER_MS = 5.0;        // beweging per stap
  var HUD = "Punten";
  var DETAIL_WIN = "uitgeweken";
  var DETAIL_VERLIES = "geraakt door de bliksem";

  var speler, vijanden, score, zetten, klaar, raf = 0, laatste = 0, startTijd = 0, teller = 0;
  var toetsen = {};
  var sleep = { actief: false, x: 0, y: 0 };

  function nieuw() {
    speler = { x: B / 2 - 12, y: H - 46, b: 24, h: 24 };
    vijanden = [];
    score = 0; zetten = 0; klaar = false; laatste = 0; teller = 0;
    startTijd = performance.now();
    Speelhal.bezig(0);
    teken();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67;
    laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function spawn() {
    var vaart = 1 + Math.floor(score / 400) * 0.25;
    var x = 16 + Math.random() * (B - 52);
    vijanden.push({ x: x, y: -30, w: 22 + Math.random() * 10, h: 22, snelheid: (1.6 + Math.random() * 1.2) * vaart });
  }

  function stap(dt) {
    var s = SPELER_MS * dt;
    if (toetsen["arrowleft"] || toetsen["a"]) speler.x -= s;
    if (toetsen["arrowright"] || toetsen["d"]) speler.x += s;
    if (toetsen["arrowup"] || toetsen["w"]) speler.y -= s;
    if (toetsen["arrowdown"] || toetsen["s"]) speler.y += s;
    if (sleep.actief) {
      var doeltx = sleep.x - speler.b / 2, doelty = sleep.y - speler.h / 2;
      speler.x += Math.max(-s, Math.min(s, doeltx - speler.x));
      speler.y += Math.max(-s, Math.min(s, doelty - speler.y));
    }
    speler.x = Math.max(0, Math.min(B - speler.b, speler.x));
    speler.y = Math.max(0, Math.min(H - speler.h, speler.y));

    teller += dt;
    if (teller > Math.max(14, 40 - Math.floor(score / 60))) { teller = 0; spawn(); }

    var verstreken = (performance.now() - startTijd) / 1000;
    if (SOORT === "punten") score = Math.floor((performance.now() - startTijd) / 100);
    else score = Math.floor(verstreken);

    for (var i = 0; i < vijanden.length; i++) {
      var v = vijanden[i];
      v.y += v.snelheid * dt;
      if (speler.x < v.x + v.w && speler.x + speler.b > v.x && speler.y < v.y + v.h && speler.y + speler.h > v.y) {
        einde(false);
        return;
      }
    }
    vijanden = vijanden.filter(function (v) { return v.y < H + 40; });
    Speelhal.bezig(score);
    if (DOELTIJD && verstreken >= DOELTIJD) einde(true);
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = KLEUR_SPELER;
    stift.beginPath();
    stift.moveTo(speler.x + speler.b / 2, speler.y);
    stift.lineTo(speler.x + speler.b, speler.y + speler.h);
    stift.lineTo(speler.x, speler.y + speler.h);
    stift.closePath(); stift.fill();
    for (var i = 0; i < vijanden.length; i++) tekenVijand(vijanden[i]);
    stift.fillStyle = "#94a3b8";
    stift.font = "14px system-ui, sans-serif";
    stift.fillText(HUD + ": " + score, 12, 22);
  }

  function tekenVijand(v) {
    stift.fillStyle = KLEUR_VIJAND;
    if (TEKEN_VIJAND === "bliksem") {
      stift.beginPath();
      stift.moveTo(v.x + v.w / 2, v.y);
      stift.lineTo(v.x, v.y + v.h);
      stift.lineTo(v.x + v.w * 0.55, v.y + v.h * 0.6);
      stift.lineTo(v.x + v.w * 0.3, v.y + v.h);
      stift.lineTo(v.x + v.w, v.y + v.h * 0.45);
      stift.lineTo(v.x + v.w * 0.5, v.y + v.h * 0.5);
      stift.closePath(); stift.fill();
    } else {
      stift.fillRect(v.x, v.y, v.w, v.h);
    }
  }

  function einde(gewonnen) {
    klaar = true;
    cancelAnimationFrame(raf);
    Speelhal.klaar({ score: score, tijdMs: Math.round(performance.now() - startTijd), zetten: zetten, gewonnen: gewonnen, detail: gewonnen ? DETAIL_WIN : DETAIL_VERLIES });
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function punt(e) {
    var r = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height };
  }
  doek.addEventListener("pointerdown", function (e) { var q = punt(e); sleep.actief = true; sleep.x = q.x; sleep.y = q.y; e.preventDefault(); });
  doek.addEventListener("pointermove", function (e) { if (!sleep.actief) return; var q = punt(e); sleep.x = q.x; sleep.y = q.y; });
  doek.addEventListener("pointerup", function () { sleep.actief = false; });
  doek.addEventListener("pointercancel", function () { sleep.actief = false; });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
