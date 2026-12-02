// Raad het woord met plaatjes: kijk naar de tekening en kies het woord uit feest-en-taart.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [{"tekening": "taart", "antwoord": "taart", "opties": ["taart", "brood", "emmer"]}, {"tekening": "kaars", "antwoord": "kaars", "opties": ["kaars", "potlood", "vinger"]}, {"tekening": "ballon", "antwoord": "ballon", "opties": ["ballon", "peer", "druppel"]}, {"tekening": "cadeau", "antwoord": "cadeau", "opties": ["cadeau", "doos", "kast"]}, {"tekening": "hoedje", "antwoord": "hoedje", "opties": ["hoedje", "pijl", "tent"]}];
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

  function teken_ballon() { ctx.beginPath(); ctx.ellipse(150, 92, 52, 62, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, 154); ctx.lineTo(140, 166); ctx.lineTo(160, 166); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, 166); ctx.quadraticCurveTo(170, 182, 150, 192); ctx.stroke(); }
  function teken_cadeau() { ctx.beginPath(); ctx.rect(84, 108, 132, 66); ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, 108); ctx.lineTo(150, 174); ctx.moveTo(84, 130); ctx.lineTo(216, 130); ctx.stroke(); ctx.beginPath(); ctx.ellipse(126, 96, 24, 16, 0.3, 0, Math.PI * 2); ctx.ellipse(174, 96, 24, 16, -0.3, 0, Math.PI * 2); ctx.stroke(); }
  function teken_hoedje() { ctx.beginPath(); ctx.moveTo(150, 40); ctx.lineTo(96, 150); ctx.lineTo(204, 150); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(96, 150); ctx.lineTo(204, 150); ctx.stroke(); ctx.beginPath(); ctx.arc(150, 36, 12, 0, Math.PI * 2); ctx.stroke(); }
  function teken_kaars() { ctx.beginPath(); ctx.rect(132, 80, 36, 90); ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, 80); ctx.lineTo(150, 62); ctx.stroke(); ctx.beginPath(); ctx.ellipse(150, 48, 9, 13, 0, 0, Math.PI * 2); ctx.stroke(); }
  function teken_taart() { ctx.beginPath(); ctx.rect(80, 120, 140, 50); ctx.stroke(); ctx.beginPath(); ctx.rect(95, 92, 110, 30); ctx.stroke(); ctx.beginPath(); ctx.moveTo(80, 120); ctx.lineTo(220, 120); ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, 92); ctx.lineTo(150, 62); ctx.stroke(); ctx.beginPath(); ctx.ellipse(150, 52, 7, 11, 0, 0, Math.PI * 2); ctx.stroke(); }

  var DRAW = { ballon: teken_ballon, cadeau: teken_cadeau, hoedje: teken_hoedje, kaars: teken_kaars, taart: teken_taart };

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
