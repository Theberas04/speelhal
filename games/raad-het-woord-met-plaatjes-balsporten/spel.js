// Raad het woord met plaatjes: kijk naar de tekening en kies het woord uit balsporten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [{"tekening": "bal", "antwoord": "bal", "opties": ["bal", "ei", "zon"]}, {"tekening": "goal", "antwoord": "goal", "opties": ["goal", "raam", "deur"]}, {"tekening": "racket", "antwoord": "racket", "opties": ["racket", "spiegel", "lepel"]}, {"tekening": "kegel", "antwoord": "kegel", "opties": ["kegel", "potlood", "fles"]}, {"tekening": "fluit", "antwoord": "fluit", "opties": ["fluit", "pen", "kaars"]}];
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

  function teken_bal() { ctx.beginPath(); ctx.arc(150, 100, 56, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, 44); ctx.lineTo(150, 156); ctx.moveTo(94, 100); ctx.lineTo(206, 100); ctx.stroke(); }
  function teken_fluit() { ctx.beginPath(); ctx.ellipse(132, 108, 46, 30, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.rect(160, 92, 52, 18); ctx.stroke(); ctx.beginPath(); ctx.arc(132, 108, 10, 0, Math.PI * 2); ctx.stroke(); }
  function teken_goal() { ctx.strokeRect(70, 60, 160, 90); for (var i = 1; i < 5; i++) { ctx.strokeStyle = "#9aa7bd"; ctx.beginPath(); ctx.moveTo(70 + i * 32, 60); ctx.lineTo(70 + i * 32, 150); ctx.moveTo(70, 60 + i * 18); ctx.lineTo(230, 60 + i * 18); ctx.stroke(); ctx.strokeStyle = "#1f2937"; } }
  function teken_kegel() { ctx.beginPath(); ctx.moveTo(150, 36); ctx.bezierCurveTo(132, 66, 116, 92, 116, 122); ctx.bezierCurveTo(116, 158, 184, 158, 184, 122); ctx.bezierCurveTo(184, 92, 168, 66, 150, 36); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(126, 104); ctx.lineTo(174, 104); ctx.moveTo(122, 122); ctx.lineTo(178, 122); ctx.stroke(); }
  function teken_racket() { ctx.beginPath(); ctx.ellipse(140, 80, 48, 60, 0.4, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(175, 122); ctx.lineTo(215, 165); ctx.lineWidth = 6; ctx.stroke(); ctx.lineWidth = 3; }

  var DRAW = { bal: teken_bal, fluit: teken_fluit, goal: teken_goal, kegel: teken_kegel, racket: teken_racket };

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
