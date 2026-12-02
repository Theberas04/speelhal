// Kolonialisme: wereldkaart veroveren: verover vakjes tegen de computer; de meeste vakjes winnen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 8, H = 8;
  var bord, beurt, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 42px)";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    bord = [];
    for (var i = 0; i < B * H; i++) bord.push(0);
    bord[0] = 1;
    bord[B * H - 1] = 2;
    beurt = 1; klaar = false; begin = performance.now();
    Speelhal.bezig(0);
    klad.textContent = "Jij bent blauw. Tik een leeg vakje naast je eigen kolonie aan.";
    teken();
  }
  function vrij(i) { return bord[i] === 0; }
  function grenst(i, wie) {
    var x = i % B, y = Math.floor(i / B);
    var d = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (var k = 0; k < 4; k++) {
      var nx = x + d[k][0], ny = y + d[k][1];
      if (nx >= 0 && ny >= 0 && nx < B && ny < H && bord[ny * B + nx] === wie) return true;
    }
    return false;
  }
  function leeg() {
    for (var i = 0; i < bord.length; i++) if (bord[i] === 0) return true;
    return false;
  }
  function zetComputers() {
    var keuzes = [];
    for (var i = 0; i < bord.length; i++) if (vrij(i) && grenst(i, 2)) keuzes.push(i);
    if (!keuzes.length) {
      for (var j = 0; j < bord.length; j++) if (vrij(j)) keuzes.push(j);
    }
    if (!keuzes.length) return;
    var gekozen = keuzes[Math.floor(Math.random() * keuzes.length)];
    bord[gekozen] = 2;
  }
  function tik(i) {
    if (klaar || !vrij(i) || !grenst(i, 1)) { klad.textContent = "Kies een leeg vakje dat aan jouw kolonie grenst."; return; }
    bord[i] = 1;
    if (leeg()) { zetComputers(); }
    teken();
    if (!leeg()) einde();
  }
  function einde() {
    klaar = true;
    var mijn = 0, hun = 0;
    for (var i = 0; i < bord.length; i++) { if (bord[i] === 1) mijn++; if (bord[i] === 2) hun++; }
    var ms = Math.round(performance.now() - begin);
    var gewonnen = mijn > hun;
    klad.textContent = "Klaar: jij " + mijn + ", computer " + hun + ".";
    Speelhal.klaar({ score: mijn, tijdMs: ms, zetten: B * H, gewonnen: gewonnen, detail: "jij " + mijn + " tegen " + hun });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var cel = document.createElement("button");
      cel.type = "button";
      cel.className = "knopje";
      cel.style.cssText = "width:42px;height:42px;border-radius:6px;background:" +
        (bord[i] === 1 ? "#2563eb" : bord[i] === 2 ? "#e03b3b" : "#fff");
      cel.addEventListener("click", function (ii) { return function () { tik(ii); }; }(i));
      rooster.appendChild(cel);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();