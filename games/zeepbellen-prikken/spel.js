// Zeepbellen prikken: prik alle zeepbellen uiteen zo snel als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var bellen, klaar, beginTijd, doel = 20, gen = 0, laatste = 0, kleine, straal, over, alle;

  function nieuw() {
    bellen = []; klaar = false; beginTijd = 0; over = 0; alle = [];
    for (var i = 0; i < doel; i++) {
      var b = { x: 30 + Math.random() * (B - 60), y: 40 + Math.random() * (H - 80),
        r: 16 + Math.random() * 16, v: 8 + Math.random() * 26, dood: false };
      bellen.push(b); alle.push(b);
    }
    Speelhal.bezig(0); start();
  }

  function prik(px, py) {
    if (klaar) return;
    if (!beginTijd) beginTijd = Date.now();
    for (var i = 0; i < bellen.length; i++) {
      var b = bellen[i], dx = b.x - px, dy = b.y - py;
      if (dx * dx + dy * dy <= b.r * b.r) {
        b.dood = true; bellen.splice(i, 1); over++;
        Speelhal.bezig(over);
        if (over >= doel) return stop();
        return;
      }
    }
  }

  function stap(dt) {
    bellen.forEach(function (b) {
      b.y -= b.v * dt;
      b.x += Math.sin(b.y / 40 + b.r) * 12 * dt;
      if (b.y + b.r < 0) b.y = H + b.r;
      b.x = Math.max(b.r, Math.min(B - b.r, b.x));
    });
  }

  function teken() {
    ctx.fillStyle = "#e9f7ff"; ctx.fillRect(0, 0, B, H);
    alle.forEach(function (b) {
      if (b.dood) return;
      var lg = ctx.createRadialGradient(b.x - b.r / 3, b.y - b.r / 3, 2, b.x, b.y, b.r);
      lg.addColorStop(0, "rgba(255,255,255,.95)");
      lg.addColorStop(1, "rgba(120,200,255,.35)");
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(90,170,230,.7)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("geprikt " + over + "/" + doel, B / 2, 30);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 100 - (Date.now() - beginTijd) / 1000),
      tijdMs: Date.now() - beginTijd, gewonnen: true, detail: "alle bellen geprikt" });
  }

  function start() {
    laatste = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      stap(dt); teken();
      requestAnimationFrame(lus);
    });
  }

  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    prik((e.clientX - r.left) * B / r.width, (e.clientY - r.top) * H / r.height);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
