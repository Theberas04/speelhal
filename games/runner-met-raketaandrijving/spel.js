(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Houd omhoog of spatie vast om te stijgen, laat los om te dalen.";
  vlak.appendChild(klad);
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  var py, vy, obstakels, afstand, spawn, klaar, raf, tik;
  function nieuw() {
    py = H / 2; vy = 0; obstakels = []; afstand = 0; spawn = 45; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function lus() {
    if (klaar) return;
    tik++;
    if (toetsen["arrowup"] || toetsen["w"] || toetsen[" "]) vy -= 0.55;
    vy += 0.28;
    vy = Math.max(-6, Math.min(6, vy));
    py += vy;
    if (py < 24) { py = 24; vy = 0; }
    if (py > H - 24) { py = H - 24; vy = 0; }
    var snel = 5 + afstand / 2200;
    afstand += snel * 0.12;
    spawn--;
    if (spawn <= 0) {
      spawn = 48 + Math.floor(Math.random() * 40);
      var gat = 60 + Math.random() * 90;
      var waar = Math.random() < 0.5;
      if (waar) obstakels.push({ x: B + 10, y: 0, h: H - gat - Math.random() * 60 });
      else obstakels.push({ x: B + 10, y: H - (H - gat - Math.random() * 60), h: H });
    }
    for (var i = obstakels.length - 1; i >= 0; i--) {
      var o = obstakels[i];
      o.x -= snel;
      if (o.x < -40) { obstakels.splice(i, 1); continue; }
      if (46 < o.x + 22 && 66 > o.x && py + 12 > o.y && py - 12 < o.y + o.h) {
        klaar = true; Speelhal.klaar({ score: Math.round(afstand), zetten: tik, gewonnen: false, detail: "tegen een pijp gevlogen" }); return;
      }
    }
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, B, H);
    for (var j = 0; j < obstakels.length; j++) {
      ctx.fillStyle = "#3b4a6b";
      ctx.fillRect(obstakels[j].x, obstakels[j].y, 22, obstakels[j].h);
    }
    ctx.fillStyle = "#f6c453";
    ctx.beginPath(); ctx.moveTo(52, py); ctx.lineTo(36, py + 12); ctx.lineTo(36, py - 12); ctx.closePath(); ctx.fill();
    if (toetsen[" "] || toetsen["arrowup"] || toetsen["w"]) {
      ctx.fillStyle = "#f97316";
      ctx.beginPath(); ctx.moveTo(36, py); ctx.lineTo(20, py + 6); ctx.lineTo(20, py - 6); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "#eaf4ff"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText(Math.round(afstand) + " m", 16, 28);
    Speelhal.bezig(Math.round(afstand));
    if (afstand >= 1200) { klaar = true; Speelhal.klaar({ score: Math.round(afstand), zetten: tik, gewonnen: true, detail: "1200 meter gevlogen" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();