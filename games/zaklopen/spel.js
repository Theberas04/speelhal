// Zaklopen: hop in de zak naar de finish door links en rechts af te wisselen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 460;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var afstand, sprongen, laatsteKant, klaar, beginTijd, doel = 10, gen = 0, laatste = 0, stuiter;

  function nieuw() {
    afstand = 0; sprongen = 0; laatsteKant = ""; klaar = false; beginTijd = Date.now(); stuiter = 0;
    Speelhal.bezig(0); start();
  }

  function hop(kant) {
    if (klaar) return;
    if (!beginTijd) beginTijd = Date.now();
    if (laatsteKant === kant) return;
    laatsteKant = kant;
    afstand = Math.min(doel, afstand + 0.5);
    sprongen++; stuiter = 1;
    Speelhal.bezig(Math.round(afstand * 10) / 10);
    if (afstand >= doel) stop();
  }

  function stap(dt) {
    if (stuiter > 0) stuiter = Math.max(0, stuiter - dt * 4);
  }

  function teken() {
    ctx.fillStyle = "#bfe3ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#7c9a4f"; ctx.fillRect(0, H - 90, B, 90);
    // parcours met finish
    ctx.fillStyle = "#ffffff";
    for (var i = 0; i < 4; i++) ctx.fillRect(40 + i * 80, H - 100, 8, 24);
    ctx.fillStyle = "#1b1f2a";
    ctx.fillRect(B - 60, H - 200, 6, 110);
    for (var r = 0; r < 4; r++) for (var k = 0; k < 4; k++) {
      ctx.fillStyle = (r + k) % 2 ? "#1b1f2a" : "#ffffff";
      ctx.fillRect(B - 54 + k * 14, H - 200 + r * 14, 14, 14);
    }
    var px = 40 + (B - 120) * (afstand / doel);
    var py = H - 90 - Math.abs(Math.sin(stuiter * Math.PI)) * 24;
    ctx.fillStyle = "#b5793a";
    ctx.beginPath(); ctx.roundRect(px - 16, py - 40, 32, 46, 8); ctx.fill();
    ctx.fillStyle = "#8a5a2a";
    ctx.beginPath(); ctx.roundRect(px - 16, py + 4, 32, 12, 4); ctx.fill();
    ctx.fillStyle = "#f2c14e";
    ctx.beginPath(); ctx.arc(px, py - 52, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(px - 4, py - 55, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px + 4, py - 55, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("sprongen " + sprongen, B / 2, 34);
    ctx.font = "600 14px system-ui";
    ctx.fillText("wissel links en rechts af om te huppen", B / 2, 56);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 60 - (Date.now() - beginTijd) / 1000) * 10,
      tijdMs: Date.now() - beginTijd, zetten: sprongen, gewonnen: true,
      detail: "de finish gehaald in " + sprongen + " sprongen" });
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
    if (e.key === "ArrowLeft") hop("links");
    if (e.key === "ArrowRight") hop("rechts");
  });
  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    hop((e.clientX - r.left) < r.width / 2 ? "links" : "rechts");
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
