// Draaiend rad: stop het draaiende rad precies op het rode vak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 420;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var VAKKEN = 12, hoek, snelheid, doelvak, ronde, raak, klaar, beginTijd, gen = 0, laatste = 0, wachtend;

  function nieuw() {
    hoek = 0; snelheid = 4 + Math.random() * 2; doelvak = Math.floor(Math.random() * VAKKEN);
    ronde = 0; raak = 0; klaar = false; beginTijd = Date.now(); wachtend = true;
    Speelhal.bezig(0); start();
  }

  function volgendeRonde() {
    ronde++;
    if (ronde >= 5) return stop();
    doelvak = Math.floor(Math.random() * VAKKEN);
    snelheid = 4 + Math.random() * 2 + ronde * 0.8;
    wachtend = true;
  }

  function stop(reden) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: raak, tijdMs: Date.now() - beginTijd, zetten: ronde,
      gewonnen: raak >= 3, detail: "raak " + raak + " van 5" });
  }

  function mik() {
    if (klaar || !wachtend) return;
    wachtend = false;
    var wijzer = ((-Math.PI / 2) - hoek) % (Math.PI * 2);
    if (wijzer < 0) wijzer += Math.PI * 2;
    var treffer = Math.floor(wijzer / (Math.PI * 2 / VAKKEN));
    if (treffer === doelvak) { raak++; Speelhal.bezig(raak); }
    setTimeout(volgendeRonde, 500);
  }

  function stap(dt) {
    if (wachtend) hoek += snelheid * dt;
  }

  function teken() {
    ctx.fillStyle = "#111827"; ctx.fillRect(0, 0, B, H);
    var cx = B / 2, cy = H / 2 + 10, R = 150;
    for (var i = 0; i < VAKKEN; i++) {
      var a0 = hoek + i * Math.PI * 2 / VAKKEN, a1 = a0 + Math.PI * 2 / VAKKEN;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath();
      ctx.fillStyle = i === doelvak ? "#ef4444" : (i % 2 ? "#334155" : "#475569");
      ctx.fill();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fillStyle = "#111827"; ctx.fill();
    ctx.fillStyle = "#f6c445";
    ctx.beginPath(); ctx.moveTo(cx, cy - R - 6); ctx.lineTo(cx - 12, cy - R - 30);
    ctx.lineTo(cx + 12, cy - R - 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("raak " + raak + "   ronde " + (ronde + 1) + "/5", B / 2, 34);
    ctx.font = "600 14px system-ui"; ctx.fillStyle = "#c9d4e6";
    ctx.fillText(wachtend ? "tik om te stoppen op het rode vak" : "...", B / 2, H - 20);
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

  document.addEventListener("keydown", function (e) { if (e.key === " ") mik(); });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); mik(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
