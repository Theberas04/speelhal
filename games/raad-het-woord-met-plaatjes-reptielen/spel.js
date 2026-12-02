// Raad het woord met plaatjes Raad het woord met plaatjes: reptielen: kijk naar de tekening en kies het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [{"tekening": "slang", "antwoord": "slang", "opties": ["slang", "krokodil", "hagedis"]}, {"tekening": "schildpad", "antwoord": "schildpad", "opties": ["schildpad", "krokodil", "slang"]}, {"tekening": "krokodil", "antwoord": "krokodil", "opties": ["krokodil", "hagedis", "kameleon"]}, {"tekening": "hagedis", "antwoord": "hagedis", "opties": ["hagedis", "slang", "gekko"]}, {"tekening": "kameleon", "antwoord": "kameleon", "opties": ["kameleon", "gekko", "leguaan"]}];
  var n = 0, goed = 0, klaar = false;
  var doek = document.createElement("canvas");
  doek.width = 300; doek.height = 200;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;touch-action:manipulation;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");

  function lijn(fn) { ctx.beginPath(); fn(); ctx.stroke(); }
  function oog(x, y, r) { lijn(function () { ctx.arc(x, y, r, 0, Math.PI * 2); }); }

  var DRAW = {
    vlinder: function () {
      lijn(function () { ctx.ellipse(150, 105, 8, 40, 0, 0, Math.PI * 2); });
      lijn(function () { ctx.ellipse(112, 88, 34, 26, -0.5, 0, Math.PI * 2); });
      lijn(function () { ctx.ellipse(188, 88, 34, 26, 0.5, 0, Math.PI * 2); });
      lijn(function () { ctx.ellipse(122, 128, 22, 20, 0.5, 0, Math.PI * 2); });
      lijn(function () { ctx.ellipse(178, 128, 22, 20, -0.5, 0, Math.PI * 2); });
      lijn(function () { ctx.moveTo(150, 66); ctx.lineTo(138, 44); ctx.moveTo(150, 66); ctx.lineTo(162, 44); });
    },
    bij: function () {
      lijn(function () { ctx.ellipse(150, 110, 46, 32, 0, 0, Math.PI * 2); });
      lijn(function () { ctx.ellipse(112, 84, 26, 16, -0.6, 0, Math.PI * 2); });
      lijn(function () { ctx.ellipse(188, 84, 26, 16, 0.6, 0, Math.PI * 2); });
      for (var i = 0; i < 3; i++) { lijn((function (x) { return function () { ctx.moveTo(x, 82); ctx.lineTo(x, 138); }; })(128 + i * 22)); }
      lijn(function () { ctx.moveTo(108, 100); ctx.lineTo(96, 92); ctx.moveTo(108, 118); ctx.lineTo(96, 126); });
    },
    lieveheersbeestje: function () {
      lijn(function () { ctx.arc(150, 108, 52, Math.PI, 0, false); ctx.lineTo(202, 148); ctx.lineTo(98, 148); ctx.closePath(); });
      lijn(function () { ctx.moveTo(150, 56); ctx.lineTo(150, 148); });
      lijn(function () { ctx.arc(150, 108, 52, Math.PI, 0, false); });
      [ [124, 92], [176, 92], [118, 124], [182, 124], [150, 132] ].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 8, 0, Math.PI * 2); ctx.fill(); });
      lijn(function () { ctx.arc(150, 108, 52, 0, Math.PI * 2); });
    },
    mier: function () {
      lijn(function () { ctx.arc(96, 108, 22, 0, Math.PI * 2); });
      lijn(function () { ctx.arc(150, 108, 18, 0, Math.PI * 2); });
      lijn(function () { ctx.arc(196, 108, 26, 0, Math.PI * 2); });
      lijn(function () { ctx.arc(96, 108, 22, 0, Math.PI * 2); });
      for (var i = 0; i < 3; i++) {
        var x = 118 + i * 34;
        lijn((function (xx) { return function () { ctx.moveTo(xx, 120); ctx.lineTo(xx - 14, 150); }; })(x));
        lijn((function (xx) { return function () { ctx.moveTo(xx, 96); ctx.lineTo(xx - 14, 66); }; })(x));
      }
      lijn(function () { ctx.moveTo(84, 92); ctx.lineTo(70, 74); ctx.moveTo(84, 124); ctx.lineTo(70, 142); });
    },
    rups: function () {
      for (var i = 0; i < 5; i++) { var x = 78 + i * 30, y = 150 - i * 8; lijn((function (xx, yy) { return function () { ctx.arc(xx, yy, 16, 0, Math.PI * 2); }; })(x, y)); }
      lijn(function () { ctx.moveTo(78, 142); ctx.lineTo(64, 120); });
      oog(72, 132, 3);
    },
    slang: function () {
      lijn(function () { ctx.moveTo(70, 150); ctx.quadraticCurveTo(60, 90, 120, 120); ctx.quadraticCurveTo(180, 150, 200, 80); });
      lijn(function () { ctx.arc(200, 66, 18, 0, Math.PI * 2); });
      oog(206, 60, 3);
      lijn(function () { ctx.moveTo(214, 70); ctx.lineTo(230, 78); });
    },
    schildpad: function () {
      lijn(function () { ctx.arc(150, 130, 58, Math.PI, 0, false); });
      lijn(function () { ctx.moveTo(92, 130); ctx.lineTo(208, 130); });
      lijn(function () { ctx.arc(220, 138, 16, 0, Math.PI * 2); });
      oog(226, 132, 3);
      lijn(function () { ctx.arc(104, 148, 12, 0, Math.PI * 2); });
      lijn(function () { ctx.arc(196, 148, 12, 0, Math.PI * 2); });
      lijn(function () { ctx.moveTo(120, 100); ctx.lineTo(150, 82); ctx.lineTo(180, 100); });
    },
    krokodil: function () {
      lijn(function () { ctx.moveTo(70, 110); ctx.lineTo(180, 106); ctx.quadraticCurveTo(220, 108, 232, 116); ctx.lineTo(180, 124); ctx.lineTo(70, 120); ctx.closePath(); });
      lijn(function () { ctx.arc(88, 96, 20, 0, Math.PI * 2); });
      oog(92, 88, 4);
      for (var i = 0; i < 6; i++) { lijn((function (x) { return function () { ctx.moveTo(x, 116); ctx.lineTo(x, 128); }; })(150 + i * 12)); }
    },
    hagedis: function () {
      lijn(function () { ctx.ellipse(150, 110, 60, 22, 0, 0, Math.PI * 2); });
      lijn(function () { ctx.arc(214, 106, 16, 0, Math.PI * 2); });
      oog(220, 100, 3);
      lijn(function () { ctx.moveTo(90, 110); ctx.quadraticCurveTo(40, 120, 30, 150); });
      [[118, 128], [180, 128]].forEach(function (p) { lijn((function (q) { return function () { ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - 16, q[1] + 26); }; })(p)); });
      [[118, 92], [180, 92]].forEach(function (p) { lijn((function (q) { return function () { ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + 16, q[1] - 26); }; })(p)); });
    },
    kameleon: function () {
      lijn(function () { ctx.ellipse(150, 110, 52, 30, 0, 0, Math.PI * 2); });
      lijn(function () { ctx.arc(206, 104, 20, 0, Math.PI * 2); });
      lijn(function () { ctx.arc(210, 100, 8, 0, Math.PI * 2); });
      lijn(function () { ctx.moveTo(98, 116); ctx.quadraticCurveTo(70, 130, 84, 152); ctx.quadraticCurveTo(96, 164, 104, 148); ctx.quadraticCurveTo(110, 134, 98, 130); });
      lijn(function () { ctx.moveTo(150, 82); ctx.lineTo(150, 66); });
    }
  };

  var kop = document.createElement("p"); kop.className = "klad";
  vlak.appendChild(kop);
  var grid = document.createElement("div"); grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(3, 110px)"; grid.style.gap = "8px";
  vlak.appendChild(grid);

  function nieuw() { n = 0; goed = 0; klaar = false; Speelhal.bezig(0); teken(); }
  function teken() {
    if (n >= ITEMS.length) { eindig(); return; }
    var it = ITEMS[n];
    kop.textContent = "Plaatje " + (n + 1) + " van " + ITEMS.length + ": welk woord zie je?";
    ctx.clearRect(0, 0, 300, 200);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.fillStyle = "#c0272d";
    if (DRAW[it.tekening]) DRAW[it.tekening]();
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