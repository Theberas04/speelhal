// Zonespringen: ren van zone naar zone en spring over de gaten voor de tijd op is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var speler, zones, score, klaar, beginTijd, doel = 12, gen = 0, laatste = 0, klok, wereldX;
  var vasteX = 90, zwaarte = 1900, sprongkracht = -760, opGrond = true;

  function nieuw() {
    zones = []; wereldX = 0;
    var x = 0;
    for (var i = 0; i < 14; i++) {
      var breedte = 90 + Math.random() * 60;
      zones.push({ x: x, b: breedte, geraakt: i === 0 });
      x += breedte + 70 + Math.random() * 60;
    }
    speler = { x: 40, y: H - 120, vy: 0, r: 14 };
    score = 0; klaar = false; beginTijd = Date.now(); klok = 15; opGrond = true;
    Speelhal.bezig(0); start();
  }

  function ondergrond(px) {
    for (var i = 0; i < zones.length; i++) {
      var z = zones[i];
      if (px >= z.x - wereldX && px <= z.x + z.b - wereldX) return z;
    }
    return null;
  }

  function spring() {
    if (klaar) return;
    if (opGrond) { speler.vy = sprongkracht; opGrond = false; }
  }

  function stap(dt) {
    klok -= dt;
    Speelhal.bezig(Math.max(0, Math.round(klok)));
    if (klok <= 0) return stop(false, "de tijd is om");
    wereldX += 150 * dt;
    speler.vy += zwaarte * dt;
    speler.y += speler.vy * dt;
    var voetX = speler.x + wereldX;
    var z = ondergrond(speler.x);
    var grondY = H - 90;
    if (z && speler.vy >= 0 && speler.y + speler.r >= grondY) {
      speler.y = grondY - speler.r; speler.vy = 0; opGrond = true;
    } else if (!z) {
      opGrond = false;
    }
    if (speler.y - speler.r > H + 30) return stop(false, "in een gat gevallen");
    zones.forEach(function (zz) {
      if (!zz.geraakt && zz.x + zz.b < voetX) { zz.geraakt = true; score++; klok += 3; Speelhal.bezig(Math.round(klok)); }
    });
    if (score >= doel) return stop(true, "alle zones gehaald");
  }

  function teken() {
    ctx.fillStyle = "#9fd8ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#5fae3a";
    zones.forEach(function (z) {
      var sx = z.x - wereldX;
      if (sx > B || sx + z.b < 0) return;
      ctx.fillStyle = z.geraakt ? "#4f9d31" : "#5fae3a";
      ctx.beginPath(); ctx.roundRect(sx, H - 90, z.b, 90, 6); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.font = "700 14px system-ui"; ctx.textAlign = "center";
      ctx.fillText(z.geraakt ? "ok" : "zone", sx + z.b / 2, H - 50);
    });
    ctx.fillStyle = "#c0392b";
    ctx.beginPath(); ctx.arc(speler.x, speler.y, speler.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(speler.x - 4, speler.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(speler.x + 4, speler.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("zones " + score + "/" + doel + "  -  tijd " + Math.max(0, Math.ceil(klok)) + "s", B / 2, 32);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, gewonnen: gewonnen, detail: detail });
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

  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") spring(); });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); spring(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
