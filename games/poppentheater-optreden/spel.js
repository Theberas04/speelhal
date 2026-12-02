// Poppentheater optreden: tik de juiste pop op het juiste moment.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 330, KOL = 3, RIJ = 3, CELB = B / KOL, CELH = H / RIJ;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H;
  var stift = doek.getContext("2d");
  var startKnop = document.createElement("button"); startKnop.type = "button"; startKnop.className = "knopje klein"; startKnop.textContent = "Start";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(doek); vlak.appendChild(startKnop); vlak.appendChild(klad);
  var MAX = 20, popups, huidige, score, klaar, timer;

  function nieuw() {
    clearTimeout(timer);
    popups = 0; huidige = -1; score = 0; klaar = false;
    klad.textContent = "Tik op Start en raak de pop die oplicht.";
    teken();
  }
  function start() { if (klaar) return; volgende(); }
  function volgende() {
    if (klaar) return;
    if (popups >= MAX) return einde();
    huidige = Math.floor(Math.random() * 9);
    popups += 1;
    klad.textContent = "Pop " + popups + " van " + MAX + " -- score " + score;
    teken();
    timer = setTimeout(function () { huidige = -1; teken(); volgende(); }, 1150);
  }
  function klik(e) {
    if (klaar || huidige < 0) return;
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * B / r.width, y = (e.clientY - r.top) * H / r.height;
    var i = Math.floor(y / CELH) * RIJ + Math.floor(x / CELB);
    if (i === huidige) { score += 10; Speelhal.bezig(score); klad.textContent = "Raak! Score " + score; }
    else { score = Math.max(0, score - 5); }
    huidige = -1; clearTimeout(timer); teken(); volgende();
  }
  function einde() {
    klaar = true; clearTimeout(timer); huidige = -1; teken();
    klad.textContent = "Voorstelling klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, gewonnen: score >= 100, detail: score + " punten" });
  }
  function teken() {
    stift.fillStyle = "#2b1b12"; stift.fillRect(0, 0, B, H);
    for (var i = 0; i < 9; i++) {
      var c = i % 3, rr = Math.floor(i / 3);
      var x = c * CELB + 6, y = rr * CELH + 6, w = CELB - 12, h = CELH - 12;
      stift.fillStyle = i === huidige ? "#e6b800" : "#4a3626";
      stift.fillRect(x, y, w, h);
      stift.fillStyle = i === huidige ? "#3a2a10" : "#8a6d52";
      stift.beginPath(); stift.arc(x + w / 2, y + h * 0.42, Math.min(w, h) * 0.2, 0, Math.PI * 2); stift.fill();
      stift.fillRect(x + w / 2 - Math.min(w, h) * 0.22, y + h * 0.58, Math.min(w, h) * 0.44, h * 0.25);
    }
  }
  doek.addEventListener("click", klik);
  startKnop.addEventListener("click", start);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
