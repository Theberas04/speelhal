(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["FIETS", ["twee wielen", "je trapt zelf", "heeft een bel en een mandje"]], ["AUTO", ["vier wielen", "heeft een motor en een stuur", "die parkeer je"]], ["TREIN", ["rijdt op rails", "je stapt in op een station", "hij heeft wagons"]], ["BOOT", ["vaart op water", "heeft een schroef of een zeil", "ligt in de haven"]], ["BUS", ["grote auto", "er passen veel mensen in", "stopt bij een halte"]], ["TRAM", ["rijdt op rails in de stad", "hangt aan draden boven de straat", "je belt aan om te stoppen"]], ["VLIEGTUIG", ["vliegt door de lucht", "heeft vleugels en een piloot", "start vanaf de luchthaven"]], ["RAKET", ["gaat naar de ruimte", "helpt de maan bereiken", "brandt en sist"]], ["HELIKOPTER", ["heeft een rotor", "kan recht omhoog stijgen", "maakt klap-klap geluid"]], ["TRACTOR", ["werkt op de boerderij", "heeft heel grote wielen", "trekt de ploeg"]], ["SCOOTER", ["twee wielen met motor", "je staat erop", "heeft een plankje"]], ["METRO", ["gaat onder de grond", "snelle trein in de stad", "je komt er met de roltrap"]]];
  var MET_HINT = false;
  var MAXFOUT = 7;
  var woord = "", hints = [], geraden = [], fout = 0, klaar = false, begintijd = 0;

  var canvas = document.createElement("canvas");
  canvas.width = 210; canvas.height = 200;
  var ctx = canvas.getContext("2d");
  var woordvak = document.createElement("h2");
  woordvak.style.cssText = "letter-spacing:.35rem;font-size:1.7rem;margin:.3rem 0;text-align:center;";
  var hintvak = document.createElement("p");
  hintvak.className = "klad";
  hintvak.textContent = MET_HINT ? "Elke fout geeft een hint." : "";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(7, minmax(38px, 1fr))";
  rooster.style.gap = "6px";
  rooster.style.marginTop = "8px";
  vlak.appendChild(canvas);
  vlak.appendChild(woordvak);
  vlak.appendChild(hintvak);
  vlak.appendChild(rooster);

  var LETTERS = [];
  for (var c = 65; c <= 90; c++) LETTERS.push(String.fromCharCode(c));

  function nieuw() {
    var r = Math.floor(Math.random() * WOORDEN.length);
    woord = WOORDEN[r][0];
    hints = WOORDEN[r][1];
    geraden = []; fout = 0; klaar = false; begintijd = Date.now();
    hintvak.textContent = MET_HINT ? "Elke fout geeft een hint." : "";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    woordvak.textContent = woord.split("").map(function (ch) {
      return geraden.indexOf(ch) >= 0 ? ch : "_";
    }).join(" ");
    rooster.innerHTML = "";
    LETTERS.forEach(function (l) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.style.cssText = "min-height:44px;font-weight:700;";
      knop.textContent = l;
      if (geraden.indexOf(l) >= 0) {
        knop.style.background = "#eef1f9";
        knop.style.color = "#9aa1b3";
      }
      knop.addEventListener("click", function () { raad(l); });
      rooster.appendChild(knop);
    });
    galg();
  }

  function raad(l) {
    if (klaar || geraden.indexOf(l) >= 0) return;
    geraden.push(l);
    if (woord.indexOf(l) < 0) {
      fout++;
      if (MET_HINT) hintvak.textContent = "Hint: " + hints[Math.min(fout, hints.length) - 1];
    }
    Speelhal.bezig(woord.split("").filter(function (ch) { return geraden.indexOf(ch) >= 0; }).length * 10);
    teken();
    if (gewonnen()) return einde(true);
    if (fout >= MAXFOUT) einde(false);
  }

  function gewonnen() {
    for (var i = 0; i < woord.length; i++) if (geraden.indexOf(woord[i]) < 0) return false;
    return true;
  }

  function einde(win) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: win ? Math.max(0, (MAXFOUT - fout) * 20) : 0,
      tijdMs: Date.now() - begintijd,
      zetten: geraden.length,
      gewonnen: win,
      detail: win ? "geraden met " + fout + " fouten" : "het woord was " + woord
    });
  }

  function galg() {
    var s = 18;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#5b4a3f"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(s, 190); ctx.lineTo(130, 190);
    ctx.moveTo(50, 190); ctx.lineTo(50, 25);
    ctx.moveTo(50, 25); ctx.lineTo(125, 25);
    ctx.moveTo(125, 25); ctx.lineTo(125, 48);
    ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = "#c0272d";
    if (fout >= 1) { ctx.beginPath(); ctx.arc(125, 63, 15, 0, Math.PI * 2); ctx.stroke(); }
    if (fout >= 2) { ctx.beginPath(); ctx.moveTo(125, 78); ctx.lineTo(125, 130); ctx.stroke(); }
    if (fout >= 3) { ctx.beginPath(); ctx.moveTo(125, 90); ctx.lineTo(103, 112); ctx.stroke(); }
    if (fout >= 4) { ctx.beginPath(); ctx.moveTo(125, 90); ctx.lineTo(147, 112); ctx.stroke(); }
    if (fout >= 5) { ctx.beginPath(); ctx.moveTo(125, 130); ctx.lineTo(107, 165); ctx.stroke(); }
    if (fout >= 6) { ctx.beginPath(); ctx.moveTo(125, 130); ctx.lineTo(143, 165); ctx.stroke(); }
    if (fout >= 7) {
      ctx.fillStyle = "#c0272d";
      ctx.beginPath(); ctx.arc(119, 60, 2.4, 0, Math.PI * 2); ctx.arc(131, 60, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(125, 73, 6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
