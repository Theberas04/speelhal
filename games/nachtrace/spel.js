// Nachtrace: rijd door de nacht over drie rijstroken en ontwijk het verkeer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var rijstrook = 1, autoX, autoY = H - 90, autoB = 46, autoH = 74;
  var verkeer, score, klaar, beginTijd, doel = 30, gen = 0, laatste = 0, teller = 0, weg = 0;
  var rij = function (i) { return B / 3 * (i + 0.5); };

  function nieuw() {
    rijstrook = 1; autoX = rij(1);
    verkeer = []; score = 0; teller = 0; weg = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); start();
  }

  function wagen() {
    var baan = Math.floor(Math.random() * 3), kleuren = ["#e05252", "#f0b429", "#5b8def", "#7bd389"];
    verkeer.push({ x: rij(baan), y: -autoH, b: autoB, h: autoH, v: 150 + Math.random() * 90,
      kleur: kleuren[Math.floor(Math.random() * kleuren.length)] });
  }

  function stap(dt) {
    weg += 320 * dt;
    score += dt; Speelhal.bezig(Math.floor(score));
    if (score >= doel) return stop("de nacht doorgereden");
    teller -= dt;
    if (teller <= 0) { wagen(); teller = 0.85 - Math.min(0.5, score * 0.012); }
    for (var i = verkeer.length - 1; i >= 0; i--) {
      var w = verkeer[i]; w.y += w.v * dt;
      if (w.y > H) { verkeer.splice(i, 1); continue; }
      if (Math.abs(w.x - autoX) < (autoB + w.b) / 2 - 6 && Math.abs(w.y - autoY) < (autoH + w.h) / 2 - 8)
        return stop("tegen een auto gebotst");
    }
  }

  function auto(x, y, b, h, kleur, remlicht) {
    ctx.fillStyle = kleur;
    ctx.beginPath();
    ctx.roundRect(x - b / 2, y - h / 2, b, h, 8); ctx.fill();
    ctx.fillStyle = "#101327";
    ctx.beginPath(); ctx.roundRect(x - b / 2 + 7, y - h / 2 + 12, b - 14, h * 0.42, 5); ctx.fill();
    ctx.fillStyle = remlicht ? "#ff5555" : "#ffe9a8";
    ctx.fillRect(x - b / 2 + 5, y + h / 2 - 8, 8, 5);
    ctx.fillRect(x + b / 2 - 13, y + h / 2 - 8, 8, 5);
  }

  function teken() {
    ctx.fillStyle = "#0c1220"; ctx.fillRect(0, 0, B, H);
    ctx.strokeStyle = "#cfd6e6"; ctx.lineWidth = 3; ctx.setLineDash([22, 20]);
    ctx.lineDashOffset = -weg % 42;
    for (var i = 1; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(B / 3 * i, 0); ctx.lineTo(B / 3 * i, H); ctx.stroke();
    }
    ctx.setLineDash([]);
    verkeer.forEach(function (w) { auto(w.x, w.y, w.b, w.h, w.kleur, false); });
    auto(autoX, autoY, autoB, autoH, "#2f80ed", true);
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText(Math.floor(score) + " / " + doel, B / 2, 30);
  }

  function stop(reden) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: Math.floor(score), tijdMs: Date.now() - beginTijd,
      gewonnen: score >= doel, detail: reden });
  }

  function start() {
    laatste = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      stap(dt); teken();
      requestAnimationFrame(lus);
    });
  }

  function stuur(kant) {
    if (klaar) return;
    rijstrook = Math.max(0, Math.min(2, rijstrook + kant));
    autoX = rij(rijstrook);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") stuur(-1);
    if (e.key === "ArrowRight") stuur(1);
  });
  var begin = null;
  doek.addEventListener("pointerdown", function (e) { begin = e.clientX; });
  doek.addEventListener("pointerup", function (e) {
    if (begin === null) return;
    if (e.clientX - begin > 18) stuur(1); else if (begin - e.clientX > 18) stuur(-1);
    begin = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
