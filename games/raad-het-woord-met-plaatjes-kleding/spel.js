// Raad het woord met plaatjes: kleding -- herken de tekening en typ het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [
    { w: "sok", d: tekenSok }, { w: "muts", d: tekenMuts }, { w: "trui", d: tekenTrui },
    { w: "laars", d: tekenLaars }, { w: "das", d: tekenDas }, { w: "broek", d: tekenBroek }
  ];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:480px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var doek, ctx, invoer, ronde, huidig, goed, klaar, start;

  function tekenSok(c) {
    c.beginPath(); c.moveTo(120, 40); c.lineTo(190, 40); c.lineTo(190, 170); c.lineTo(230, 200);
    c.lineTo(230, 240); c.lineTo(120, 240); c.lineTo(120, 40); c.closePath(); c.fill(); c.stroke();
  }
  function tekenMuts(c) {
    c.beginPath(); c.arc(180, 170, 90, Math.PI, 0); c.lineTo(270, 190); c.lineTo(90, 190); c.closePath(); c.fill(); c.stroke();
    c.fillRect(80, 190, 200, 34); c.beginPath(); c.arc(180, 60, 26, 0, Math.PI * 2); c.fill(); c.stroke();
  }
  function tekenTrui(c) {
    c.beginPath(); c.moveTo(120, 100); c.lineTo(150, 70); c.lineTo(210, 70); c.lineTo(240, 100);
    c.lineTo(300, 140); c.lineTo(270, 190); c.lineTo(240, 165); c.lineTo(240, 280); c.lineTo(120, 280);
    c.lineTo(120, 165); c.lineTo(90, 190); c.lineTo(60, 140); c.closePath(); c.fill(); c.stroke();
  }
  function tekenLaars(c) {
    c.beginPath(); c.moveTo(140, 40); c.lineTo(220, 40); c.lineTo(220, 210); c.lineTo(280, 240);
    c.lineTo(280, 280); c.lineTo(140, 280); c.closePath(); c.fill(); c.stroke();
    c.fillRect(135, 250, 150, 34);
  }
  function tekenDas(c) {
    c.beginPath(); c.moveTo(180, 40); c.lineTo(210, 80); c.lineTo(195, 115); c.lineTo(180, 100);
    c.lineTo(165, 115); c.lineTo(150, 80); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(180, 100); c.lineTo(220, 140); c.lineTo(200, 280); c.lineTo(160, 280);
    c.lineTo(140, 140); c.closePath(); c.fill(); c.stroke();
  }
  function tekenBroek(c) {
    c.beginPath(); c.rect(120, 50, 160, 40); c.fill(); c.stroke();
    c.beginPath(); c.rect(120, 90, 65, 200); c.fill(); c.stroke();
    c.beginPath(); c.rect(215, 90, 65, 200); c.fill(); c.stroke();
  }

  function nieuw() {
    goed = 0; klaar = false; start = Date.now(); ronde = ITEMS.slice();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    doek = document.createElement("canvas");
    doek.width = 360; doek.height = 320;
    doek.style.cssText = "background:#fff;border-radius:12px;max-width:100%;touch-action:manipulation";
    ctx = doek.getContext("2d");
    invoer = document.createElement("input"); invoer.type = "text"; invoer.autocapitalize = "off";
    invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:13rem";
    invoer.placeholder = "welk kledingstuk?";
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