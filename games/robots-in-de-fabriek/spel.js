// Robots in de fabriek: ontwijk de rondrijdende robots en bereik de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 13, R = 9, CEL = 42;
  var doek = document.createElement("canvas");
  doek.width = K * CEL; doek.height = R * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stap met de pijltjes naar de uitgang rechtsonder; raak geen robot.";
  vlak.appendChild(klad);

  var speler, robots, uit, klaar, begintijd, begonnen;
  function nieuw() {
    speler = { x: 1, y: 1 };
    uit = { x: K - 2, y: R - 2 };
    robots = [];
    for (var i = 0; i < 5; i++) {
      var ry = 1 + Math.floor(Math.random() * (R - 2));
      robots.push({ x: 3 + Math.floor(Math.random() * (K - 5)), y: ry, dx: Math.random() < 0.5 ? 1 : -1, dy: 0 });
    }
    klaar = false; begonnen = false; begintijd = 0;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    stift.fillStyle = "#e2e8f0"; stift.fillRect(0, 0, doek.width, doek.height);
    stift.strokeStyle = "#cbd5e1";
    for (var i = 0; i <= K; i++) { stift.beginPath(); stift.moveTo(i * CEL, 0); stift.lineTo(i * CEL, R * CEL); stift.stroke(); }
    for (var j = 0; j <= R; j++) { stift.beginPath(); stift.moveTo(0, j * CEL); stift.lineTo(K * CEL, j * CEL); stift.stroke(); }
    // uitgang
    stift.fillStyle = "#0f9d58";
    stift.fillRect(uit.x * CEL + 4, uit.y * CEL + 4, CEL - 8, CEL - 8);
    // robots
    robots.forEach(function (r) {
      stift.fillStyle = "#b91c1c";
      stift.fillRect(r.x * CEL + 7, r.y * CEL + 7, CEL - 14, CEL - 14);
      stift.fillStyle = "#fca5a5";
      stift.fillRect(r.x * CEL + 12, r.y * CEL + 12, 6, 6);
      stift.fillRect(r.x * CEL + 24, r.y * CEL + 12, 6, 6);
    });
    // speler
    stift.fillStyle = "#2563eb";
    stift.beginPath();
    stift.arc(speler.x * CEL + CEL / 2, speler.y * CEL + CEL / 2, CEL / 2 - 6, 0, Math.PI * 2);
    stift.fill();
  }

  function robotsStap() {
    robots.forEach(function (r) {
      var nx = r.x + r.dx, ny = r.y + r.dy;
      if (nx < 1 || nx > K - 2) { r.dx *= -1; nx = r.x + r.dx; }
      r.x = nx; r.y = ny;
    });
  }

  function stap(dx, dy) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; begintijd = Date.now(); }
    var nx = speler.x + dx, ny = speler.y + dy;
    if (nx < 1 || ny < 1 || nx > K - 2 || ny > R - 2) return;
    speler = { x: nx, y: ny };
    robotsStap();
    teken();
    var gepakt = robots.some(function (r) { return r.x === speler.x && r.y === speler.y; });
    if (gepakt) {
      klaar = true;
      Speelhal.klaar({ score: 0, tijdMs: Date.now() - begintijd, gewonnen: false, detail: "gegrepen door een robot" });
      return;
    }
    if (speler.x === uit.x && speler.y === uit.y) {
      klaar = true;
      Speelhal.klaar({ score: Math.max(0, 200 - Math.round((Date.now() - begintijd) / 1000)), tijdMs: Date.now() - begintijd, gewonnen: true, detail: "uitgang bereikt" });
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") stap(-1, 0);
    else if (e.key === "ArrowRight") stap(1, 0);
    else if (e.key === "ArrowUp") stap(0, -1);
    else if (e.key === "ArrowDown") stap(0, 1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
