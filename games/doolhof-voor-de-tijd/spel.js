// Doolhof voor de tijd: een doolhof met de klok erop. Haal de uitgang voor de tijd om is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 13, CEL = 30, RAND = 12, TIJD = 70;
  var muren, speler, klaar, rest, timer;
  var canvas = document.createElement("canvas");
  canvas.width = canvas.height = N * CEL + RAND * 2;
  var ctx = canvas.getContext("2d");
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(uitleg);

  function maakDoolhof() {
    muren = [];
    for (var i = 0; i < N * N; i++) muren.push({ n: true, e: true, s: true, w: true, gezien: false });
    var stapel = [0];
    muren[0].gezien = true;
    var budget = N * N * 6;
    while (stapel.length && budget-- > 0) {
      var cur = stapel[stapel.length - 1], r = Math.floor(cur / N), c = cur % N;
      var opties = [];
      if (r > 0 && !muren[cur - N].gezien) opties.push([cur - N, "n", "s"]);
      if (r < N - 1 && !muren[cur + N].gezien) opties.push([cur + N, "s", "n"]);
      if (c > 0 && !muren[cur - 1].gezien) opties.push([cur - 1, "w", "e"]);
      if (c < N - 1 && !muren[cur + 1].gezien) opties.push([cur + 1, "e", "w"]);
      if (!opties.length) { stapel.pop(); continue; }
      var k = opties[Math.floor(Math.random() * opties.length)];
      muren[cur][k[1]] = false; muren[k[0]][k[2]] = false; muren[k[0]].gezien = true;
      stapel.push(k[0]);
    }
  }

  function teken() {
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(RAND, RAND);
    ctx.strokeStyle = "#4b5563"; ctx.lineWidth = 3; ctx.lineCap = "round";
    for (var i = 0; i < N * N; i++) {
      var r = Math.floor(i / N), c = i % N, x = c * CEL, y = r * CEL;
      ctx.beginPath();
      if (muren[i].n) { ctx.moveTo(x, y); ctx.lineTo(x + CEL, y); }
      if (muren[i].w) { ctx.moveTo(x, y); ctx.lineTo(x, y + CEL); }
      if (muren[i].s) { ctx.moveTo(x, y + CEL); ctx.lineTo(x + CEL, y + CEL); }
      if (muren[i].e) { ctx.moveTo(x + CEL, y); ctx.lineTo(x + CEL, y + CEL); }
      ctx.stroke();
    }
    // uitgang
    ctx.fillStyle = "#d1fae5";
    ctx.fillRect((N - 1) * CEL + 4, (N - 1) * CEL + 4, CEL - 8, CEL - 8);
    // speler
    ctx.fillStyle = "#c0272d";
    ctx.beginPath();
    ctx.arc(speler.c * CEL + CEL / 2, speler.r * CEL + CEL / 2, CEL / 2 - 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(-RAND, -RAND);
    uitleg.textContent = "Tijd over: " + Math.ceil(rest) + " s";
  }

  function nieuw() {
    if (timer) clearInterval(timer);
    klaar = false; rest = TIJD;
    maakDoolhof();
    speler = { r: 0, c: 0 };
    Speelhal.bezig(0);
    teken();
    timer = setInterval(function () {
      if (klaar) return;
      rest -= 0.25;
      if (rest <= 0) { rest = 0; teken(); verlies(); return; }
      teken();
    }, 250);
  }

  function beweeg(dr, dc) {
    if (klaar) return;
    var i = speler.r * N + speler.c;
    if (dr === -1 && muren[i].n) return;
    if (dr === 1 && muren[i].s) return;
    if (dc === -1 && muren[i].w) return;
    if (dc === 1 && muren[i].e) return;
    speler.r += dr; speler.c += dc;
    Speelhal.bezig(Math.round((TIJD - rest) * 10));
    teken();
    if (speler.r === N - 1 && speler.c === N - 1) win();
  }

  function win() {
    klaar = true; clearInterval(timer);
    var score = Math.round(rest * 20) + 1000;
    Speelhal.klaar({ score: score, tijdMs: (TIJD - rest) * 1000, gewonnen: true, detail: "uitgang gehaald met " + Math.ceil(rest) + " s over" });
  }
  function verlies() {
    klaar = true; clearInterval(timer);
    Speelhal.klaar({ score: 0, gewonnen: false, detail: "de tijd was om" });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") beweeg(-1, 0);
    else if (e.key === "ArrowDown") beweeg(1, 0);
    else if (e.key === "ArrowLeft") beweeg(0, -1);
    else if (e.key === "ArrowRight") beweeg(0, 1);
  });
  var begin = null;
  canvas.addEventListener("touchstart", function (e) { begin = e.touches[0]; }, { passive: true });
  canvas.addEventListener("touchend", function (e) {
    if (!begin) return;
    var t = e.changedTouches[0], dx = t.clientX - begin.clientX, dy = t.clientY - begin.clientY;
    begin = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) beweeg(0, dx > 0 ? 1 : -1);
    else beweeg(dy > 0 ? 1 : -1, 0);
  }, { passive: true });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
