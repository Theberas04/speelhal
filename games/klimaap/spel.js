// Klimaap: slinger van liaan naar liaan en kom zo ver mogelijk.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var L = 165, ZWAARTE = 95, ankers, vorige, hoek, omega, aan, pos, vel, score, klaar, beginTijd, doel = 8;
  var gen = 0, laatste = 0, links = false, rechts = false;

  function maakAnker(i) { return { x: 70 + i * 250, y: 90 }; }

  function nieuw() {
    ankers = [];
    for (var i = 0; i < 10; i++) ankers.push(maakAnker(i));
    vorige = 0; hoek = 1.0; omega = 0; aan = true;
    pos = { x: ankers[0].x + L * Math.sin(hoek), y: ankers[0].y + L * Math.cos(hoek) };
    vel = { x: 0, y: 0 };
    score = 0; klaar = false; beginTijd = Date.now();
    links = rechts = false;
    Speelhal.bezig(0); start();
  }

  function stap(dt) {
    if (aan) {
      omega += (-ZWAARTE / L) * Math.sin(hoek) * dt;
      if (links) omega -= 3.2 * dt;
      if (rechts) omega += 3.2 * dt;
      omega = Math.max(-2.4, Math.min(2.4, omega));
      omega *= 0.999;
      hoek += omega * dt;
      pos.x = ankers[vorige].x + L * Math.sin(hoek);
      pos.y = ankers[vorige].y + L * Math.cos(hoek);
    } else {
      vel.y += 700 * dt;
      pos.x += vel.x * dt; pos.y += vel.y * dt;
      for (var i = vorige + 1; i < ankers.length; i++) {
        var a = ankers[i];
        var dx = a.x - pos.x, dy = a.y - pos.y;
        if (dx * dx + dy * dy <= L * L * 1.15) {
          vorige = i; aan = true;
          hoek = Math.atan2(pos.x - a.x, pos.y - a.y);
          // tangentiële snelheid overnemen
          var tx = Math.cos(hoek), ty = -Math.sin(hoek);
          omega = (vel.x * tx + vel.y * ty) / L;
          score = Math.max(score, i); Speelhal.bezig(score);
          if (score >= doel) return stop(true, "van liaan naar liaan geslingerd");
          break;
        }
      }
    }
    if (pos.y > H + 40) return stop(false, "naar beneden gevallen");
  }

  function laatLos() {
    if (klaar || !aan) return;
    var tx = Math.cos(hoek), ty = -Math.sin(hoek);
    vel.x = omega * L * tx; vel.y = omega * L * ty;
    aan = false;
  }

  function teken() {
    ctx.fillStyle = "#cfe9ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#8fae6a"; ctx.fillRect(0, H - 30, B, 30);
    ankers.forEach(function (a, i) {
      if (i < vorige - 1) return;
      ctx.strokeStyle = "#6b4a2a"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(a.x, 0); ctx.lineTo(a.x, a.y); ctx.stroke();
      ctx.fillStyle = "#3f6b2e";
      ctx.beginPath(); ctx.ellipse(a.x, a.y, 30, 12, 0, 0, Math.PI * 2); ctx.fill();
    });
    if (aan) {
      ctx.strokeStyle = "#6b4a2a"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ankers[vorige].x, ankers[vorige].y); ctx.lineTo(pos.x, pos.y); ctx.stroke();
    }
    ctx.fillStyle = "#8a5a33";
    ctx.beginPath(); ctx.arc(pos.x, pos.y, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f0d0a0";
    ctx.beginPath(); ctx.arc(pos.x, pos.y + 2, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(pos.x - 4, pos.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(pos.x + 4, pos.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("lianen " + score + "/" + doel, B / 2, 34);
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") links = true;
    if (e.key === "ArrowRight") rechts = true;
    if (e.key === " " || e.key === "ArrowUp") laatLos();
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    if (e.key === "ArrowRight") rechts = false;
  });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); laatLos(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
