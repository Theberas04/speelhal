// Vliegen met een straaljager -- schiet en ontwijk tegelijk.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var THEMA = "lucht";
  var KLEUR_SPELER = "#2563eb";
  var KLEUR_VIJAND = "#dc2626";
  var VORM = "driehoek";
  var B = 380, H = 520;
  var canvas = document.createElement("canvas");
  canvas.width = B; canvas.height = H;
  canvas.style.width = "min(380px, 94vw)"; canvas.style.height = "auto";
  canvas.style.touchAction = "none";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var kop = document.createElement("p");
  kop.className = "klad";
  kop.textContent = "Sleep of gebruik pijltjes om te sturen; er wordt automatisch geschoten.";
  vlak.appendChild(kop);

  var speler, doelX, kogels, vijanden, score, levens, klaar, loop, vorige, teller, schietTeller, startTijd;

  function nieuw() {
    speler = { x: B / 2, y: H - 46, w: 34 };
    doelX = speler.x; kogels = []; vijanden = []; score = 0; levens = 3;
    klaar = false; teller = 55; schietTeller = 0; startTijd = Date.now();
    Speelhal.bezig(0);
    if (loop) cancelAnimationFrame(loop);
    vorige = performance.now();
    loop = requestAnimationFrame(stap);
  }

  function spawn() {
    var r = 15 + Math.random() * 8;
    vijanden.push({ x: 30 + Math.random() * (B - 60), y: -30, r: r, zig: Math.random() < 0.5 ? 1 : -1 });
  }

  function stap(nu) {
    if (klaar) return;
    var dt = Math.min(34, nu - vorige) / 16.7; vorige = nu; teller += dt; schietTeller += dt;
    speler.x += (doelX - speler.x) * 0.25;
    speler.x = Math.max(24, Math.min(B - 24, speler.x));
    var s = 3.2 * dt;
    var interval = Math.max(30, 70 - score * 0.05);
    if (teller > interval) { teller = 0; spawn(); }
    if (schietTeller > 13) { schietTeller = 0; kogels.push({ x: speler.x, y: speler.y - 20 }); }
    for (var i = 0; i < kogels.length; i++) kogels[i].y -= 9 * dt;
    kogels = kogels.filter(function (k) { return k.y > -20; });
    for (var i = 0; i < vijanden.length; i++) {
      var v = vijanden[i];
      v.y += s;
      v.x += v.zig * 0.6 * dt;
      if (v.x < 20 || v.x > B - 20) v.zig *= -1;
    }
    for (var i = kogels.length - 1; i >= 0; i--) {
      for (var j = vijanden.length - 1; j >= 0; j--) {
        var k = kogels[i], v = vijanden[j];
        if (Math.abs(k.x - v.x) < v.r + 4 && Math.abs(k.y - v.y) < v.r + 6) {
          kogels.splice(i, 1); vijanden.splice(j, 1); score += 10; Speelhal.bezig(score); break;
        }
      }
    }
    for (var j = vijanden.length - 1; j >= 0; j--) {
      var v = vijanden[j];
      if (v.y > H - 30) {
        vijanden.splice(j, 1); levens--;
        if (levens <= 0) { val(); return; }
      }
    }
    teken();
    loop = requestAnimationFrame(stap);
  }

  function teken() {
    ctx.clearRect(0, 0, B, H);
    ctx.fillStyle = THEMA === "ruimte" ? "#0b1026" : (THEMA === "tank" ? "#dfe6d5" : "#cfe8ff");
    ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = KLEUR_VIJAND;
    for (var i = 0; i < vijanden.length; i++) {
      var v = vijanden[i];
      ctx.beginPath();
      if (VORM === "ufo") {
        ctx.ellipse(v.x, v.y, v.r + 4, v.r * 0.6, 0, 0, Math.PI * 2);
      } else if (VORM === "tank") {
        ctx.rect(v.x - v.r, v.y - v.r * 0.6, v.r * 2, v.r * 1.2);
      } else {
        ctx.moveTo(v.x, v.y + v.r);
        ctx.lineTo(v.x - v.r, v.y - v.r);
        ctx.lineTo(v.x + v.r, v.y - v.r);
      }
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "#fde047";
    for (var i = 0; i < kogels.length; i++) ctx.fillRect(kogels[i].x - 2, kogels[i].y - 8, 4, 12);
    ctx.fillStyle = KLEUR_SPELER;
    ctx.beginPath();
    if (VORM === "tank") {
      ctx.rect(speler.x - 18, speler.y - 12, 36, 22);
    } else {
      ctx.moveTo(speler.x, speler.y - 22);
      ctx.lineTo(speler.x - 18, speler.y + 14);
      ctx.lineTo(speler.x + 18, speler.y + 14);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffffff";
    for (var l = 0; l < levens; l++) ctx.fillRect(12 + l * 18, 12, 12, 12);
  }

  function val() {
    klaar = true;
    if (loop) cancelAnimationFrame(loop);
    Speelhal.klaar({
      score: score,
      tijdMs: Date.now() - startTijd,
      gewonnen: false,
      detail: "je schoot " + (score / 10) + " vijanden neer"
    });
  }

  function naarCanvas(cx) {
    var r = canvas.getBoundingClientRect();
    doelX = Math.max(24, Math.min(B - 24, (cx - r.left) / r.width * B));
  }
  canvas.addEventListener("pointerdown", function (e) { naarCanvas(e.clientX); });
  canvas.addEventListener("pointermove", function (e) { if (e.buttons) naarCanvas(e.clientX); });
  canvas.addEventListener("touchmove", function (e) { naarCanvas(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") doelX = Math.max(24, doelX - 40);
    else if (e.key === "ArrowRight") doelX = Math.min(B - 24, doelX + 40);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
