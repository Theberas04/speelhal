// Hamerwerpen: zwaai de hamer op kracht en raak het doel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var grond = H - 70, kracht, laden, worpen, doelen, raak, hamer, klaar, beginTijd, maxWorpen = 3;
  var gen = 0, laatste = 0, vorigeTijd, doel;

  function nieuw() {
    kracht = 0; laden = false; worpen = 0; raak = 0; hamer = null;
    doel = { x: 150 + Math.random() * (B - 200), r: 30 };
    klaar = false; beginTijd = Date.now(); vorigeTijd = Date.now();
    Speelhal.bezig(0); start();
  }

  function los() {
    if (klaar || !laden || hamer) return;
    laden = false;
    var afstand = 40 + kracht * (B - 100);
    hamer = { x: 60, y: H - 120, doelX: 60 + afstand, t: 0, hoogte: 120 + kracht * 100 };
    worpen++;
    kracht = 0;
  }

  function stap(dt) {
    if (laden) kracht = Math.min(1, kracht + dt * 0.9);
    if (!hamer) return;
    hamer.t += dt * 1.2;
    if (hamer.t >= 1) {
      var landing = hamer.doelX, dx = Math.abs(landing - doel.x);
      if (dx < doel.r) { raak++; Speelhal.bezig(raak * 300); }
      hamer = null;
      if (raak >= 1 || worpen >= maxWorpen) return stop(raak >= 1, raak >= 1 ? "het doel geraakt" : "het doel gemist");
    }
  }

  function teken() {
    ctx.fillStyle = "#bfe3ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#7c9a4f"; ctx.fillRect(0, grond, B, H - grond);
    // het doel op de grond
    ctx.strokeStyle = "#e05252"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(doel.x, grond, doel.r, doel.r * 0.4, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "rgba(224,82,82,.2)"; ctx.fill();
    // de werper met de hamer
    var hx = 60, hy = H - 120;
    ctx.fillStyle = "#37414f";
    ctx.beginPath(); ctx.arc(hx, hy, 16, 0, Math.PI * 2); ctx.fill();
    var zwaai = laden ? Date.now() / 90 : 0;
    var bx = hx + Math.cos(zwaai) * 30, by = hy + Math.sin(zwaai) * 30;
    ctx.strokeStyle = "#6b4a2a"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(bx, by); ctx.stroke();
    ctx.fillStyle = "#8a8f9c";
    ctx.beginPath(); ctx.arc(bx, by, 9, 0, Math.PI * 2); ctx.fill();
    if (hamer) {
      var t = hamer.t;
      var px = 60 + (hamer.doelX - 60) * t;
      var py = H - 120 - Math.sin(t * Math.PI) * hamer.hoogte;
      ctx.strokeStyle = "#6b4a2a"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 16, py + 16); ctx.stroke();
      ctx.fillStyle = "#54606f";
      ctx.beginPath(); ctx.arc(px + 20, py + 20, 10, 0, Math.PI * 2); ctx.fill();
    }
    // krachtbalk
    ctx.fillStyle = "#e6e8f0"; ctx.fillRect(20, 24, B - 40, 14);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(20, 24, (B - 40) * kracht, 14);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 16px system-ui"; ctx.textAlign = "center";
    ctx.fillText("worpen " + worpen + "/" + maxWorpen + "  -  raak " + raak, B / 2, 58);
    ctx.font = "600 14px system-ui";
    ctx.fillText(laden ? "laat los om te werpen" : "houd ingedrukt om kracht op te bouwen", B / 2, 78);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: raak * 300, tijdMs: Date.now() - beginTijd, zetten: worpen,
      gewonnen: gewonnen, detail: detail });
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

  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); if (!hamer) laden = true; });
  doek.addEventListener("pointerup", function () { if (laden) los(); });
  document.addEventListener("keydown", function (e) { if (e.key === " " && !hamer) laden = true; });
  document.addEventListener("keyup", function (e) { if (e.key === " " && laden) los(); });
  void vorigeTijd; void doelen;

  window.spelOpnieuw = nieuw;
  nieuw();
})();
