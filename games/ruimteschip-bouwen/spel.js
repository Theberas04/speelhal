// Ruimteschip bouwen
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

  var onderdelen, verzameld, lanceer;
  function nieuw() {
    score = 0; klaar = false; vorige = 0; begin = Date.now(); zetten = 0; verzameld = 0; lanceer = null; onderdelen = [];
    for (var i = 0; i < 6; i++) onderdelen.push({ x: rand(40, B - 40), y: rand(70, H - 60) });
    Speelhal.bezig(0);
    requestAnimationFrame(lus);
  }
  function stap(dt) {
    var f = dt / 16;
    onderdelen.forEach(function (o) {
      o.x += rand(-0.6, 0.6) * f; o.y += rand(-0.6, 0.6) * f;
      o.x = Math.max(24, Math.min(B - 24, o.x)); o.y = Math.max(60, Math.min(H - 40, o.y));
    });
    onderdelen = onderdelen.filter(function (o) {
      var dx = o.x - muis.x, dy = o.y - muis.y;
      if (dx * dx + dy * dy < 28 * 28) { verzameld++; score += 20; meld(); return false; }
      return true;
    });
    if (verzameld >= 6 && !lanceer) lanceer = { x: B / 2, y: 50 };
    if (lanceer) {
      var dx = lanceer.x - muis.x, dy = lanceer.y - muis.y;
      if (dx * dx + dy * dy < 34 * 34) einde(true, "schip gebouwd en weggevlogen");
    }
  }
  function teken() {
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    for (var i = 0; i < 50; i++) bol((i * 61) % B, (i * 89) % H, 1.4);
    onderdelen.forEach(function (o, i) {
      ctx.fillStyle = "#22d3ee";
      if (i % 3 === 0) { ctx.fillRect(o.x - 8, o.y - 8, 16, 16); }
      else if (i % 3 === 1) { bol(o.x, o.y, 9); }
      else { ctx.beginPath(); ctx.moveTo(o.x, o.y - 10); ctx.lineTo(o.x + 10, o.y + 8); ctx.lineTo(o.x - 10, o.y + 8); ctx.closePath(); ctx.fill(); }
    });
    if (lanceer) {
      potlood("#4ade80", 3); ctx.beginPath(); ctx.arc(lanceer.x, lanceer.y, 26, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#4ade80"; ctx.font = "12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("START", lanceer.x, lanceer.y + 4);
    }
    ctx.save(); ctx.translate(muis.x, muis.y);
    ctx.fillStyle = verzameld >= 6 ? "#fbbf24" : "#64748b";
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(12, 10); ctx.lineTo(0, 4); ctx.lineTo(-12, 10); ctx.closePath(); ctx.fill();
    ctx.restore();
    voet.textContent = "Onderdelen: " + verzameld + " / 6";
  }
  function klaarBijTijd() { einde(verzameld >= 6, verzameld + " van 6 onderdelen verzameld"); }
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
