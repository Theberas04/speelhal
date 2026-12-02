// Torenstapel: stapel de blokken op het juiste moment.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 560;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik of druk op de spatie om het blok te laten vallen. Zorg dat het op de toren landt.";
  vlak.appendChild(klad);

  var toren, blok, richting, score, klaar, raf = 0, laatste = 0;

  function nieuw() {
    toren = [{ x: 120, w: 120 }];
    score = 0; klaar = false; laatste = 0;
    nieuwBlok();
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function nieuwBlok() {
    blok = { x: 30 + Math.random() * (B - 130), w: 120, y: -20, valt: false };
    richting = Math.random() < 0.5 ? 1 : -1;
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    if (!blok.valt) {
      blok.x += richting * 2.6 * dt;
      if (blok.x < 10) { blok.x = 10; richting = 1; }
      if (blok.x + blok.w > B - 10) { blok.x = B - 10 - blok.w; richting = -1; }
    } else {
      blok.y += 9 * dt;
      var top = H - 40 - toren.length * 26;
      if (blok.y >= top) { blok.y = top; land(); }
    }
  }

  function land() {
    var vorige = toren[toren.length - 1];
    var links = Math.max(blok.x, vorige.x);
    var rechts = Math.min(blok.x + blok.w, vorige.x + vorige.w);
    var breed = rechts - links;
    if (breed <= 4) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "toren van " + score + " blokken" }); }
    toren.push({ x: links, w: breed });
    score++; Speelhal.bezig(score);
    if (score >= 30) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: true, detail: "hoge toren van 30 blokken" }); }
    nieuwBlok();
  }

  function teken() {
    stift.fillStyle = "#eaf0ff"; stift.fillRect(0, 0, B, H);
    toren.forEach(function (t, i) {
      var y = H - 40 - (i + 1) * 26;
      stift.fillStyle = "hsl(" + (200 + i * 12) + ", 55%, " + (55 - (i % 3) * 6) + "%)";
      stift.fillRect(t.x, y, t.w, 24);
      stift.strokeStyle = "#ffffff"; stift.strokeRect(t.x, y, t.w, 24);
    });
    if (blok) {
      stift.fillStyle = "hsl(" + (200 + toren.length * 12) + ", 55%, 55%)";
      stift.fillRect(blok.x, blok.y, blok.w, 24);
      stift.strokeStyle = "#334"; stift.strokeRect(blok.x, blok.y, blok.w, 24);
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Blokken " + score, 14, 30);
  }

  function laat() {
    if (klaar || blok.valt) return;
    blok.valt = true;
  }
  document.addEventListener("keydown", function (e) { if (e.key === " ") laat(); });
  doek.addEventListener("pointerdown", laat);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
