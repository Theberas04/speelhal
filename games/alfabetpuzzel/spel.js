// Alfabetpuzzel: klik de letters in alfabetische volgorde aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["SPEELHAL", "KLOMPEN", "WINDMOLEN", "PANNENKOEK", "FIETSEN"];
  var B = 620, H = 320;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik de letters van A tot Z aan; zo lees je het woord.";
  vlak.appendChild(klad);

  var letters, verwacht, volgende, klaar, kliks, melding, gezocht;

  function nieuw() {
    var woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    var ruw = woord.split("").map(function (ch, i) { return { ch: ch, idx: i + Math.random() * 0.01 }; });
    ruw.sort(function (a, b) { return a.ch < b.ch ? -1 : a.ch > b.ch ? 1 : 0; });
    verwacht = ruw.slice();
    letters = ruw.slice();
    for (var i = letters.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = letters[i]; letters[i] = letters[j]; letters[j] = t;
    }
    letters.forEach(function (l, i) {
      l.x = ((i % 8) + 0.5) * (B / 8);
      l.y = 100 + Math.floor(i / 8) * 100;
      l.geklikt = false;
    });
    volgende = 0; klaar = false; kliks = 0; melding = "";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    letters.forEach(function (l) {
      stift.fillStyle = l.geklikt ? "#0f9d58" : "#2563eb";
      stift.beginPath(); stift.arc(l.x, l.y, 32, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#ffffff"; stift.font = "bold 26px system-ui, sans-serif";
      stift.textAlign = "center"; stift.textBaseline = "middle";
      stift.fillText(l.ch, l.x, l.y);
      stift.textAlign = "left"; stift.textBaseline = "alphabetic";
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Goed " + volgende + " van " + letters.length, 16, 30);
    if (melding === "mis") { stift.fillStyle = "#dc2626"; stift.fillText("mis", B - 60, 30); }
  }

  function klik(e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (H / r.height);
    var g = null;
    letters.forEach(function (l) { if (!l.geklikt && Math.hypot(cx - l.x, cy - l.y) < 34) g = l; });
    if (!g) return;
    kliks++;
    if (g.ch === verwacht[volgende].ch) { g.geklikt = true; volgende++; melding = ""; }
    else melding = "mis";
    Speelhal.bezig(volgende);
    teken();
    if (volgende === letters.length) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: kliks, gewonnen: true, detail: "woord gevormd in " + kliks + " klikken" });
    }
  }

  doek.addEventListener("click", klik);
  doek.addEventListener("touchstart", function (e) { klik(e); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
