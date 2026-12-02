// Piratenkanon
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

  var schepen, kogels, kanon;
  function nieuw() {
    score = 0; klaar = false; vorige = 0; begin = Date.now(); zetten = 0; kogels = []; schepen = [maakSchip()]; kanon = { x: B / 2 };
    Speelhal.bezig(0);
    requestAnimationFrame(lus);
  }
  function maakSchip() { return { x: rand(40, B - 40), y: rand(60, 220), vx: (Math.random() < 0.5 ? -1 : 1) * rand(0.5, 1.4) }; }
  doek.addEventListener("pointerdown", function (e) { pos(e); vuur(); });
  function vuur() {
    if (klaar) return;
    var bx = kanon.x, by = H - 40;
    var dx = muis.x - bx, dy = muis.y - by, d = Math.sqrt(dx * dx + dy * dy) || 1;
    kogels.push({ x: bx, y: by, vx: dx / d * 8, vy: dy / d * 8 });
    zetten++;
  }
  function stap(dt) {
    var f = dt / 16;
    kanon.x = Math.max(30, Math.min(B - 30, muis.x));
    if (Math.random() < 0.006 * f && schepen.length < 4) schepen.push(maakSchip());
    schepen.forEach(function (s) { s.x += s.vx * f; if (s.x < 30 || s.x > B - 30) s.vx *= -1; });
    kogels.forEach(function (k) { k.x += k.vx * f; k.y += k.vy * f; });
    kogels = kogels.filter(function (k) { return k.x > -20 && k.x < B + 20 && k.y > -20 && k.y < H + 20 && !k.g; });
    kogels.forEach(function (k) {
      schepen.forEach(function (s) {
        var dx = k.x - s.x, dy = k.y - s.y;
        if (!k.g && dx * dx + dy * dy < 24 * 24) { k.g = true; s.dood = true; score += 20; meld(); }
      });
    });
    schepen = schepen.filter(function (s) { return !s.dood; });
  }
  function teken() {
    ctx.fillStyle = "#0c4a6e"; ctx.fillRect(0, 0, B, H);
    schepen.forEach(function (s) {
      ctx.fillStyle = "#7f1d1d"; ctx.fillRect(s.x - 20, s.y - 8, 40, 16);
      ctx.fillStyle = "#fca5a5"; ctx.beginPath(); ctx.moveTo(s.x, s.y - 24); ctx.lineTo(s.x + 8, s.y - 8); ctx.lineTo(s.x - 8, s.y - 8); ctx.closePath(); ctx.fill();
    });
    ctx.fillStyle = "#facc15"; kogels.forEach(function (k) { bol(k.x, k.y, 4); });
    ctx.fillStyle = "#1e293b"; ctx.fillRect(kanon.x - 20, H - 32, 40, 20);
    ctx.fillStyle = "#f97316"; bol(kanon.x, H - 34, 12);
    voet.textContent = "Schiet op de piratenschepen. Punten: " + Math.round(score);
  }
  function klaarBijTijd() { einde(score > 0, Math.round(score / 20) + " schepen geraakt"); }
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
