// Tegelkunst: draai de tegels tot de afbeelding weer klopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, T = 90;
  var tegels, zetten, klaar, begin;

  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;grid-template-columns:repeat(3," + (T + 2) + "px);gap:4px;padding:6px;background:#eef1f9;border-radius:12px;";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(bord); vlak.appendChild(uitleg);

  var meester = document.createElement("canvas");
  meester.width = meester.height = 270;
  tekenMeester(meester.getContext("2d"));

  function tekenMeester(ctx) {
    ctx.fillStyle = "#9ad0ff"; ctx.fillRect(0, 0, 270, 270);
    var lucht = ctx.createLinearGradient(0, 0, 0, 160);
    lucht.addColorStop(0, "#7fbfff"); lucht.addColorStop(1, "#d8efff");
    ctx.fillStyle = lucht; ctx.fillRect(0, 0, 270, 160);
    ctx.fillStyle = "#ffd23f";
    ctx.beginPath(); ctx.arc(210, 50, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6db85a"; ctx.fillRect(0, 200, 270, 70);
    ctx.fillStyle = "#e8b98a"; ctx.fillRect(80, 120, 90, 90);
    ctx.fillStyle = "#c0563b";
    ctx.beginPath(); ctx.moveTo(66, 120); ctx.lineTo(125, 70); ctx.lineTo(184, 120); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#6b4a2f"; ctx.fillRect(114, 165, 26, 45);
  }

  function schilder(t) {
    var ctx = t.canvas.getContext("2d");
    ctx.clearRect(0, 0, T, T);
    ctx.save();
    ctx.translate(T / 2, T / 2);
    ctx.rotate(t.rot * Math.PI / 2);
    var sx = (t.i % N) * T, sy = Math.floor(t.i / N) * T;
    ctx.drawImage(meester, sx, sy, T, T, -T / 2, -T / 2, T, T);
    ctx.restore();
  }

  function nieuw() {
    klaar = false; zetten = 0; begin = Date.now();
    bord.innerHTML = ""; tegels = [];
    var klaarAl = true;
    for (var i = 0; i < N * N; i++) {
      var c = document.createElement("canvas");
      c.width = c.height = T;
      c.style.cssText = "border-radius:6px;cursor:pointer;display:block;";
      var t = { i: i, el: c, canvas: c, rot: Math.floor(Math.random() * 4) };
      if (t.rot !== 0) klaarAl = false;
      (function (tt) { c.addEventListener("click", function () { draai(tt); }); })(t);
      bord.appendChild(c); tegels.push(t);
    }
    if (klaarAl) tegels[0].rot = 1;
    tegels.forEach(schilder);
    uitleg.textContent = "Tik op een tegel om hem een kwartslag te draaien. Zet alle tegels recht.";
    Speelhal.bezig(0);
  }

  function draai(t) {
    if (klaar) return;
    t.rot = (t.rot + 1) % 4;
    schilder(t);
    zetten++;
    Speelhal.bezig(Math.max(0, 900 - zetten * 6));
    var goed = tegels.every(function (x) { return x.rot === 0; });
    if (goed) einde();
  }

  function einde() {
    klaar = true;
    var tijd = Date.now() - begin;
    var score = Math.max(0, 900 - zetten * 6 - Math.floor(tijd / 1000) * 2);
    Speelhal.klaar({ score: score, tijdMs: tijd, zetten: zetten, gewonnen: true, detail: "afbeelding recht in " + zetten + " draaien" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
