// Raad het woord met plaatjes: herken de tekening en typ het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
function tekenBal(c) {
    c.beginPath(); c.arc(180, 170, 90, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(90, 170); c.lineTo(270, 170); c.moveTo(180, 80); c.lineTo(180, 260); c.stroke();
  }
  function tekenGlobe(c) {
    c.beginPath(); c.arc(180, 165, 95, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(180, 165, 42, 95, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(85, 165); c.lineTo(275, 165); c.stroke();
    c.beginPath(); c.moveTo(105, 115); c.lineTo(255, 115); c.moveTo(105, 215); c.lineTo(255, 215); c.stroke();
  }
  function tekenNoot(c) {
    c.beginPath(); c.ellipse(150, 220, 45, 32, -0.4, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(180, 205); c.lineTo(180, 60); c.stroke();
    c.beginPath(); c.moveTo(180, 60); c.quadraticCurveTo(240, 80, 220, 130); c.quadraticCurveTo(200, 100, 180, 100); c.closePath(); c.fill(); c.stroke();
  }
  function tekenOpenBoek(c) {
    c.beginPath(); c.moveTo(180, 90); c.lineTo(70, 70); c.lineTo(70, 235); c.lineTo(180, 255); c.lineTo(290, 235); c.lineTo(290, 70); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(180, 90); c.lineTo(180, 255); c.stroke();
  }
  function tekenPotlood(c) {
    c.beginPath(); c.moveTo(60, 260); c.lineTo(90, 230); c.lineTo(250, 70); c.lineTo(280, 100); c.lineTo(120, 260); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(60, 260); c.lineTo(90, 230); c.lineTo(120, 260); c.closePath(); c.fillStyle = "#a5b4fc"; c.fill(); c.stroke();
    c.fillStyle = "#3730a3";
  }
  function tekenRekenmachine(c) {
    c.fillRect(80, 40, 200, 240); c.strokeRect(80, 40, 200, 240);
    c.fillStyle = "#fff"; c.fillRect(100, 60, 160, 50); c.strokeRect(100, 60, 160, 50);
    c.fillStyle = "#3730a3";
    for (var r = 0; r < 3; r++) for (var k = 0; k < 3; k++) { c.fillRect(100 + k * 55, 140 + r * 45, 38, 30); c.strokeRect(100 + k * 55, 140 + r * 45, 38, 30); }
  }
  var ITEMS = [
      { w: "muziek", d: tekenNoot },
      { w: "gym", d: tekenBal },
      { w: "rekenen", d: tekenRekenmachine },
      { w: "aardrijkskunde", d: tekenGlobe },
      { w: "lezen", d: tekenOpenBoek },
      { w: "tekenen", d: tekenPotlood }
  ];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:480px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var doek, ctx, invoer, ronde, huidig, goed, klaar, start;

  function nieuw() {
    goed = 0; klaar = false; start = Date.now(); ronde = ITEMS.slice();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    doek = document.createElement("canvas");
    doek.width = 360; doek.height = 320;
    doek.style.cssText = "background:#fff;border-radius:12px;max-width:100%;touch-action:manipulation";
    ctx = doek.getContext("2d");
    invoer = document.createElement("input"); invoer.type = "text"; invoer.autocapitalize = "off";
    invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:13rem";
    invoer.placeholder = "welk woord?";
    var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Raden";
    knop.addEventListener("click", raad);
    kader.appendChild(doek); kader.appendChild(invoer); kader.appendChild(knop);
    volgend();
  }
  function volgend() {
    if (!ronde.length) return einde();
    huidig = ronde.shift();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 360, 320);
    ctx.fillStyle = "#c7d2fe"; ctx.strokeStyle = "#3730a3"; ctx.lineWidth = 5; ctx.lineJoin = "round";
    huidig.d(ctx);
    invoer.value = "";
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }
  function raad() {
    if (klaar || !huidig) return;
    if (invoer.value.trim().toLowerCase() === huidig.w) { goed++; Speelhal.bezig(goed * 10); klad.textContent = "Goed!"; volgend(); }
    else { invoer.value = ""; klad.textContent = "Nog niet..."; }
  }
  function einde() {
    klaar = true; kader.innerHTML = ""; klad.textContent = "Klaar: " + goed + " van " + ITEMS.length + " goed.";
    Speelhal.klaar({ score: goed * 10, tijdMs: Date.now() - start, zetten: goed, gewonnen: goed >= ITEMS.length - 1,
      detail: goed + " van " + ITEMS.length + " tekeningen geraden" });
  }
  invoer = null;
  window.spelOpnieuw = nieuw;
  nieuw();
})();
