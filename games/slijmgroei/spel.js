// Slijmgroei: eet bolletjes en groei zo groot als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 560, H = 400;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg met je muis of vinger. Eet de kleine bolletjes; een grotere slijmbal eet jou op.";
  vlak.appendChild(klad);

  var speler, doel, brokjes, vijanden, klaar, raf = 0, laatste = 0;

  function nieuw() {
    speler = { x: B / 2, y: H / 2, r: 12 };
    doel = { x: B / 2, y: H / 2 };
    brokjes = []; vijanden = []; klaar = false; laatste = 0;
    for (var i = 0; i < 60; i++) brokjes.push({ x: Math.random() * B, y: Math.random() * H, r: 4 + Math.random() * 3 });
    for (var j = 0; j < 8; j++) vijanden.push({
      x: Math.random() * B, y: Math.random() * H, r: 8 + Math.random() * 26,
      vx: (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.5) * 1.6
    });
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function nieuwBrokje(b) { b.x = Math.random() * B; b.y = Math.random() * H; b.r = 4 + Math.random() * 3; }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    speler.x += (doel.x - speler.x) * 0.12 * dt;
    speler.y += (doel.y - speler.y) * 0.12 * dt;
    speler.x = Math.max(speler.r, Math.min(B - speler.r, speler.x));
    speler.y = Math.max(speler.r, Math.min(H - speler.r, speler.y));
    brokjes.forEach(function (b) {
      if (afstand(speler, b) < speler.r) { speler.r += 0.35; nieuwBrokje(b); Speelhal.bezig(Math.floor(speler.r)); }
    });
    vijanden.forEach(function (v) {
      v.x += v.vx * dt; v.y += v.vy * dt;
      if (v.x < v.r || v.x > B - v.r) v.vx *= -1;
      if (v.y < v.r || v.y > H - v.r) v.vy *= -1;
      var d = afstand(speler, v);
      if (d < Math.max(speler.r, v.r)) {
        if (v.r > speler.r + 2) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: Math.floor(speler.r), gewonnen: false, detail: "opgegeten door een grotere bal" }); }
        else if (speler.r > v.r + 2) { speler.r += v.r * 0.25; Speelhal.bezig(Math.floor(speler.r)); v.x = Math.random() * B; v.y = Math.random() * H; v.r = 8 + Math.random() * 26; }
      }
    });
  }
  function afstand(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y)); }

  function teken() {
    stift.fillStyle = "#0e1420"; stift.fillRect(0, 0, B, H);
    stift.strokeStyle = "rgba(255,255,255,0.05)";
    for (var x = 0; x < B; x += 40) { stift.beginPath(); stift.moveTo(x, 0); stift.lineTo(x, H); stift.stroke(); }
    for (var y = 0; y < H; y += 40) { stift.beginPath(); stift.moveTo(0, y); stift.lineTo(B, y); stift.stroke(); }
    brokjes.forEach(function (b) { stift.fillStyle = ["#f4a51c", "#2f9de0", "#e23b3b", "#7fd17f"][Math.floor(b.x + b.y) % 4]; stift.beginPath(); stift.arc(b.x, b.y, b.r, 0, Math.PI * 2); stift.fill(); });
    vijanden.forEach(function (v) { stift.fillStyle = v.r > speler.r ? "#c0392b" : "#8e44ad"; stift.beginPath(); stift.arc(v.x, v.y, v.r, 0, Math.PI * 2); stift.fill(); });
    stift.fillStyle = "#4caf50"; stift.beginPath(); stift.arc(speler.x, speler.y, speler.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1f7a24"; stift.beginPath(); stift.arc(speler.x, speler.y, speler.r * 0.6, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Grootte " + Math.floor(speler.r), 14, 26);
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    var q = e.touches ? e.touches[0] : e;
    return { x: (q.clientX - r.left) * B / r.width, y: (q.clientY - r.top) * H / r.height };
  }
  doek.addEventListener("pointermove", function (e) { doel = punt(e); });
  doek.addEventListener("pointerdown", function (e) { doel = punt(e); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
