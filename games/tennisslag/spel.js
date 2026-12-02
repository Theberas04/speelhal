// Tennisslag: kaats de bal over het net en houd de rally gaande.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var speler, tegen, bal, score, klaar, beginTijd, doel = 10, gen = 0, laatste = 0;
  var op = false, neer = false;

  function nieuw() {
    speler = { x: 26, y: H / 2, b: 14, h: 90 };
    tegen = { x: B - 26, y: H / 2, b: 14, h: 90 };
    bal = { x: B / 2, y: H / 2, r: 9, vx: -320, vy: 130 };
    score = 0; klaar = false; beginTijd = Date.now(); op = neer = false;
    Speelhal.bezig(0); start();
  }

  function stap(dt) {
    if (op) speler.y -= 340 * dt;
    if (neer) speler.y += 340 * dt;
    speler.y = Math.max(speler.h / 2, Math.min(H - speler.h / 2, speler.y));
    // de tegenstander volgt de bal
    var verschil = bal.y - tegen.y;
    tegen.y += Math.max(-300 * dt, Math.min(300 * dt, verschil));
    tegen.y = Math.max(tegen.h / 2, Math.min(H - tegen.h / 2, tegen.y));
    bal.x += bal.vx * dt; bal.y += bal.vy * dt;
    if (bal.y - bal.r < 0) { bal.y = bal.r; bal.vy = Math.abs(bal.vy); }
    if (bal.y + bal.r > H) { bal.y = H - bal.r; bal.vy = -Math.abs(bal.vy); }
    // speler of tegenstander raakt de bal
    if (bal.vx < 0 && bal.x - bal.r < speler.x + speler.b / 2 && bal.x - bal.r > speler.x - speler.b / 2 - 30 &&
        Math.abs(bal.y - speler.y) < speler.h / 2 + bal.r) {
      bal.x = speler.x + speler.b / 2 + bal.r; bal.vx = Math.abs(bal.vx) * 1.03;
      bal.vy = (bal.y - speler.y) * 4; score++; Speelhal.bezig(score);
      if (score >= doel) return stop(true, "de rally van " + doel + " slagen gehaald");
    }
    if (bal.vx > 0 && bal.x + bal.r > tegen.x - tegen.b / 2 && bal.x + bal.r < tegen.x + tegen.b / 2 + 30 &&
        Math.abs(bal.y - tegen.y) < tegen.h / 2 + bal.r) {
      bal.x = tegen.x - tegen.b / 2 - bal.r; bal.vx = -Math.abs(bal.vx) * 1.02;
    }
    if (bal.x + bal.r < 0) return stop(false, "de bal gemist");
    if (!isFinite(bal.vx)) return stop(false, "de bal raakte zoek");
  }

  function teken() {
    ctx.fillStyle = "#3d7a3a"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.fillRect(B / 2 - 2, 0, 4, H);
    ctx.fillRect(0, H / 2 - 2, B, 4);
    ctx.fillStyle = "#e8ecff";
    ctx.beginPath(); ctx.roundRect(speler.x - speler.b / 2, speler.y - speler.h / 2, speler.b, speler.h, 6); ctx.fill();
    ctx.fillStyle = "#e05252";
    ctx.beginPath(); ctx.roundRect(tegen.x - tegen.b / 2, tegen.y - tegen.h / 2, tegen.b, tegen.h, 6); ctx.fill();
    ctx.fillStyle = "#eaff4b";
    ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("slagen " + score + "/" + doel, B / 2, 34);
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
    if (e.key === "ArrowUp") op = true;
    if (e.key === "ArrowDown") neer = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowUp") op = false;
    if (e.key === "ArrowDown") neer = false;
  });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); });
  doek.addEventListener("pointermove", function (e) {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    var r = doek.getBoundingClientRect();
    speler.y = Math.max(speler.h / 2, Math.min(H - speler.h / 2, (e.clientY - r.top) * H / r.height));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
