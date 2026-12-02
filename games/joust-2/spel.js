(function () {
  "use strict";
  // Joust: zweef op een struisvogel, klap om hoogte te winnen, val van bovenop vijanden.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Links/rechts met de pijltjes, spatie om te fladderen.";
  vlak.appendChild(klad);

  var y, vy, x, vx, vijanden, doden, klaar, raf, tik;
  var doel = 8;

  function nieuw() {
    x = 120; y = H / 2; vy = 0; vx = 0; doden = 0; klaar = false; tik = 0;
    vijanden = [];
    for (var i = 0; i < 4; i++) vijanden.push(maakVijand());
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function maakVijand() {
    return { x: 320 + Math.random() * 280, y: 60 + Math.random() * (H - 120), vy: 0, vx: (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random()), lift: 0, verslaan: 0 };
  }

  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  function lus() {
    if (klaar) return;
    tik++;
    if (toetsen["arrowup"] || toetsen[" "] || toetsen["w"]) vy -= 0.65;
    vy += 0.32;
    if (vy > 6) vy = 6;
    if (toetsen["arrowleft"] || toetsen["a"]) vx -= 0.5;
    if (toetsen["arrowright"] || toetsen["d"]) vx += 0.5;
    vx *= 0.92;
    x += vx; y += vy;
    if (y < 20) { y = 20; vy = 0; }
    if (y > H - 20) { y = H - 20; vy = 0; }
    if (x < 20) x = 20;
    if (x > B - 20) x = B - 20;

    for (var i = vijanden.length - 1; i >= 0; i--) {
      var v = vijanden[i];
      if (v.verslaan > 0) { v.verslaan--; v.y += 4; continue; }
      var richting = x - v.x;
      v.vx += (richting > 0 ? 0.08 : -0.08) + (vy < 0 && y > v.y ? 0.02 : 0);
      v.vx *= 0.95;
      v.x += v.vx;
      if (v.y < y) v.vy -= 0.06; else v.vy += 0.06;
      v.vy = Math.max(-2, Math.min(2, v.vy));
      v.y += v.vy;
      if (v.x < 20) v.x = 20;
      if (v.x > B - 20) v.x = B - 20;
      if (v.y < 20) v.y = 20;
      if (v.y > H - 20) v.y = H - 20;
      var dx = x - v.x, dy = y - v.y;
      if (Math.hypot(dx, dy) < 26) {
        if (y < v.y - 4) { v.verslaan = 8; doden++; Speelhal.bezig(doden * 200); }
        else if (v.y < y - 4) { klaar = true; Speelhal.klaar({ score: doden * 200, zetten: tik, gewonnen: false, detail: "geraakt van onderen" }); return; }
      }
    }
    vijanden = vijanden.filter(function (v) { return v.y < H + 40; });
    while (vijanden.length < 4) vijanden.push(maakVijand());

    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#f6c453";
    for (var j = vijanden.length - 1; j >= 0; j--) {
      var v2 = vijanden[j];
      ctx.beginPath(); ctx.ellipse(v2.x, v2.y, 16, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c0272d"; ctx.fillRect(v2.x - 4, v2.y - 20, 8, 8); ctx.fillStyle = "#f6c453";
    }
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.ellipse(x, y, 15, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(x - 8, y + 8, 16, 5);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Verslagen: " + doden + " / " + doel, 16, 28);
    if (doden >= doel) { klaar = true; Speelhal.klaar({ score: doden * 200, zetten: tik, gewonnen: true, detail: doden + " vijanden verslagen" }); return; }
    raf = requestAnimationFrame(lus);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();