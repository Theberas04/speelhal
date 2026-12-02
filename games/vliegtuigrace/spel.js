// Vliegtuigrace: vlieg door de ringen en ontwijk de wolken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var vliegtuig, ringen, wolken, score, klaar, beginTijd, doel = 12, gen = 0, laatste = 0;
  var teller, ringTeller, op, neer;

  function nieuw() {
    vliegtuig = { x: 70, y: H / 2, r: 14 };
    ringen = []; wolken = []; teller = 0; ringTeller = 0;
    score = 0; klaar = false; beginTijd = Date.now(); op = neer = false;
    Speelhal.bezig(0); start();
  }

  function nieuweRing() {
    ringen.push({ x: B + 40, y: 60 + Math.random() * (H - 120), r: 34, gehad: false });
  }
  function nieuweWolk() {
    var w = 40 + Math.random() * 40;
    wolken.push({ x: B + 40, y: 40 + Math.random() * (H - 80), b: w, h: 46, v: 130 + Math.random() * 60 });
  }

  function stap(dt) {
    if (op) vliegtuig.y -= 230 * dt;
    if (neer) vliegtuig.y += 230 * dt;
    vliegtuig.y = Math.max(24, Math.min(H - 24, vliegtuig.y));
    teller -= dt; ringTeller -= dt;
    if (teller <= 0) { nieuweWolk(); teller = Math.max(0.5, 1.0 - score * 0.03); }
    if (ringTeller <= 0) { nieuweRing(); ringTeller = 1.3; }
    for (var i = ringen.length - 1; i >= 0; i--) {
      var r = ringen[i]; r.x -= 150 * dt;
      if (r.x + r.r < 0) { ringen.splice(i, 1); continue; }
      if (!r.gehad && Math.abs(r.x - vliegtuig.x) < 6) {
        r.gehad = true;
        if (Math.abs(r.y - vliegtuig.y) < r.r) { score++; Speelhal.bezig(score); }
        if (score >= doel) return stop(true, "alle ringen doorvlogen");
      }
    }
    for (var j = wolken.length - 1; j >= 0; j--) {
      var w = wolken[j]; w.x -= w.v * dt;
      if (w.x + w.b < 0) { wolken.splice(j, 1); continue; }
      if (Math.abs(w.x - vliegtuig.x) < (w.b / 2 + vliegtuig.r) - 6 &&
          Math.abs(w.y - vliegtuig.y) < (w.h / 2 + vliegtuig.r) - 6) return stop(false, "tegen een wolk gevlogen");
    }
  }

  function teken() {
    var lg = ctx.createLinearGradient(0, 0, 0, H);
    lg.addColorStop(0, "#8fd0ff"); lg.addColorStop(1, "#cdeaff");
    ctx.fillStyle = lg; ctx.fillRect(0, 0, B, H);
    ringen.forEach(function (r) {
      ctx.strokeStyle = r.gehad ? "#9aa5b5" : "#f6a623"; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
    });
    wolken.forEach(function (w) {
      ctx.fillStyle = "rgba(255,255,255,.95)";
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.b * 0.5, 0, Math.PI * 2);
      ctx.arc(w.x - w.b * 0.3, w.y + 6, w.b * 0.38, 0, Math.PI * 2);
      ctx.arc(w.x + w.b * 0.3, w.y + 6, w.b * 0.38, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#d94b4b";
    ctx.beginPath(); ctx.ellipse(vliegtuig.x, vliegtuig.y, vliegtuig.r + 8, vliegtuig.r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f0f3f8";
    ctx.beginPath(); ctx.moveTo(vliegtuig.x - 2, vliegtuig.y - 4);
    ctx.lineTo(vliegtuig.x + 4, vliegtuig.y - 22); ctx.lineTo(vliegtuig.x + 12, vliegtuig.y - 4); ctx.fill();
    ctx.fillStyle = "#37414f";
    ctx.beginPath(); ctx.arc(vliegtuig.x + 8, vliegtuig.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("ringen " + score + "/" + doel, B / 2, 32);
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
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); op = true; });
  doek.addEventListener("pointerup", function () { op = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
