// Raad het woord met plaatjes: herken de tekening en typ het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
function tekenBoek(c) {
    c.fillRect(90, 70, 180, 190); c.strokeRect(90, 70, 180, 190);
    c.beginPath(); c.moveTo(120, 70); c.lineTo(120, 260); c.stroke();
    c.beginPath(); c.moveTo(150, 120); c.lineTo(240, 120); c.moveTo(150, 150); c.lineTo(240, 150);
    c.moveTo(150, 180); c.lineTo(220, 180); c.stroke();
  }
  function tekenGum(c) {
    c.beginPath(); c.moveTo(90, 150); c.lineTo(190, 70); c.lineTo(270, 150); c.lineTo(170, 240); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(130, 190); c.lineTo(230, 110); c.stroke();
  }
  function tekenLiniaal(c) {
    c.fillRect(40, 130, 280, 60); c.strokeRect(40, 130, 280, 60);
    for (var i = 0; i < 9; i++) { var x = 60 + i * 30; c.beginPath(); c.moveTo(x, 130); c.lineTo(x, i % 2 ? 160 : 175); c.stroke(); }
  }
  function tekenPen(c) {
    c.fillRect(150, 60, 60, 180); c.strokeRect(150, 60, 60, 180);
    c.beginPath(); c.moveTo(150, 240); c.lineTo(210, 240); c.lineTo(180, 290); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(150, 60); c.lineTo(180, 30); c.lineTo(210, 60); c.closePath(); c.stroke();
  }
  function tekenPotlood(c) {
    c.beginPath(); c.moveTo(60, 260); c.lineTo(90, 230); c.lineTo(250, 70); c.lineTo(280, 100); c.lineTo(120, 260); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(60, 260); c.lineTo(90, 230); c.lineTo(120, 260); c.closePath(); c.fillStyle = "#a5b4fc"; c.fill(); c.stroke();
    c.fillStyle = "#3730a3";
  }
  function tekenSchaar(c) {
    c.beginPath(); c.moveTo(120, 70); c.lineTo(240, 210); c.lineTo(215, 235); c.lineTo(95, 95); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(240, 70); c.lineTo(120, 210); c.lineTo(145, 235); c.lineTo(265, 95); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(110, 245, 30, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(250, 245, 30, 0, Math.PI * 2); c.stroke();
  }
  var ITEMS = [
      { w: "potlood", d: tekenPotlood },
      { w: "pen", d: tekenPen },
      { w: "schaar", d: tekenSchaar },
      { w: "boek", d: tekenBoek },
      { w: "liniaal", d: tekenLiniaal },
      { w: "gum", d: tekenGum }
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
