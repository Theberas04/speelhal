// Valk vliegt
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

  var muizen = [];
  function nieuw() {
    score = 0; klaar = false; vorige = 0; begin = Date.now(); zetten = 0; muizen = [];
    for (var i = 0; i < 3; i++) muizen.push(maakMuis());
    Speelhal.bezig(0);
    requestAnimationFrame(lus);
  }
  function maakMuis() {
    var kant = Math.random() < 0.5;
    return { x: kant ? rand(20, 70) : rand(B - 70, B - 20), y: rand(70, H - 60), vx: (Math.random() < 0.5 ? -1 : 1) * rand(0.4, 1.2), vy: rand(-0.5, 0.5) };
  }
  function stap(dt) {
    var f = dt / 16;
    muizen.forEach(function (m) {
      m.x += m.vx * f; m.y += m.vy * f;
      if (m.x < 14 || m.x > B - 14) m.vx *= -1;
      if (m.y < 50 || m.y > H - 20) m.vy *= -1;
    });
    muizen = muizen.filter(function (m) {
      var dx = m.x - muis.x, dy = m.y - muis.y;
      if (dx * dx + dy * dy < 26 * 26) { score += 10; zetten++; meld(); return false; }
      return true;
    });
  }
  function tekenMuis(m) {
    ctx.fillStyle = "#cbd5e1"; bol(m.x, m.y, 9);
    ctx.fillStyle = "#94a3b8"; bol(m.x - 5, m.y - 8, 4); bol(m.x + 5, m.y - 8, 4);
    potlood("#94a3b8", 2); ctx.beginPath(); ctx.moveTo(m.x + 8, m.y); ctx.lineTo(m.x + 18, m.y - 6); ctx.stroke();
  }
  function teken() {
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    for (var i = 0; i < 40; i++) bol((i * 97) % B, (i * 53) % H, 1.5);
    muizen.forEach(tekenMuis);
    ctx.save(); ctx.translate(muis.x, muis.y);
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(22, 8); ctx.lineTo(0, 2); ctx.lineTo(-22, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#b45309"; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(7, 4); ctx.lineTo(-7, 4); ctx.closePath(); ctx.fill();
    ctx.restore();
    voet.textContent = "Vang de muizen met je valk. Beweeg met de muis of je vinger.";
  }
  function klaarBijTijd() { einde(true, zetten + " muizen gevangen"); }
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
