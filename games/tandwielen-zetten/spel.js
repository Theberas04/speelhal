// Tandwielen zetten: kies de juiste tandwielen zodat het wiel weer draait.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 6, D = 74, B = AANTAL * D, H = 260;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik op een leeg tandwiel: klein, groot, leeg. Aangrenzende maten moeten samenvallen.";
  vlak.appendChild(klad);

  var KLEIN = 1, GROOT = 2, RAD = { klein: 24, groot: 50 };
  var motorkeer = 0, maat, klaar, zetten;

  function nieuw() {
    maat = [];
    for (var i = 0; i < AANTAL; i++) maat.push(0);
    maat[0] = GROOT;             // motor
    maat[AANTAL - 1] = KLEIN;    // het wiel
    klaar = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function past(a, b) { return (a === KLEIN && b === GROOT) || (a === GROOT && b === KLEIN); }

  function allesDraait() {
    for (var i = 0; i < AANTAL - 1; i++) if (!past(maat[i], maat[i + 1])) return false;
    return true;
  }

  function tekenTandwiel(x, y, r, draait, richting) {
    stift.fillStyle = draait ? "#2563eb" : "#cbd5e1";
    stift.beginPath(); stift.arc(x, y, r, 0, Math.PI * 2); stift.fill();
    for (var t = 0; t < 12; t++) {
      var a = (t / 12) * Math.PI * 2;
      var tx = x + Math.cos(a) * (r + 4), ty = y + Math.sin(a) * (r + 4);
      stift.fillRect(tx - 4, ty - 4, 8, 8);
    }
    stift.fillStyle = "#0b1020";
    stift.beginPath(); stift.arc(x, y, r * 0.3, 0, Math.PI * 2); stift.fill();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    var draait = allesDraait();
    for (var i = 0; i < AANTAL; i++) {
      var x = D / 2 + i * D, y = H / 2;
      if (maat[i] === 0) {
        stift.strokeStyle = "#cbd5e1"; stift.lineWidth = 2;
        stift.beginPath(); stift.arc(x, y, 12, 0, Math.PI * 2); stift.stroke();
        stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif"; stift.textAlign = "center";
        stift.fillText("leeg", x, y + 30); stift.textAlign = "left";
      } else {
        var r = maat[i] === GROOT ? RAD.groot : RAD.klein;
        tekenTandwiel(x, y, r, draait);
      }
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Motor", 8, 24);
    stift.textAlign = "right"; stift.fillText("Wiel", B - 8, 24); stift.textAlign = "left";
    if (draait) { stift.fillStyle = "#0f9d58"; stift.fillText("Het wiel draait!", B / 2 - 60, H - 14); }
  }

  function klik(i) {
    if (klaar || i <= 0 || i >= AANTAL - 1) return;
    maat[i] = (maat[i] + 1) % 3;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (allesDraait()) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "tandwielketen gesloten" });
    }
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    if (cx < 0 || cx > B) return -1;
    return Math.floor(cx / D);
  }
  doek.addEventListener("click", function (e) { var i = cel(e); if (i >= 0) klik(i); });
  doek.addEventListener("touchstart", function (e) { var i = cel(e); if (i >= 0) klik(i); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
