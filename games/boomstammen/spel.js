// Boomstammen: kap de stam door en ontwijk de takken die uitsteken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var MID = B / 2, STAM = 84, rijHoogte = 54;
  var rijen, rij, zijde, score, klaar, beginTijd, doel = 30, gen = 0, laatste = 0, klok;

  function nieuw() {
    rijen = [];
    for (var i = 0; i < 40; i++) rijen.push(Math.random() < 0.7 ? (Math.random() < 0.5 ? 0 : 1) : -1);
    rij = 0; zijde = 0; score = 0; klaar = false; beginTijd = Date.now(); klok = 0;
    Speelhal.bezig(0); start();
  }

  function kap(nieuweZijde) {
    if (klaar) return;
    zijde = nieuweZijde;
    rij++;
    if (rij >= rijen.length) rijen.push(Math.random() < 0.7 ? (Math.random() < 0.5 ? 0 : 1) : -1);
    score++; Speelhal.bezig(score);
    if (rijen[rij] === zijde) return stop(false, "tegen een tak gehakt");
    if (score >= doel) return stop(true, "de stam doorgehakt");
  }

  function stap(dt) {
    klok += dt;
    if (klok >= 30) stop(false, "de tijd is om");
  }

  function teken() {
    ctx.fillStyle = "#a8dcc0"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#8a5a33";
    ctx.fillRect(MID - STAM / 2, 0, STAM, H);
    ctx.fillStyle = "#7a4d2a";
    for (var y = 0; y < H; y += 26) ctx.fillRect(MID - STAM / 2, y, STAM, 2);
    // takken van boven naar beneden; de stam schuift op met de rijen
    for (var r = -1; r < 12; r++) {
      var rr = rij + r;
      if (rr < 0 || rr >= rijen.length) continue;
      var yPos = H - 60 - r * rijHoogte;
      var tak = rijen[rr];
      if (tak === 0) {
        ctx.fillStyle = "#4d7a3a";
        ctx.beginPath(); ctx.moveTo(MID - STAM / 2, yPos);
        ctx.lineTo(MID - STAM / 2 - 70, yPos - 12);
        ctx.lineTo(MID - STAM / 2 - 70, yPos + 14); ctx.fill();
      } else if (tak === 1) {
        ctx.fillStyle = "#4d7a3a";
        ctx.beginPath(); ctx.moveTo(MID + STAM / 2, yPos);
        ctx.lineTo(MID + STAM / 2 + 70, yPos - 12);
        ctx.lineTo(MID + STAM / 2 + 70, yPos + 14); ctx.fill();
      }
    }
    // de kapper onderaan
    var kx = zijde === 0 ? MID - STAM / 2 - 26 : MID + STAM / 2 + 26;
    ctx.fillStyle = "#e08a1e";
    ctx.beginPath(); ctx.arc(kx, H - 60, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(kx - 5, H - 64, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(kx + 5, H - 64, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("gehakt " + score + "/" + doel + "  -  " + Math.max(0, Math.ceil(30 - klok)) + "s", MID, 34);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: score, gewonnen: gewonnen, detail: detail });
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" || e.key === "a") kap(0);
    if (e.key === "ArrowRight") kap(1);
  });
  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    kap((e.clientX - r.left) < r.width / 2 ? 0 : 1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
