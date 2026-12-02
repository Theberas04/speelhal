// Draak ontwijken
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 520;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  doek.style.cssText = "width:100%;max-width:380px;height:auto;background:#0b1020;border-radius:14px;touch-action:none;display:block;margin:0 auto;";
  var ctx = doek.getContext("2d");
  vlak.appendChild(doek);
  var voet = document.createElement("p");
  voet.className = "klein"; voet.style.textAlign = "center";
  vlak.appendChild(voet);
  var score = 0, klaar = false, begin = 0, vorige = 0, zetten = 0, ingedrukt = false;
  var muis = { x: B / 2, y: H - 90 };
  function pos(e) { var r = doek.getBoundingClientRect(); muis.x = (e.clientX - r.left) * B / r.width; muis.y = (e.clientY - r.top) * H / r.height; }
  doek.addEventListener("pointermove", pos);
  doek.addEventListener("pointerdown", function (e) { pos(e); ingedrukt = true; });
  doek.addEventListener("pointerup", function () { ingedrukt = false; });
  function rand(a, b) { return a + Math.random() * (b - a); }
  function bol(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
  function potlood(kleur, dik) { ctx.strokeStyle = kleur; ctx.lineWidth = dik || 2; }
  function meld() { Speelhal.bezig(Math.round(score)); }
  function einde(gewonnen, detail) { if (klaar) return; klaar = true; Speelhal.klaar({ score: Math.max(0, Math.round(score)), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: gewonnen, detail: detail }); }

  var draak, vlammen, leven;
  function nieuw() {
    score = 0; klaar = false; vorige = 0; begin = Date.now(); zetten = 0; leven = 3;
    draak = { x: B / 2, y: -60, rust: 0 }; vlammen = [];
    Speelhal.bezig(0);
    requestAnimationFrame(lus);
  }
  function stap(dt) {
    var f = dt / 16;
    score += dt / 1000 * 8;
    var dx = muis.x - draak.x, dy = muis.y - draak.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    draak.x += dx / d * 1.4 * f; draak.y += dy / d * 1.1 * f;
    if (Math.random() < 0.035 * f) vlammen.push({ x: rand(20, B - 20), y: -10, vy: rand(1.6, 3) });
    vlammen.forEach(function (v) { v.y += v.vy * f; });
    vlammen = vlammen.filter(function (v) { return v.y < H + 20 && !v.dood; });
    vlammen.forEach(function (v) {
      var a = v.x - muis.x, b = v.y - muis.y;
      if (a * a + b * b < 20 * 20) { v.dood = true; leven--; score = Math.max(0, score - 30); }
    });
    var gx = draak.x - muis.x, gy = draak.y - muis.y;
    if (draak.rust <= 0 && gx * gx + gy * gy < 42 * 42) { leven--; score = Math.max(0, score - 50); draak.x = B / 2; draak.y = -60; draak.rust = 60; }
    if (draak.rust > 0) draak.rust -= f;
    meld();
    if (leven <= 0) einde(false, "gepakt door de draak");
  }
  function tekenDraak(x, y) {
    ctx.fillStyle = "#ef4444"; bol(x, y, 24);
    ctx.fillStyle = "#b91c1c";
    for (var a = 0; a < 6; a++) { var h = a / 6 * Math.PI * 2; bol(x + Math.cos(h) * 22, y + Math.sin(h) * 22, 5); }
    ctx.fillStyle = "#fff"; bol(x - 8, y - 4, 4); bol(x + 8, y - 4, 4);
    ctx.fillStyle = "#111"; bol(x - 8, y - 4, 2); bol(x + 8, y - 4, 2);
  }
  function teken() {
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, B, H);
    vlammen.forEach(function (v) { ctx.fillStyle = "#f97316"; bol(v.x, v.y, 7); });
    tekenDraak(draak.x, draak.y);
    ctx.save(); ctx.translate(muis.x, muis.y);
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(14, 12); ctx.lineTo(-14, 12); ctx.closePath(); ctx.fill();
    ctx.restore();
    voet.textContent = "Ontwijk de draak. Levens: " + leven + "   -   Tijd geeft punten.";
  }
  function klaarBijTijd() { einde(true, "je hield het vol"); }
  function lus(nu) {
    if (klaar) return;
    if (!vorige) vorige = nu;
    var dt = Math.min(40, nu - vorige); vorige = nu;
    stap(dt); teken();
    if (Date.now() - begin > 60000) klaarBijTijd();
    requestAnimationFrame(lus);
  }
  window.spelOpnieuw = function () { nieuw(); };
  nieuw();
})();
