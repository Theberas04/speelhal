// Draak verslaan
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

  var schoten, draak, kanon;
  function nieuw() {
    score = 0; klaar = false; vorige = 0; begin = Date.now(); zetten = 0;
    schoten = []; kanon = { x: B / 2 }; draak = { x: B / 2, y: 70, hp: 8, vx: 1.2 };
    Speelhal.bezig(0);
    requestAnimationFrame(lus);
  }
  doek.addEventListener("pointerdown", function (e) { pos(e); schiet(); });
  function schiet() {
    if (klaar) return;
    var bx = kanon.x, by = H - 40;
    var dx = muis.x - bx, dy = muis.y - by, d = Math.sqrt(dx * dx + dy * dy) || 1;
    schoten.push({ x: bx, y: by, vx: dx / d * 8, vy: dy / d * 8 });
    zetten++;
  }
  function stap(dt) {
    var f = dt / 16;
    kanon.x = Math.max(30, Math.min(B - 30, muis.x));
    draak.x += draak.vx * f;
    if (draak.x < 50 || draak.x > B - 50) draak.vx *= -1;
    schoten.forEach(function (s) { s.x += s.vx * f; s.y += s.vy * f; });
    schoten = schoten.filter(function (s) { return s.x > -20 && s.x < B + 20 && s.y > -20 && s.y < H + 20 && !s.g; });
    schoten.forEach(function (s) {
      var dx = s.x - draak.x, dy = s.y - draak.y;
      if (dx * dx + dy * dy < 30 * 30) { s.g = true; draak.hp--; score += 5; meld(); }
    });
    if (draak.hp <= 0) einde(true, "de draak verslagen");
  }
  function teken() {
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#ef4444"; bol(draak.x, draak.y, 26);
    ctx.fillStyle = "#b91c1c";
    for (var a = 0; a < 7; a++) { var h = a / 7 * Math.PI * 2; bol(draak.x + Math.cos(h) * 24, draak.y + Math.sin(h) * 24, 5); }
    ctx.fillStyle = "#fff"; bol(draak.x - 9, draak.y - 4, 4); bol(draak.x + 9, draak.y - 4, 4);
    ctx.fillStyle = "#facc15";
    schoten.forEach(function (s) { bol(s.x, s.y, 5); });
    ctx.fillStyle = "#38bdf8";
    bol(kanon.x, H - 38, 16);
    ctx.fillRect(kanon.x - 4, H - 60, 8, 22);
    voet.textContent = "Mik met de muis of vinger en schiet. Draak: " + draak.hp + " levens.";
  }
  function klaarBijTijd() { einde(draak.hp <= 0, "draak had nog " + Math.max(0, draak.hp) + " levens"); }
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
