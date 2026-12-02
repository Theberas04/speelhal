// Raad het woord met plaatjes: kijk naar de tekening en kies het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [{"tekening": "molen", "antwoord": "molen", "opties": ["molen", "tulp", "klomp"]}, {"tekening": "tulp", "antwoord": "tulp", "opties": ["tulp", "molen", "klomp"]}, {"tekening": "klomp", "antwoord": "klomp", "opties": ["klomp", "molen", "tulp"]}, {"tekening": "gracht", "antwoord": "gracht", "opties": ["gracht", "molen", "tulp"]}, {"tekening": "dijk", "antwoord": "dijk", "opties": ["dijk", "molen", "tulp"]}, {"tekening": "kerk", "antwoord": "kerk", "opties": ["kerk", "molen", "tulp"]}];
  var n = 0, goed = 0, klaar = false;
  var doek = document.createElement("canvas");
  doek.width = 300; doek.height = 200;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;touch-action:manipulation;";
  vlak.appendChild(doek);

  var ctx = doek.getContext("2d");
  var DRAW = {
    face_blij: function () { gezicht(); mond_lach(); },
    face_boos: function () { gezicht(); mond_frons(); wenkbrauwen(); },
    face_bang: function () { gezicht(); oog(120, 92, 9); oog(180, 92, 9); mond_open(6); },
    face_verdrietig: function () { gezicht(); mond_frons(); traan(); },
    face_verrast: function () { gezicht(); oog(120, 90, 6); oog(180, 90, 6); mond_open(14); },
    molen: function () { ctx.beginPath(); ctx.moveTo(130, 100); ctx.lineTo(170, 100); ctx.lineTo(185, 165); ctx.lineTo(115, 165); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(150, 100, 6, 0, Math.PI * 2); ctx.stroke();
      for (var i = 0; i < 4; i++) { ctx.save(); ctx.translate(150, 100); ctx.rotate(i * Math.PI / 2 + 0.4); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -70); ctx.lineTo(12, -48); ctx.closePath(); ctx.stroke(); ctx.restore(); } },
    klomp: function () { ctx.beginPath(); ctx.moveTo(110, 80); ctx.lineTo(150, 80); ctx.lineTo(158, 120); ctx.quadraticCurveTo(200, 128, 200, 155); ctx.lineTo(110, 155); ctx.closePath(); ctx.stroke(); },
    tulp: function () { ctx.beginPath(); ctx.moveTo(150, 150); ctx.lineTo(150, 90); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(150, 120); ctx.quadraticCurveTo(115, 105, 120, 78); ctx.quadraticCurveTo(140, 92, 150, 70); ctx.quadraticCurveTo(160, 92, 180, 78); ctx.quadraticCurveTo(185, 105, 150, 120); ctx.closePath(); ctx.fillStyle = "#e26b6b"; ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fff"; },
    fiets: function () { ctx.beginPath(); ctx.arc(115, 130, 30, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(190, 130, 30, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(115, 130); ctx.lineTo(150, 95); ctx.lineTo(190, 130); ctx.moveTo(150, 95); ctx.lineTo(165, 95); ctx.moveTo(150, 95); ctx.lineTo(135, 130); ctx.stroke(); },
    kaas: function () { ctx.beginPath(); ctx.moveTo(100, 150); ctx.lineTo(220, 150); ctx.lineTo(150, 70); ctx.closePath(); ctx.fillStyle = "#f4d35e"; ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fff";
      gat(135, 130, 9); gat(175, 135, 7); gat(155, 105, 6); },
    dijk: function () { ctx.beginPath(); ctx.moveTo(60, 150); ctx.lineTo(150, 80); ctx.lineTo(240, 150); ctx.closePath(); ctx.fillStyle = "#c9b18b"; ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.moveTo(60, 150); ctx.lineTo(240, 150); ctx.stroke(); },
    gracht: function () { for (var i = 0; i < 3; i++) { var x = 70 + i * 55; ctx.beginPath(); ctx.rect(x, 90, 42, 70); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, 90); ctx.lineTo(x + 21, 65); ctx.lineTo(x + 42, 90); ctx.stroke(); } },
    kerk: function () { ctx.beginPath(); ctx.rect(110, 100, 90, 65); ctx.stroke(); ctx.beginPath(); ctx.moveTo(110, 100); ctx.lineTo(155, 60); ctx.lineTo(200, 100); ctx.stroke(); ctx.beginPath(); ctx.rect(145, 55, 20, 55); ctx.stroke(); }
  };
  function gezicht() { ctx.beginPath(); ctx.arc(150, 105, 60, 0, Math.PI * 2); ctx.stroke(); oog(128, 92, 5); oog(172, 92, 5); }
  function oog(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); }
  function mond_lach() { ctx.beginPath(); ctx.arc(150, 118, 30, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
  function mond_frons() { ctx.beginPath(); ctx.arc(150, 155, 30, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
  function mond_open(r) { ctx.beginPath(); ctx.arc(150, 132, r, 0, Math.PI * 2); ctx.stroke(); }
  function traan() { ctx.beginPath(); ctx.arc(172, 110, 4, 0, Math.PI * 2); ctx.stroke(); }
  function wenkbrauwen() { ctx.beginPath(); ctx.moveTo(116, 78); ctx.lineTo(142, 86); ctx.moveTo(184, 78); ctx.lineTo(158, 86); ctx.stroke(); }
  function gat(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); }

  var kop = document.createElement("p"); kop.className = "klad";
  vlak.appendChild(kop);
  var grid = document.createElement("div"); grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(3, 110px)"; grid.style.gap = "8px";
  vlak.appendChild(grid);

  function nieuw() { n = 0; goed = 0; klaar = false; Speelhal.bezig(0); teken(); }
  function teken() {
    if (n >= ITEMS.length) { eindig(); return; }
    var it = ITEMS[n];
    kop.textContent = "Plaatje " + (n + 1) + " van " + ITEMS.length + ": welk provincies en steden-woord zie je?";
    ctx.clearRect(0, 0, 300, 200);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.fillStyle = "#ffffff";
    DRAW[it.tekening]();
    grid.innerHTML = "";
    it.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.style.cssText = "height:50px;font-size:1rem;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      grid.appendChild(b);
    });
  }
  function kies(o) { if (klaar) return; if (o === ITEMS[n].antwoord) goed++; n++; Speelhal.bezig(goed * 100); teken(); }
  function eindig() { klaar = true; Speelhal.klaar({ score: goed * 100, gewonnen: goed === ITEMS.length, detail: goed + " van " + ITEMS.length + " geraden" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
