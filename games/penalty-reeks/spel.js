// Penalty reeks: schiet vijf penalty's langs de keeper.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var doel = { x: 60, y: 90, b: B - 120, h: 200 };
  var keeper, bal, beurt, gescoord, laatsteUit, wachten, klaar, beginTijd, gen = 0, laatste = 0;

  function nieuw() {
    keeper = { x: B / 2, richting: 1 };
    bal = { x: B / 2, y: H - 70 };
    beurt = 0; gescoord = 0; laatsteUit = ""; wachten = 0;
    klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); start();
  }

  function schiet(px) {
    if (klaar || wachten > 0) return;
    beurt++;
    var zoneDoel = Math.floor((px - doel.x) / (doel.b / 3));
    zoneDoel = Math.max(0, Math.min(2, zoneDoel));
    var zoneKeeper = Math.floor(Math.random() * 3);
    // de keeper duikt naar dezelfde zone: dan is het een redding
    keeper.bestemming = doel.x + (zoneKeeper + 0.5) * (doel.b / 3);
    bal.doelX = doel.x + (zoneDoel + 0.5) * (doel.b / 3);
    bal.vliegt = true; bal.t = 0;
    if (zoneDoel === zoneKeeper) laatsteUit = "gered"; else laatsteUit = "goal";
    wachten = 1.0;
  }

  function stap(dt) {
    if (wachten > 0) {
      wachten -= dt;
      if (bal.vliegt) {
        bal.t = Math.min(1, bal.t + dt * 2);
        bal.x = bal.x + (bal.doelX - bal.x) * 0.12 + (B / 2 - bal.x) * 0.02;
        bal.y = H - 70 - bal.t * (H - 70 - doel.y - 40);
      }
      keeper.x = keeper.x + (keeper.bestemming - keeper.x) * 0.12;
      if (wachten <= 0) {
        if (laatsteUit === "goal") { gescoord++; Speelhal.bezig(gescoord * 100); }
        bal.vliegt = false;
        if (beurt >= 5) return stop();
        bal = { x: B / 2, y: H - 70 }; keeper.x = B / 2;
      }
    }
  }

  function teken() {
    ctx.fillStyle = "#3f8f3a"; ctx.fillRect(0, 0, B, H);
    // doel met net
    ctx.fillStyle = "#f2f5f8"; ctx.fillRect(doel.x - 6, doel.y - 6, doel.b + 12, doel.h + 12);
    ctx.strokeStyle = "#c9cdd8"; ctx.lineWidth = 1;
    for (var i = 0; i <= 8; i++) {
      ctx.beginPath(); ctx.moveTo(doel.x + i * doel.b / 8, doel.y); ctx.lineTo(doel.x + i * doel.b / 8, doel.y + doel.h); ctx.stroke();
    }
    for (var j = 0; j <= 6; j++) {
      ctx.beginPath(); ctx.moveTo(doel.x, doel.y + j * doel.h / 6); ctx.lineTo(doel.x + doel.b, doel.y + j * doel.h / 6); ctx.stroke();
    }
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 6;
    ctx.strokeRect(doel.x - 3, doel.y - 3, doel.b + 6, doel.h + 6);
    // keeper
    ctx.fillStyle = "#eab308";
    ctx.beginPath(); ctx.roundRect(keeper.x - 18, doel.y + doel.h - 70, 36, 60, 8); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(keeper.x - 6, doel.y + doel.h - 78, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(keeper.x + 6, doel.y + doel.h - 78, 2.6, 0, Math.PI * 2); ctx.fill();
    // bal
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.arc(bal.x, bal.y, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a";
    ctx.beginPath(); ctx.arc(bal.x, bal.y, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("doelpunten " + gescoord + "  -  penalty " + Math.min(5, beurt) + "/5", B / 2, 34);
    ctx.font = "600 15px system-ui";
    ctx.fillText(laatsteUit === "goal" ? "goal!" : (laatsteUit === "gered" ? "gered door de keeper" : "tik om te schieten"),
      B / 2, H - 24);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: gescoord * 100, tijdMs: Date.now() - beginTijd, zetten: 5,
      gewonnen: gescoord >= 3, detail: gescoord + " van 5 penalty's benut" });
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
    schiet((e.clientX - r.left) * B / r.width);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
