// Ruimteschietspel: schiet de aanvallers uit de lucht.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 440, H = 520;
  var doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  doek.style.cssText = "width:100%;max-width:440px;touch-action:none";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of door te slepen; spatie of tik om te schieten.";
  vlak.appendChild(klad);
  var schip, kogels, aliens, vijandKogels, score, loop, klaar, richting, vuurWacht, golf;

  function nieuweGolf() {
    aliens = [];
    golf++;
    var rijen = 4, kols = 7;
    for (var r = 0; r < rijen; r++) for (var k = 0; k < kols; k++) {
      aliens.push({ x: 40 + k * 52, y: 50 + r * 40, levend: true, kleur: ["#ef5350", "#7c3aed", "#2563eb", "#0f9d58"][r] });
    }
    richting = 1;
  }

  function nieuw() {
    schip = { x: B / 2, y: H - 36, b: 34 };
    kogels = []; vijandKogels = []; score = 0; klaar = false; vuurWacht = 0; golf = 0;
    nieuweGolf();
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 1000 / 60);
  }

  function schiet() {
    if (klaar || vuurWacht > 0) return;
    kogels.push({ x: schip.x, y: schip.y - 16 });
    vuurWacht = 12;
  }

  function stap() {
    if (klaar) return;
    if (vuurWacht > 0) vuurWacht--;
    kogels.forEach(function (k) { k.y -= 8; });
    kogels = kogels.filter(function (k) { return k.y > -10; });
    var levend = aliens.filter(function (a) { return a.levend; });
    var rand = false;
    levend.forEach(function (a) { a.x += richting * 1.4; if (a.x < 20 || a.x > B - 20) rand = true; });
    if (rand) { richting *= -1; levend.forEach(function (a) { a.y += 14; }); }
    // vijanden schieten af en toe
    if (levend.length && Math.random() < 0.02) {
      var s = levend[Math.floor(Math.random() * levend.length)];
      vijandKogels.push({ x: s.x, y: s.y + 12 });
    }
    vijandKogels.forEach(function (k) { k.y += 4.5; });
    vijandKogels = vijandKogels.filter(function (k) { return k.y < H + 10; });
    // treffers
    kogels.forEach(function (k) {
      levend.forEach(function (a) {
        if (a.levend && Math.abs(a.x - k.x) < 20 && Math.abs(a.y - k.y) < 16) {
          a.levend = false; k.y = -20; score += 10; Speelhal.bezig(score);
        }
      });
    });
    // geraakt door vijand
    vijandKogels.forEach(function (k) {
      if (Math.abs(k.x - schip.x) < 18 && Math.abs(k.y - schip.y) < 16) { k.y = H + 20; return einde(); }
    });
    // vijanden te ver
    if (levend.some(function (a) { return a.y > H - 60; })) return einde();
    if (!aliens.some(function (a) { return a.levend; })) { klad.textContent = "Golf " + golf + " vrij! Score " + score; nieuweGolf(); }
    teken();
  }

  function einde() {
    klaar = true; clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: false, detail: "golf " + golf });
  }

  function teken() {
    stift.fillStyle = "#0b1020"; stift.fillRect(0, 0, B, H);
    aliens.forEach(function (a) {
      if (!a.levend) return;
      stift.fillStyle = a.kleur; stift.beginPath();
      stift.ellipse ? stift.ellipse(a.x, a.y, 16, 11, 0, 0, Math.PI * 2) : stift.arc(a.x, a.y, 12, 0, Math.PI * 2);
      stift.fill();
      stift.fillStyle = "#0b1020";
      stift.beginPath(); stift.arc(a.x - 5, a.y - 2, 2.4, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(a.x + 5, a.y - 2, 2.4, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#e8f0ff";
    kogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y - 10, 4, 14); });
    stift.fillStyle = "#ff8a8a";
    vijandKogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y - 6, 4, 12); });
    stift.fillStyle = "#5fe0b8";
    stift.beginPath();
    stift.moveTo(schip.x, schip.y - 18); stift.lineTo(schip.x + 18, schip.y + 14);
    stift.lineTo(schip.x, schip.y + 6); stift.lineTo(schip.x - 18, schip.y + 14);
    stift.closePath(); stift.fill();
    stift.fillStyle = "#c7d2e8"; stift.font = "600 14px system-ui";
    stift.fillText("Score " + score + "  golf " + golf, 12, 24);
  }

  function verplaats(clientX) {
    var r = doek.getBoundingClientRect();
    schip.x = Math.max(20, Math.min(B - 20, (clientX - r.left) * (B / r.width)));
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") schip.x = Math.max(20, schip.x - 24);
    else if (e.key === "ArrowRight") schip.x = Math.min(B - 20, schip.x + 24);
    else if (e.key === " ") schiet();
  });
  doek.addEventListener("mousemove", function (e) { verplaats(e.clientX); });
  doek.addEventListener("mousedown", schiet);
  doek.addEventListener("touchmove", function (e) { verplaats(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
  doek.addEventListener("touchstart", function (e) { verplaats(e.touches[0].clientX); schiet(); }, { passive: true });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
