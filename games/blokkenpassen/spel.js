// Blokkenpassen: sleep elk blok naar het vakje dat er precies bij past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 560, H = 460;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep de blokken naar de passende gleuf.";
  vlak.appendChild(klad);

  var VORMEN = [[70, 40], [50, 70], [90, 30], [40, 40], [60, 60]];
  var blokken, sleuven, vast, sleep, klaar, zetten;

  function nieuw() {
    sleuven = VORMEN.map(function (v, i) { return { x: 90 + i * 95, y: 90, w: v[0], h: v[1], bezet: false }; });
    // schud de volgorde van de sleuven
    var volgorde = sleuven.slice();
    for (var i = volgorde.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = volgorde[i]; volgorde[i] = volgorde[j]; volgorde[j] = t;
    }
    blokken = volgorde.map(function (s, i) {
      return { w: s.w, h: s.h, x: 70 + (i % 3) * 160, y: 280 + Math.floor(i / 3) * 80, doel: s, thuis: true };
    });
    sleuven.forEach(function (s, i) { s.bezet = false; });
    vast = 0; sleep = null; klaar = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    stift.setLineDash([6, 5]);
    sleuven.forEach(function (s) {
      stift.strokeStyle = s.bezet ? "#0f9d58" : "#94a3b8"; stift.lineWidth = 2;
      stift.strokeRect(s.x - s.w / 2, s.y - s.h / 2, s.w, s.h);
    });
    stift.setLineDash([]);
    blokken.forEach(function (b) {
      if (b.geplaatst) return;
      stift.fillStyle = b.sleept ? "#f59e0b" : "#2563eb";
      stift.fillRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h);
    });
  }

  function kies(e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left, cy = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
    cx *= B / r.width; cy *= H / r.height;
    for (var i = blokken.length - 1; i >= 0; i--) {
      var b = blokken[i];
      if (b.geplaatst) continue;
      if (Math.abs(cx - b.x) < b.w / 2 && Math.abs(cy - b.y) < b.h / 2) {
        sleep = b; b.sleept = true; zetten++; teken(); return;
      }
    }
  }
  function beweeg(e) {
    if (!sleep) return;
    var r = doek.getBoundingClientRect();
    sleep.x = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    sleep.y = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (H / r.height);
    teken();
  }
  function los() {
    if (!sleep) return;
    var d = sleep.doel;
    if (Math.hypot(sleep.x - d.x, sleep.y - d.y) < 34 && !d.bezet) {
      sleep.x = d.x; sleep.y = d.y; sleep.geplaatst = true; d.bezet = true; vast++;
      if (vast === blokken.length) {
        klaar = true;
        Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "alles op zijn plek" });
      }
    }
    sleep.sleept = false; sleep = null; teken();
  }

  doek.addEventListener("mousedown", kies);
  doek.addEventListener("mousemove", beweeg);
  window.addEventListener("mouseup", los);
  doek.addEventListener("touchstart", function (e) { kies(e); e.preventDefault(); }, { passive: false });
  doek.addEventListener("touchmove", function (e) { beweeg(e); e.preventDefault(); }, { passive: false });
  window.addEventListener("touchend", los);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
