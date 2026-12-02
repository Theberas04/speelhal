// Luchtbuks mikken: beweeg het vizier en raak de roos.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg de muis om te mikken, klik of druk op spatie om te schieten.";
  vlak.appendChild(klad);

  var doel, kruis, score, schoten, klaar, laatste;
  var SCHOTEN = 10;

  function nieuw() {
    doel = { x: 200 + Math.random() * (B - 400), y: 120 + Math.random() * (H - 320) };
    kruis = { x: B / 2, y: H / 2 };
    score = 0; schoten = SCHOTEN; klaar = false; laatste = "";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    // lucht en grond
    stift.fillStyle = "#eef7ff"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#d7ece0"; stift.fillRect(0, H - 40, B, 40);
    // de roos met ringen
    var ringen = [["#ffffff", 70], ["#111827", 56], ["#ffffff", 42], ["#111827", 28], ["#dc2626", 13]];
    ringen.forEach(function (r) {
      stift.fillStyle = r[0];
      stift.beginPath(); stift.arc(doel.x, doel.y, r[1], 0, Math.PI * 2); stift.fill();
    });
    // vizier
    stift.strokeStyle = "#2563eb"; stift.lineWidth = 2;
    stift.beginPath(); stift.arc(kruis.x, kruis.y, 18, 0, Math.PI * 2);
    stift.moveTo(kruis.x - 26, kruis.y); stift.lineTo(kruis.x - 8, kruis.y);
    stift.moveTo(kruis.x + 8, kruis.y); stift.lineTo(kruis.x + 26, kruis.y);
    stift.moveTo(kruis.x, kruis.y - 26); stift.lineTo(kruis.x, kruis.y - 8);
    stift.moveTo(kruis.x, kruis.y + 8); stift.lineTo(kruis.x, kruis.y + 26);
    stift.stroke();
    // tekst
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score, 16, 30);
    stift.fillText("Schoten over: " + schoten, 16, 54);
    if (laatste) { stift.fillStyle = "#0f9d58"; stift.fillText(laatste, B - 150, 30); }
  }

  function wijs(e) {
    var r = doek.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    var cy = e.touches ? e.touches[0].clientY : e.clientY;
    kruis.x = (cx - r.left) * (B / r.width);
    kruis.y = (cy - r.top) * (H / r.height);
    teken();
  }

  function schiet() {
    if (klaar) return;
    var d = Math.hypot(kruis.x - doel.x, kruis.y - doel.y);
    var punten = d < 13 ? 100 : d < 28 ? 60 : d < 42 ? 30 : d < 60 ? 10 : 0;
    score += punten;
    laatste = punten ? punten + " punten" : "mis";
    schoten--;
    Speelhal.bezig(score);
    if (schoten <= 0) {
      klaar = true;
      Speelhal.klaar({ score: score, zetten: SCHOTEN, gewonnen: score >= 300, detail: score + " van " + (SCHOTEN * 100) + " punten" });
    }
    teken();
  }

  doek.addEventListener("mousemove", wijs);
  doek.addEventListener("click", schiet);
  doek.addEventListener("touchstart", function (e) { wijs(e); schiet(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (klaar) return;
    var st = 14;
    if (e.key === " ") schiet();
    else if (e.key === "ArrowLeft") { kruis.x -= st; teken(); }
    else if (e.key === "ArrowRight") { kruis.x += st; teken(); }
    else if (e.key === "ArrowUp") { kruis.y -= st; teken(); }
    else if (e.key === "ArrowDown") { kruis.y += st; teken(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
