// Onderwater-bubbels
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

  var zuurstof, bellen, verzameld;
  function nieuw() {
    score = 0; klaar = false; vorige = 0; begin = Date.now(); zetten = 0; zuurstof = 100; bellen = []; verzameld = 0;
    Speelhal.bezig(0);
    requestAnimationFrame(lus);
  }
  function stap(dt) {
    var f = dt / 16;
    zuurstof -= dt / 1000 * 11;
    if (muis.y < 50) zuurstof = Math.min(100, zuurstof + dt / 1000 * 45);
    if (Math.random() < 0.05 * f) bellen.push({ x: rand(20, B - 20), y: H + 10, vy: rand(1.2, 2.4) });
    bellen.forEach(function (b) { b.y -= b.vy * f; });
    bellen = bellen.filter(function (b) {
      var dx = b.x - muis.x, dy = b.y - muis.y;
      if (dx * dx + dy * dy < 24 * 24) { score += 10; verzameld++; zuurstof = Math.min(100, zuurstof + 4); meld(); return false; }
      return b.y > -10;
    });
    if (zuurstof <= 0) einde(false, "geen lucht meer");
    else if (verzameld >= 20) einde(true, "genoeg lucht verzameld");
  }
  function teken() {
    ctx.fillStyle = "#083344"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(56,189,248,0.15)"; ctx.fillRect(0, 0, B, 50);
    bellen.forEach(function (b) {
      potlood("#bae6fd", 2); ctx.beginPath(); ctx.arc(b.x, b.y, 9, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(186,230,253,0.4)"; ctx.fill();
    });
    ctx.fillStyle = "#f97316"; bol(muis.x, muis.y, 12);
    ctx.fillStyle = "#fed7aa"; bol(muis.x, muis.y - 14, 8);
    potlood("#facc15", 3); ctx.beginPath(); ctx.moveTo(muis.x, muis.y - 22); ctx.lineTo(muis.x, muis.y - 30); ctx.stroke();
    // zuurstofbalk
    ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(20, 16, B - 40, 14);
    ctx.fillStyle = zuurstof < 30 ? "#ef4444" : "#38bdf8"; ctx.fillRect(20, 16, (B - 40) * Math.max(0, zuurstof) / 100, 14);
    voet.textContent = "Bubbels: " + verzameld + " / 20. Ga naar boven voor lucht.";
  }
  function klaarBijTijd() { einde(verzameld >= 20, verzameld + " bubbels"); }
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
