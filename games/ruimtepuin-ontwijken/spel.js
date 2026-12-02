// Ruimtepuin ontwijken: blijf in baan om de aarde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H;
  var stift = doek.getContext("2d");
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.6rem;align-items:center";
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:.6rem";
  var startKnop = document.createElement("button"); startKnop.type = "button"; startKnop.className = "knopje klein"; startKnop.textContent = "Start";
  var lKnop = document.createElement("button"); lKnop.type = "button"; lKnop.className = "knopje klein"; lKnop.textContent = "\u2190";
  var rKnop = document.createElement("button"); rKnop.type = "button"; rKnop.className = "knopje klein"; rKnop.textContent = "\u2192";
  var klad = document.createElement("p"); klad.className = "klad";
  knoppen.appendChild(startKnop); knoppen.appendChild(lKnop); knoppen.appendChild(rKnop);
  scherm.appendChild(doek); scherm.appendChild(knoppen); scherm.appendChild(klad);
  vlak.appendChild(scherm);
  var schip, puin, score, klaar, loopId, toetsen, gestart, laatste;

  function nieuw() {
    stop();
    schip = { x: B / 2 }; puin = []; score = 0; klaar = false; gestart = false; toetsen = {}; laatste = 0;
    klad.textContent = "Tik op Start en ontwijk het puin met de pijltjes of de knoppen.";
    teken();
  }
  function stop() { if (loopId) { cancelAnimationFrame(loopId); loopId = 0; } }
  function start() {
    if (gestart || klaar) return;
    gestart = true; laatste = performance.now(); loopId = requestAnimationFrame(stap);
  }
  function stap(t) {
    if (!gestart || klaar) return;
    var dt = Math.min(60, t - laatste); laatste = t;
    if (toetsen.links) schip.x -= 0.3 * dt;
    if (toetsen.rechts) schip.x += 0.3 * dt;
    if (schip.x < 16) schip.x = 16;
    if (schip.x > B - 16) schip.x = B - 16;
    score += dt / 1000;
    if (Math.random() < dt / 420) puin.push({ x: 20 + Math.random() * (B - 40), y: -12, r: 6 + Math.random() * 10, v: 0.08 + Math.random() * 0.12 });
    for (var i = puin.length - 1; i >= 0; i--) {
      puin[i].y += puin[i].v * dt;
      if (puin[i].y > H + 20) puin.splice(i, 1);
    }
    for (var j = 0; j < puin.length; j++) {
      var dx = puin[j].x - schip.x, dy = puin[j].y - (H - 26);
      if (dx * dx + dy * dy < (puin[j].r + 11) * (puin[j].r + 11)) return einde();
    }
    Speelhal.bezig(Math.floor(score));
    teken();
    loopId = requestAnimationFrame(stap);
  }
  function einde() {
    klaar = true; stop(); teken();
    klad.textContent = "Geraakt na " + Math.floor(score) + " seconden.";
    Speelhal.klaar({ score: Math.floor(score), gewonnen: score >= 15, detail: Math.floor(score) + " seconden in baan" });
  }
  function teken() {
    stift.fillStyle = "#0c0f1c"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#2a3350";
    for (var i = 0; i < 40; i++) stift.fillRect((i * 97) % B, (i * 53) % H, 2, 2);
    stift.fillStyle = "#8a93b8";
    for (var j = 0; j < puin.length; j++) { stift.beginPath(); stift.arc(puin[j].x, puin[j].y, puin[j].r, 0, Math.PI * 2); stift.fill(); }
    stift.fillStyle = "#5eead4";
    stift.beginPath(); stift.moveTo(schip.x, H - 40); stift.lineTo(schip.x - 14, H - 14); stift.lineTo(schip.x + 14, H - 14); stift.closePath(); stift.fill();
  }
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") toetsen.links = true; if (e.key === "ArrowRight") toetsen.rechts = true; });
  document.addEventListener("keyup", function (e) { if (e.key === "ArrowLeft") toetsen.links = false; if (e.key === "ArrowRight") toetsen.rechts = false; });
  doek.addEventListener("pointermove", function (e) {
    if (e.buttons) { var r = doek.getBoundingClientRect(); schip.x = (e.clientX - r.left) * B / r.width; }
  });
  lKnop.addEventListener("pointerdown", function () { toetsen.links = true; });
  lKnop.addEventListener("pointerup", function () { toetsen.links = false; });
  rKnop.addEventListener("pointerdown", function () { toetsen.rechts = true; });
  rKnop.addEventListener("pointerup", function () { toetsen.rechts = false; });
  startKnop.addEventListener("click", start);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
