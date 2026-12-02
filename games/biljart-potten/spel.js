// Biljart potten: pot alle ballen met zo weinig stoten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var kokers, ballen, keu, stoten, gepot, klaar, beginTijd, gen = 0, laatste = 0;
  var richten = false, begin, richtpunt;

  function nieuw() {
    kokers = [{ x: 14, y: 14 }, { x: B - 14, y: 14 }, { x: 14, y: H - 14 }, { x: B - 14, y: H - 14 },
      { x: B / 2, y: 14 }, { x: B / 2, y: H - 14 }];
    ballen = [{ x: B / 2, y: H - 100, r: 10, wit: true, vx: 0, vy: 0 }];
    var kleuren = ["#e05252", "#eab308", "#3b82f6", "#22a06b", "#8b5cf6", "#e0662f"];
    var startX = B / 2 - 40;
    for (var i = 0; i < 6; i++) {
      ballen.push({ x: startX + (i % 3) * 40, y: 70 + Math.floor(i / 3) * 40, r: 10,
        kleur: kleuren[i], vx: 0, vy: 0 });
    }
    keu = null; stoten = 0; gepot = 0; klaar = false; beginTijd = Date.now();
    richten = false; begin = null; richtpunt = null;
    Speelhal.bezig(0); start();
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
  }

  function stoot() {
    if (klaar || keu || !richtpunt || !begin) return;
    var wit = ballen[0];
    var dx = wit.x - richtpunt.x, dy = wit.y - richtpunt.y;
    var len = Math.hypot(dx, dy) || 1;
    var kracht = Math.min(1, len / 120) * 700;
    wit.vx = dx / len * kracht; wit.vy = dy / len * kracht;
    keu = { t: 0 }; stoten++;
  }

  function stap(dt) {
    if (keu) { keu.t += dt; if (keu.t > 0.2) keu = null; }
    var beweegt = false;
    ballen.forEach(function (b) {
      b.x += b.vx * dt; b.y += b.vy * dt;
      b.vx *= 0.992; b.vy *= 0.992;
      if (Math.abs(b.vx) < 4) b.vx = 0;
      if (Math.abs(b.vy) < 4) b.vy = 0;
      if (b.vx || b.vy) beweegt = true;
      if (b.x - b.r < 8) { b.x = 8 + b.r; b.vx = Math.abs(b.vx); }
      if (b.x + b.r > B - 8) { b.x = B - 8 - b.r; b.vx = -Math.abs(b.vx); }
      if (b.y - b.r < 8) { b.y = 8 + b.r; b.vy = Math.abs(b.vy); }
      if (b.y + b.r > H - 8) { b.y = H - 8 - b.r; b.vy = -Math.abs(b.vy); }
    });
    for (var i = 0; i < ballen.length; i++) for (var j = i + 1; j < ballen.length; j++) {
      var a = ballen[i], b2 = ballen[j];
      var dx = b2.x - a.x, dy = b2.y - a.y, d = Math.hypot(dx, dy);
      if (d > 0 && d < a.r + b2.r) {
        var nx = dx / d, ny = dy / d, ov = a.r + b2.r - d;
        a.x -= nx * ov / 2; a.y -= ny * ov / 2; b2.x += nx * ov / 2; b2.y += ny * ov / 2;
        var p = (a.vx - b2.vx) * nx + (a.vy - b2.vy) * ny;
        a.vx -= p * nx; a.vy -= p * ny; b2.vx += p * nx; b2.vy += p * ny;
      }
    }
    // ballen in een koker?
    for (var k = ballen.length - 1; k >= 0; k--) {
      var b3 = ballen[k];
      for (var c = 0; c < kokers.length; c++) {
        if (Math.hypot(b3.x - kokers[c].x, b3.y - kokers[c].y) < b3.r + 6) {
          if (b3.wit) { b3.x = B / 2; b3.y = H - 100; b3.vx = b3.vy = 0; }
          else { ballen.splice(k, 1); gepot++; Speelhal.bezig(gepot * 100); }
          break;
        }
      }
    }
    if (gepot >= 6) return stop(true, "alle ballen gepot in " + stoten + " stoten");
    if (!beweegt && !keu && stoten > 0 && gepot < 6 && stoten >= 12) return stop(false, "te veel stoten nodig");
  }

  function teken() {
    ctx.fillStyle = "#7c4a1e"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#1f7a4d"; ctx.fillRect(8, 8, B - 16, H - 16);
    ctx.strokeStyle = "#0f5330"; ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, B - 16, H - 16);
    kokers.forEach(function (c) {
      ctx.fillStyle = "#111";
      ctx.beginPath(); ctx.arc(c.x, c.y, 12, 0, Math.PI * 2); ctx.fill();
    });
    ballen.forEach(function (b) {
      ctx.fillStyle = b.wit ? "#f4f4f4" : b.kleur;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.2)"; ctx.lineWidth = 1; ctx.stroke();
    });
    if (richten && richtpunt) {
      var wit = ballen[0];
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(richtpunt.x, richtpunt.y); ctx.lineTo(wit.x, wit.y); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = "#fff"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("gepot " + gepot + "/6  -  stoten " + stoten, B / 2, H - 16);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: gepot * 100, tijdMs: Date.now() - beginTijd, zetten: stoten,
      gewonnen: gewonnen, detail: detail });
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

  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); if (!keu) { richten = true; begin = punt(e); richtpunt = punt(e); } });
  doek.addEventListener("pointermove", function (e) { if (richten) richtpunt = punt(e); });
  doek.addEventListener("pointerup", function () { if (richten) { stoot(); richten = false; } });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
