// Raad het woord met plaatjes: herken de tekening en typ het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function tekenSneeuwpop(c){c.beginPath();c.arc(180,240,55,0,Math.PI*2);c.stroke();c.beginPath();c.arc(180,150,42,0,Math.PI*2);c.stroke();c.beginPath();c.arc(180,88,32,0,Math.PI*2);c.stroke();c.fillRect(150,50,60,20);c.strokeRect(150,50,60,20);c.beginPath();c.moveTo(140,120);c.lineTo(95,140);c.moveTo(220,120);c.lineTo(265,140);c.stroke();}
  function tekenMuts(c){c.beginPath();c.arc(180,200,92,Math.PI,0);c.lineTo(272,232);c.lineTo(88,232);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(180,92,24,0,Math.PI*2);c.fill();c.stroke();c.fillRect(84,232,192,34);c.strokeRect(84,232,192,34);}
  function tekenSjaal(c){c.beginPath();c.moveTo(120,55);c.lineTo(240,55);c.lineTo(240,150);c.lineTo(205,150);c.lineTo(205,285);c.lineTo(150,285);c.lineTo(150,150);c.lineTo(120,150);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(150,120);c.lineTo(240,120);c.stroke();}
  function tekenSchaats(c){c.beginPath();c.moveTo(125,120);c.lineTo(245,120);c.lineTo(245,200);c.lineTo(125,200);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(90,250);c.lineTo(285,250);c.stroke();c.beginPath();c.moveTo(125,200);c.lineTo(125,250);c.stroke();}
  function tekenKerstboom(c){c.beginPath();c.moveTo(180,45);c.lineTo(255,145);c.lineTo(105,145);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(180,100);c.lineTo(268,205);c.lineTo(92,205);c.closePath();c.fill();c.stroke();c.fillRect(165,205,30,50);c.strokeRect(165,205,30,50);}
  function tekenSneeuwvlok(c){for(var i=0;i<6;i++){var a=i*Math.PI/3;c.beginPath();c.moveTo(180,160);c.lineTo(180+Math.cos(a)*115,160+Math.sin(a)*115);c.stroke();c.beginPath();c.moveTo(180+Math.cos(a)*72,160+Math.sin(a)*72);c.lineTo(180+Math.cos(a)*72+Math.cos(a+1)*32,160+Math.sin(a)*72+Math.sin(a+1)*32);c.stroke();}}
  var ITEMS = [
      { w: "sneeuwpop", d: tekenSneeuwpop },
      { w: "muts", d: tekenMuts },
      { w: "sjaal", d: tekenSjaal },
      { w: "schaats", d: tekenSchaats },
      { w: "kerstboom", d: tekenKerstboom },
      { w: "sneeuwvlok", d: tekenSneeuwvlok }
  ];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:480px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var doek, ctx, invoer, ronde, huidig, goed, klaar, start;
  function nieuw() {
    goed = 0; klaar = false; start = Date.now(); ronde = ITEMS.slice();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    doek = document.createElement("canvas"); doek.width = 360; doek.height = 320;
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
    ctx.fillStyle = "#c7d2fe"; ctx.strokeStyle = "#3730a3"; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.lineCap = "round";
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
  window.spelOpnieuw = nieuw;
  nieuw();
})();