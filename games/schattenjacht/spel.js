// Schattenjacht: klik op vakjes; elk vakje toont hoeveel stappen je van de schat bent.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 6, H = 6, CEL = 50;
  var schat, gezien, kliks, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", " + CEL + "px)";
  rooster.style.gap = "3px";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(uitleg);

  function nieuw() {
    klaar = false; kliks = 0; begin = Date.now(); gezien = {};
    schat = { r: Math.floor(Math.random() * H), c: Math.floor(Math.random() * B) };
    uitleg.textContent = "Klik op een vakje. Het cijfer zegt hoeveel stappen (op en neer, heen en weer) je van de schat bent. 0 is de schat.";
    Speelhal.bezig(0);
    teken();
  }

  function afstand(r, c) { return Math.abs(r - schat.r) + Math.abs(c - schat.c); }

  function klik(r, c) {
    if (klaar) return;
    kliks++;
    gezien[r + "," + c] = afstand(r, c);
    Speelhal.bezig(Math.max(0, 500 - kliks * 12));
    if (r === schat.r && c === schat.c) { einde(); return; }
    teken();
  }

  function einde() {
    klaar = true;
    var tijd = Date.now() - begin;
    Speelhal.klaar({ score: Math.max(0, 500 - kliks * 12), tijdMs: tijd, zetten: kliks, gewonnen: true, detail: "schat gevonden in " + kliks + " kliks" });
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var vak = document.createElement("button");
      vak.type = "button"; vak.className = "knopje";
      var g = gezien[r + "," + c];
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-weight:700;font-size:1.2rem;border-radius:8px;";
      if (g === undefined) { vak.style.background = "#eef1f9"; }
      else if (g === 0) {
        vak.style.background = "#fde68a"; vak.style.borderColor = "#f59e0b";
        var goud = document.createElement("div");
        goud.style.cssText = "width:24px;height:24px;border-radius:50%;background:#f59e0b;margin:auto;";
        vak.appendChild(goud);
      } else {
        vak.style.background = "#fff"; vak.textContent = g;
        vak.style.color = g <= 2 ? "#c0272d" : (g <= 4 ? "#f59e0b" : "#2563eb");
      }
      (function (rr, cc) { vak.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(vak);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
