// Torens verdedigen -- zet torens neer en houd de vijand tegen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 380, H = 430;
  var canvas = document.createElement("canvas");
  canvas.width = B; canvas.height = H;
  canvas.style.width = "min(380px, 94vw)"; canvas.style.height = "auto";
  canvas.style.touchAction = "none";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var kop = document.createElement("p");
  kop.className = "klad";
  kop.textContent = "Tik op een plek met een rondje om een toren te bouwen. Vijanden lopen langs de weg.";
  vlak.appendChild(kop);

  var PAD = [[0, 70], [300, 70], [300, 180], [60, 180], [60, 300], [380, 300]];
  var SLOTS = [[150, 120], [150, 250], [330, 250], [150, 370], [300, 370]];
  var LEN = [], totaal = 0;
  (function () {
    for (var i = 0; i < PAD.length - 1; i++) {
      var dx = PAD[i + 1][0] - PAD[i][0], dy = PAD[i + 1][1] - PAD[i][1];
      var l = Math.sqrt(dx * dx + dy * dy);
      LEN.push(totaal); totaal += l;
    }
  })();

  var vijanden, torens, kogels, score, geld, levens, klaar, loop, vorige, teller, startTijd;

  function puntOp(d) {
    if (d >= totaal) return { x: PAD[PAD.length - 1][0], y: PAD[PAD.length - 1][1] };
    for (var i = LEN.length - 1; i >= 0; i--) {
      if (d >= LEN[i]) {
        var t = (d - LEN[i]) / ((LEN[i + 1] || totaal) - LEN[i]);
        return { x: PAD[i][0] + (PAD[i + 1][0] - PAD[i][0]) * t, y: PAD[i][1] + (PAD[i + 1][1] - PAD[i][1]) * t };
      }
    }
    return { x: PAD[0][0], y: PAD[0][1] };
  }

  function nieuw() {
    vijanden = []; torens = []; kogels = []; score = 0; geld = 60; levens = 5;
    klaar = false; teller = 0; startTijd = Date.now();
    Speelhal.bezig(0);
    if (loop) cancelAnimationFrame(loop);
    vorige = performance.now();
    loop = requestAnimationFrame(stap);
  }

  function stap(nu) {
    if (klaar) return;
    var dt = Math.min(34, nu - vorige) / 16.7; vorige = nu; teller += dt;
    var golf = Math.max(40, 100 - score * 0.06);
    if (teller > golf) { teller = 0; vijanden.push({ d: 0, hp: 2, sp: 0.7 + Math.random() * 0.4 }); }
    for (var i = 0; i < vijanden.length; i++) vijanden[i].d += vijanden[i].sp * dt;
    for (var i = vijanden.length - 1; i >= 0; i--) {
      if (vijanden[i].d >= totaal) { vijanden.splice(i, 1); levens--; if (levens <= 0) { val(); return; } }
    }
    for (var t = 0; t < torens.length; t++) {
      var to = torens[t]; to.cd -= dt;
      if (to.cd <= 0) {
        var dichtst = null, dd = 1e9;
        for (var i = 0; i < vijanden.length; i++) {
          var p = puntOp(vijanden[i].d);
          var af = Math.abs(p.x - to.x) + Math.abs(p.y - to.y);
          if (af < 110 && af < dd) { dd = af; dichtst = vijanden[i]; }
        }
        if (dichtst) { to.cd = 32; kogels.push({ x: to.x, y: to.y, doel: dichtst }); }
      }
    }
    for (var i = kogels.length - 1; i >= 0; i--) {
      var k = kogels[i];
      if (vijanden.indexOf(k.doel) < 0) { kogels.splice(i, 1); continue; }
      var pt = puntOp(k.doel.d);
      k.x += (pt.x - k.x) * 0.35; k.y += (pt.y - k.y) * 0.35;
      if (Math.abs(k.x - pt.x) < 6 && Math.abs(k.y - pt.y) < 6) {
        k.doel.hp--; kogels.splice(i, 1);
        if (k.doel.hp <= 0) {
          vijanden.splice(vijanden.indexOf(k.doel), 1);
          score += 10; geld += 12; Speelhal.bezig(score);
        }
      }
    }
    teken();
    loop = requestAnimationFrame(stap);
  }

  function teken() {
    ctx.clearRect(0, 0, B, H);
    ctx.fillStyle = "#f1f5e8"; ctx.fillRect(0, 0, B, H);
    ctx.strokeStyle = "#b7c48f"; ctx.lineWidth = 34; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(PAD[0][0], PAD[0][1]);
    for (var i = 1; i < PAD.length; i++) ctx.lineTo(PAD[i][0], PAD[i][1]);
    ctx.stroke();
    for (var s = 0; s < SLOTS.length; s++) {
      var bezet = false;
      for (var t = 0; t < torens.length; t++) if (torens[t].x === SLOTS[s][0] && torens[t].y === SLOTS[s][1]) bezet = true;
      if (!bezet) {
        ctx.beginPath(); ctx.arc(SLOTS[s][0], SLOTS[s][1], 12, 0, Math.PI * 2);
        ctx.strokeStyle = "#6b7280"; ctx.lineWidth = 2; ctx.stroke();
      }
    }
    for (var t = 0; t < torens.length; t++) {
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(torens[t].x - 12, torens[t].y - 12, 24, 24);
      ctx.beginPath(); ctx.arc(torens[t].x, torens[t].y, 6, 0, Math.PI * 2); ctx.fillStyle = "#bfdbfe"; ctx.fill();
    }
    for (var i = 0; i < vijanden.length; i++) {
      var p = puntOp(vijanden[i].d);
      ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
      ctx.fillStyle = vijanden[i].hp > 1 ? "#dc2626" : "#f59e0b"; ctx.fill();
    }
    for (var i = 0; i < kogels.length; i++) { ctx.fillStyle = "#111827"; ctx.fillRect(kogels[i].x - 3, kogels[i].y - 3, 6, 6); }
    ctx.fillStyle = "#111827"; ctx.font = "16px system-ui";
    ctx.fillText("Geld: " + geld + "   Levens: " + levens, 12, 24);
  }

  function val() {
    klaar = true;
    if (loop) cancelAnimationFrame(loop);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - startTijd, gewonnen: false, detail: "je hield " + (score / 10) + " vijanden tegen" });
  }

  canvas.addEventListener("pointerdown", function (e) {
    if (klaar) return;
    var r = canvas.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * B, y = (e.clientY - r.top) / r.height * H;
    for (var s = 0; s < SLOTS.length; s++) {
      var sx = SLOTS[s][0], sy = SLOTS[s][1];
      if (Math.abs(x - sx) < 24 && Math.abs(y - sy) < 24) {
        var bezet = false;
        for (var t = 0; t < torens.length; t++) if (torens[t].x === sx && torens[t].y === sy) bezet = true;
        if (!bezet && geld >= 20) { torens.push({ x: sx, y: sy, cd: 0 }); geld -= 20; teken(); }
        return;
      }
    }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
