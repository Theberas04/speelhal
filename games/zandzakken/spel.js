// Zandzakken: verdeel het zand eerlijk door te gieten tot alle zakken even vol zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 560, H = 360;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(meld);

  var CAPS = [12, 10, 8, 6];
  var zakken, doel, gekozen, klaar, zetten;

  function nieuw() {
    // beginhoeveelheden met vaste som; deze stand is in vijf gietbeurten op te lossen
    zakken = [5, 10, 5, 4];
    doel = 6;
    gekozen = -1; klaar = false; zetten = 0;
    meld.textContent = "Klik een volle zak en dan een zak om in te gieten. Iedere zak moet " + doel + " worden.";
    Speelhal.bezig(0);
    teken();
  }

  function even() {
    return zakken.every(function (z) { return z === doel; });
  }

  function klik(i) {
    if (klaar || i < 0) return;
    if (gekozen < 0) { gekozen = i; teken(); return; }
    if (gekozen === i) { gekozen = -1; teken(); return; }
    var ruimte = CAPS[i] - zakken[i];
    var hoeveel = Math.min(zakken[gekozen], ruimte);
    zakken[gekozen] -= hoeveel;
    zakken[i] += hoeveel;
    gekozen = -1; zetten++;
    Speelhal.bezig(0);
    teken();
    if (even()) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "eerlijk verdeeld in " + zetten + " zetten" });
    }
  }

  function zakX(i) { return 70 + i * 120; }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    for (var i = 0; i < zakken.length; i++) {
      var x = zakX(i), hoog = 40 + CAPS[i] * 16, y = H - 70 - hoog;
      var vul = zakken[i] / CAPS[i];
      stift.fillStyle = "#f5deb3";
      stift.fillRect(x, y, 90, hoog);
      stift.fillStyle = "#d2a24c";
      stift.fillRect(x + 3, y + hoog * (1 - vul) + 3, 84, hoog * vul - 6);
      stift.strokeStyle = i === gekozen ? "#f59e0b" : "#8b5e34";
      stift.lineWidth = i === gekozen ? 5 : 3;
      stift.strokeRect(x, y, 90, hoog);
      stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
      stift.textAlign = "center";
      stift.fillText(zakken[i] + " / " + CAPS[i], x + 45, H - 40);
      stift.fillText("zak " + (i + 1), x + 45, H - 20);
      stift.textAlign = "left";
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Maak elke zak precies " + doel + " groot", 16, 30);
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    for (var i = 0; i < zakken.length; i++) if (cx > zakX(i) && cx < zakX(i) + 90) return i;
    return -1;
  }
  doek.addEventListener("click", function (e) { klik(cel(e)); });
  doek.addEventListener("touchstart", function (e) { klik(cel(e)); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
