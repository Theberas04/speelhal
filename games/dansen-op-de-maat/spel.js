// Dansen op de maat: volg de pijlen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 400, H = 340, BANEN = 4, BREED = B / BANEN, HIT = H - 58;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H;
  var stift = doek.getContext("2d");
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:.5rem;justify-content:center;margin-top:.5rem";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(doek); vlak.appendChild(knoppen); vlak.appendChild(klad);
  var labels = ["\u2190", "\u2191", "\u2193", "\u2192"];
  var pijlen, gespawnd, MAX = 24, score, klaar, loopId, laatste, spawnTeller;

  for (var l = 0; l < BANEN; l++) {
    (function (baan) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "width:62px;height:62px;font-size:1.5rem;font-weight:700";
      b.textContent = labels[baan];
      b.addEventListener("click", function () { tik(baan); });
      knoppen.appendChild(b);
    })(l);
  }

  function nieuw() {
    stop();
    pijlen = []; gespawnd = 0; score = 0; klaar = false; spawnTeller = 0; laatste = 0;
    klad.textContent = "Tik op de pijl als hij in het vak onderaan komt.";
    Speelhal.bezig(0);
    laatste = performance.now(); loopId = requestAnimationFrame(stap);
    teken();
  }
  function stop() { if (loopId) { cancelAnimationFrame(loopId); loopId = 0; } }
  function stap(t) {
    if (klaar) return;
    var dt = Math.min(60, t - laatste); laatste = t;
    spawnTeller += dt;
    if (gespawnd < MAX && spawnTeller > 620) { spawnTeller = 0; gespawnd += 1; pijlen.push({ baan: Math.floor(Math.random() * BANEN), y: -20, v: 0.13 }); }
    for (var i = pijlen.length - 1; i >= 0; i--) {
      pijlen[i].y += pijlen[i].v * dt;
      if (pijlen[i].y > H + 20) pijlen.splice(i, 1);
    }
    if (gespawnd >= MAX && pijlen.length === 0) return einde();
    teken();
    loopId = requestAnimationFrame(stap);
  }
  function tik(baan) {
    if (klaar) return;
    var beste = -1;
    for (var i = 0; i < pijlen.length; i++) {
      if (pijlen[i].baan !== baan) continue;
      if (Math.abs(pijlen[i].y - HIT) < 34 && (beste < 0 || Math.abs(pijlen[i].y - HIT) < Math.abs(pijlen[beste].y - HIT))) beste = i;
    }
    if (beste < 0) { score = Math.max(0, score - 3); }
    else { score += 10; pijlen.splice(beste, 1); }
    Speelhal.bezig(score);
    klad.textContent = "Score " + score;
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: MAX, gewonnen: score >= 120, detail: score + " punten" });
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    stift.strokeStyle = "#c9cede";
    for (var l = 0; l <= BANEN; l++) { stift.beginPath(); stift.moveTo(l * BREED, 0); stift.lineTo(l * BREED, H); stift.stroke(); }
    stift.fillStyle = "#d8f3e2"; stift.fillRect(0, HIT - 22, B, 44);
    for (var i = 0; i < pijlen.length; i++) {
      stift.fillStyle = "#2563eb";
      var x = pijlen[i].baan * BREED + BREED / 2, y = pijlen[i].y, r = 14;
      stift.beginPath(); stift.moveTo(x, y - r); stift.lineTo(x + r, y); stift.lineTo(x + r * 0.4, y); stift.lineTo(x + r * 0.4, y + r); stift.lineTo(x - r * 0.4, y + r); stift.lineTo(x - r * 0.4, y); stift.lineTo(x - r, y); stift.closePath(); stift.fill();
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
