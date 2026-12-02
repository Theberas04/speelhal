// Zwaartekrachtbal: de bal rolt door tot hij een muur raakt. Breng hem naar de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 8, H = 8, CEL = 46;
  var MUREN = [
    [2, 1], [2, 2], [2, 3], [2, 5], [4, 0], [4, 1], [4, 3], [4, 4], [4, 5], [4, 7],
    [1, 5], [5, 2], [6, 4], [6, 5], [6, 6], [0, 3], [3, 3]
  ];
  var muur, bal, uitgang, zetten, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", " + CEL + "px)";
  rooster.style.gap = "2px";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(uitleg);

  function nieuw() {
    klaar = false; zetten = 0; begin = Date.now();
    muur = {};
    MUREN.forEach(function (m) { muur[m[0] + "," + m[1]] = true; });
    bal = { r: 0, c: 0 };
    uitgang = { r: 7, c: 7 };
    uitleg.textContent = "De bal rolt door tot hij een muur raakt. Gebruik de pijltjes of veeg over het bord.";
    Speelhal.bezig(0);
    teken();
  }

  function vrij(r, c) { return r >= 0 && c >= 0 && r < H && c < B && !muur[r + "," + c]; }

  function rol(dr, dc) {
    if (klaar) return;
    var r = bal.r, c = bal.c, bewogen = false;
    while (vrij(r + dr, c + dc)) { r += dr; c += dc; bewogen = true; }
    if (!bewogen) return;
    bal = { r: r, c: c };
    zetten++;
    Speelhal.bezig(Math.max(0, 500 - zetten * 5));
    teken();
    if (bal.r === uitgang.r && bal.c === uitgang.c) einde();
  }

  function einde() {
    klaar = true;
    var tijd = Date.now() - begin;
    Speelhal.klaar({ score: Math.max(0, 500 - zetten * 5), tijdMs: tijd, zetten: zetten, gewonnen: true, detail: "uitgang bereikt in " + zetten + " rollen" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var vak = document.createElement("div");
      var m = muur[r + "," + c];
      var isUit = r === uitgang.r && c === uitgang.c;
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;border-radius:6px;display:grid;place-items:center;background:" +
        (m ? "#4b5563" : (isUit ? "#d1fae5" : "#f1f2f7")) + ";";
      if (isUit && !m) {
        vak.style.border = "3px solid #0f9d58";
      }
      if (r === bal.r && c === bal.c) {
        var b = document.createElement("div");
        b.style.cssText = "width:30px;height:30px;border-radius:50%;background:#c0272d;box-shadow:inset -4px -4px 0 rgba(0,0,0,.15);";
        vak.appendChild(b);
      }
      rooster.appendChild(vak);
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") rol(-1, 0);
    else if (e.key === "ArrowDown") rol(1, 0);
    else if (e.key === "ArrowLeft") rol(0, -1);
    else if (e.key === "ArrowRight") rol(0, 1);
  });
  var start = null;
  rooster.addEventListener("touchstart", function (e) { start = e.touches[0]; }, { passive: true });
  rooster.addEventListener("touchend", function (e) {
    if (!start) return;
    var t = e.changedTouches[0], dx = t.clientX - start.clientX, dy = t.clientY - start.clientY;
    start = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) rol(0, dx > 0 ? 1 : -1);
    else rol(dy > 0 ? 1 : -1, 0);
  }, { passive: true });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
