// Torentje bouwen: laat elk blok precies op het vorige vallen en bouw zo hoog mogelijk.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 460, H = 520, GROND = H - 40;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik of spatie om het blok te laten vallen; blijf zo recht mogelijk.";
  vlak.appendChild(klad);

  var stapel, blok, richting, score, klaar, stap;
  var HOOGTE = 24, BREEDTE = 170;

  function nieuw() {
    stapel = [{ x: B / 2, y: GROND - HOOGTE, w: BREEDTE }];
    stap = 1;
    score = 0; klaar = false;
    nieuwBlok();
    Speelhal.bezig(0);
    lus();
  }

  function nieuwBlok() {
    var top = stapel[stapel.length - 1];
    blok = { x: 10, y: top.y - HOOGTE, w: top.w };
    richting = 1;
  }

  function val() {
    if (klaar) return;
    var top = stapel[stapel.length - 1];
    var links = Math.max(top.x - top.w / 2, blok.x - blok.w / 2);
    var rechts = Math.min(top.x + top.w / 2, blok.x + blok.w / 2);
    var breed = rechts - links;
    if (breed < 10) { einde(); return; }
    var midden = (links + rechts) / 2;
    stapel.push({ x: midden, y: blok.y, w: breed });
    score += 10;
    stap++;
    Speelhal.bezig(score);
    if (stapel.length > 16) { top = stapel[stapel.length - 1]; if (top.y < 80) { eindeWin(); return; } }
    nieuwBlok();
  }

  function einde() {
    klaar = true;
    teken();
    Speelhal.klaar({ score: score, zetten: stap, gewonnen: false, detail: "torentje viel na " + stap + " blokken" });
  }
  function eindeWin() {
    klaar = true;
    Speelhal.klaar({ score: score, zetten: stap, gewonnen: true, detail: "hoge toren van " + stap + " blokken" });
  }

  function teken() {
    stift.fillStyle = "#eef7ff"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#86b049"; stift.fillRect(0, GROND, B, H - GROND);
    stapel.forEach(function (b, i) {
      stift.fillStyle = i % 2 ? "#2563eb" : "#3b82f6";
      stift.fillRect(b.x - b.w / 2, b.y, b.w, HOOGTE);
      stift.strokeStyle = "#1e3a8a"; stift.strokeRect(b.x - b.w / 2, b.y, b.w, HOOGTE);
    });
    stift.fillStyle = "#dc2626";
    stift.fillRect(blok.x - blok.w / 2, blok.y, blok.w, HOOGTE);
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Hoogte " + stap, 16, 30);
  }

  function lus() {
    if (klaar) return;
    var top = stapel[stapel.length - 1];
    var snel = 2.4 + stap * 0.18;
    blok.x += richting * snel;
    if (blok.x + blok.w / 2 > B - 8) { blok.x = B - 8 - blok.w / 2; richting = -1; }
    if (blok.x - blok.w / 2 < 8) { blok.x = 8 + blok.w / 2; richting = 1; }
    blok.y = top.y - HOOGTE;
    teken();
    requestAnimationFrame(lus);
  }

  doek.addEventListener("click", val);
  document.addEventListener("keydown", function (e) { if (e.key === " ") val(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
