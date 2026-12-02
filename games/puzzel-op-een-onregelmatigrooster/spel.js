// Puzzel op een onregelmatig rooster -- klik vakjes tot alle lampjes uit zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 5, H = 5;
  // Onregelmatige vorm: niet alle vakjes van het 5 bij 5 rooster doen mee.
  var VORM = [".XXX.", "XXXXX", "XXXXX", "XXXXX", ".XXX."];
  var actief, aan, klaar, zetten, beginTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);

  function isActief(x, y) { return x >= 0 && y >= 0 && x < B && y < H && VORM[y].charAt(x) === "X"; }

  function schakel(i) {
    var x = i % B, y = Math.floor(i / B);
    var buren = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
    buren.forEach(function (b) { var nx = x + b[0], ny = y + b[1]; if (isActief(nx, ny)) aan[ny * B + nx] = !aan[ny * B + nx]; });
  }

  function nieuw() {
    aan = new Array(B * H).fill(false);
    klaar = false; zetten = 0; beginTijd = Date.now();
    // Beginstand: enkele willekeurige klikken terugdraaien zó dat het oplosbaar blijft.
    var aantal = 4 + Math.floor(Math.random() * 4);
    for (var n = 0; n < aantal; n++) {
      var i = Math.floor(Math.random() * B * H);
      if (isActief(i % B, Math.floor(i / B))) schakel(i);
    }
    klad.textContent = "Klik vakjes. Elk klikje keert dit vakje en zijn buren om. Alles uit is gewonnen.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar) return;
    schakel(i);
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (aan.filter(Boolean).length === 0) {
      klaar = true;
      klad.textContent = "Alle lampjes uit! Opgelost in " + zetten + " klikjes.";
      Speelhal.klaar({ score: Math.max(10, 500 - zetten * 5), tijdMs: Date.now() - beginTijd, zetten: zetten,
        gewonnen: true, detail: "opgelost in " + zetten + " klikjes" });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    var M = Math.max(44, Math.min(64, Math.floor((Math.min(window.innerWidth || 360, 420) - 30) / B)));
    rooster.style.gridTemplateColumns = "repeat(" + B + ", " + M + "px)";
    rooster.style.gap = "5px";
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < B; x++) {
        var i = y * B + x;
        if (!isActief(x, y)) {
          var leeg = document.createElement("div");
          leeg.style.cssText = "width:" + M + "px;height:" + M + "px";
          rooster.appendChild(leeg);
          continue;
        }
        var vak = document.createElement("button");
        vak.type = "button"; vak.className = "knopje";
        vak.style.cssText = "width:" + M + "px;height:" + M + "px;border-radius:10px;background:" + (aan[i] ? "#ffd66b" : "#eef1f8") + ";border:1px solid #d9deea;";
        (function (idx) { vak.addEventListener("click", function () { klik(idx); }); })(i);
        rooster.appendChild(vak);
      }
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
