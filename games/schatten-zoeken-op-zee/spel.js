// Schatten zoeken op zee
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

  var schat, gevonden;
  function nieuw() {
    score = 0; klaar = false; vorige = 0; begin = Date.now(); zetten = 0; gevonden = 0;
    nieuwSchat();
    Speelhal.bezig(0);
    requestAnimationFrame(lus);
  }
  function nieuwSchat() { schat = { x: rand(60, B - 60), y: rand(90, H - 60) }; }
  function stap(dt) {
    var dx = schat.x - muis.x, dy = schat.y - muis.y;
    if (dx * dx + dy * dy < 28 * 28) { gevonden++; score += 100; meld(); nieuwSchat(); }
  }
  function teken() {
    ctx.fillStyle = "#0c4a6e"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(34,211,238,0.18)";
    for (var i = 0; i < 25; i++) ctx.fillRect((i * 71) % B, (i * 47) % H, 22, 3);
    var dx = schat.x - muis.x, dy = schat.y - muis.y, d = Math.sqrt(dx * dx + dy * dy);
    ctx.save(); ctx.translate(B / 2, 24); ctx.rotate(Math.atan2(dy, dx)); ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-14, 10); ctx.lineTo(-14, -10); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = "#fff"; ctx.font = "12px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(d < 90 ? "heet" : d < 200 ? "warm" : "koud", B / 2, 46);
    ctx.save(); ctx.translate(muis.x, muis.y);
    ctx.fillStyle = "#92400e"; ctx.fillRect(-16, -8, 32, 16);
    ctx.fillStyle = "#e5e7eb"; ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, -8); ctx.lineTo(18, -4); ctx.closePath(); ctx.fill();
    ctx.restore();
    voet.textContent = "Schatten gevonden: " + gevonden;
  }
  function klaarBijTijd() { einde(gevonden > 0, gevonden + " schatten gevonden"); }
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
