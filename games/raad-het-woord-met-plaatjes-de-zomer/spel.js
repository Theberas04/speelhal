// Raad het woord met plaatjes: kijk naar de tekening en kies het woord uit de-zomer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [{"tekening": "zon", "antwoord": "zon", "opties": ["zon", "wiel", "munt"]}, {"tekening": "ijsje", "antwoord": "ijsje", "opties": ["ijsje", "lamp", "trechter"]}, {"tekening": "parasol", "antwoord": "parasol", "opties": ["parasol", "paddenstoel", "palm"]}, {"tekening": "emmer", "antwoord": "emmer", "opties": ["emmer", "bekertje", "doos"]}, {"tekening": "schelp", "antwoord": "schelp", "opties": ["schelp", "waaier", "hand"]}];
  var n = 0, goed = 0;
  var doek = document.createElement("canvas");
  doek.width = 300; doek.height = 200;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;touch-action:manipulation;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(3, 110px)";
  grid.style.gap = "8px";
  vlak.appendChild(grid);

  function teken_emmer() { ctx.beginPath(); ctx.moveTo(104, 88); ctx.lineTo(196, 88); ctx.lineTo(178, 166); ctx.lineTo(122, 166); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(150, 88, 40, Math.PI, 0); ctx.stroke(); }
  function teken_ijsje() { ctx.beginPath(); ctx.moveTo(118, 150); ctx.lineTo(182, 150); ctx.lineTo(150, 92); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(150, 84, 34, 0, Math.PI * 2); ctx.stroke(); }
  function teken_parasol() { ctx.beginPath(); ctx.arc(150, 100, 76, Math.PI, 0); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, 100); ctx.lineTo(150, 178); ctx.moveTo(126, 178); ctx.lineTo(174, 178); ctx.stroke(); }
  function teken_schelp() { ctx.beginPath(); ctx.moveTo(150, 160); ctx.lineTo(94, 78); ctx.stroke(); for (var i = 0; i < 5; i++) { var a = Math.PI + (i + 1) * Math.PI / 6; ctx.beginPath(); ctx.moveTo(150, 160); ctx.lineTo(150 + Math.cos(a) * 78, 160 + Math.sin(a) * 78); ctx.stroke(); } ctx.beginPath(); ctx.arc(150, 160, 78, Math.PI, Math.PI * 2); ctx.stroke(); }
  function teken_zon() { ctx.beginPath(); ctx.arc(150, 100, 40, 0, Math.PI * 2); ctx.stroke(); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(150 + Math.cos(a) * 52, 100 + Math.sin(a) * 52); ctx.lineTo(150 + Math.cos(a) * 74, 100 + Math.sin(a) * 74); ctx.stroke(); } }

  var DRAW = { emmer: teken_emmer, ijsje: teken_ijsje, parasol: teken_parasol, schelp: teken_schelp, zon: teken_zon };

  function nieuw() { n = 0; goed = 0; Speelhal.bezig(0); teken(); }

  function teken() {
    if (n >= ITEMS.length) { eindig(); return; }
    var it = ITEMS[n];
    kop.textContent = "Plaatje " + (n + 1) + " van " + ITEMS.length + ": welk woord zie je?";
    ctx.clearRect(0, 0, 300, 200);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.fillStyle = "#ffffff";
    DRAW[it.tekening]();
    grid.innerHTML = "";
    it.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "height:50px;font-size:1rem;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      grid.appendChild(b);
    });
  }

  function kies(o) { if (o === ITEMS[n].antwoord) goed++; n++; Speelhal.bezig(goed * 100); teken(); }
  function eindig() { Speelhal.klaar({ score: goed * 100, gewonnen: goed === ITEMS.length, detail: goed + " van " + ITEMS.length + " geraden" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
