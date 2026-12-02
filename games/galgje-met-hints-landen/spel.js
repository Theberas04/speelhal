// Galgje met hints met woorden uit het thema landen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "nederland", "hints": ["Hoofdstad: Amsterdam", "Land van molens en dijken", "Buurland van Belgie en Duitsland", "Ligt in Europa"]}, {"w": "duitsland", "hints": ["Hoofdstad: Berlijn", "Groot land in Europa", "Bekend van de Autobahn", "Buurland van Nederland en Polen"]}, {"w": "frankrijk", "hints": ["Hoofdstad: Parijs", "Land van de Eiffeltoren", "Bekend van stokbrood", "Ligt in West-Europa"]}, {"w": "belgie", "hints": ["Hoofdstad: Brussel", "Klein land in Europa", "Bekend van wafels en chocolade", "Buurland van Nederland"]}, {"w": "spanje", "hints": ["Hoofdstad: Madrid", "Land van stieren en flamenco", "Op het Iberisch schiereiland", "Bekend van zonnebaders"]}, {"w": "italie", "hints": ["Hoofdstad: Rome", "Laarsvormig land", "Bekend van pizza en pasta", "Ligt aan de Middellandse Zee"]}, {"w": "zweden", "hints": ["Hoofdstad: Stockholm", "Land in Scandinavie", "Bekend van Ikea", "Buurland van Noorwegen"]}, {"w": "japan", "hints": ["Hoofdstad: Tokio", "Eilandrijk in Azie", "Bekend van sushi", "Land van de rijzende zon"]}, {"w": "china", "hints": ["Hoofdstad: Peking", "Groot land in Azie", "Bekend van de Chinese muur", "Land met veel inwoners"]}, {"w": "egypte", "hints": ["Hoofdstad: Caïro", "Land in Noord-Afrika", "Bekend van piramides", "Ligt langs de Nijl"]}];
  var MET_HINTS = true;
  var LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
  var MAX = 10;
  var item, woord, geraden, fout, klaar, hintN;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:660px;width:100%";
  vlak.appendChild(scherm);
  var canvas = document.createElement("canvas");
  canvas.width = 200; canvas.height = 170;
  canvas.style.cssText = "background:#fff;border-radius:10px;";
  var ctx = canvas.getContext("2d");
  var woordVak = document.createElement("div");
  woordVak.style.cssText = "font-family:monospace;font-size:1.7rem;letter-spacing:.25rem;text-align:center;word-break:break-all";
  var hintVak = document.createElement("p");
  hintVak.style.cssText = "color:#7c3aed;font-size:.9rem;text-align:center;min-height:1.2em;margin:0";
  var foutVak = document.createElement("div");
  foutVak.style.cssText = "color:#c0272d;font-weight:600";
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center";
  scherm.appendChild(canvas);
  scherm.appendChild(woordVak);
  scherm.appendChild(hintVak);
  scherm.appendChild(foutVak);
  scherm.appendChild(bord);

  function galg() {
    ctx.clearRect(0, 0, 200, 170);
    ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(20, 160); ctx.lineTo(95, 160); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(55, 160); ctx.lineTo(55, 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(55, 20); ctx.lineTo(130, 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(130, 20); ctx.lineTo(130, 45); ctx.stroke();
    if (fout > 0) { ctx.beginPath(); ctx.arc(130, 60, 15, 0, Math.PI * 2); ctx.stroke(); }
    if (fout > 1) { ctx.beginPath(); ctx.moveTo(130, 75); ctx.lineTo(130, 115); ctx.stroke(); }
    if (fout > 2) { ctx.beginPath(); ctx.moveTo(130, 85); ctx.lineTo(110, 105); ctx.stroke(); }
    if (fout > 3) { ctx.beginPath(); ctx.moveTo(130, 85); ctx.lineTo(150, 105); ctx.stroke(); }
    if (fout > 4) { ctx.beginPath(); ctx.moveTo(130, 115); ctx.lineTo(112, 145); ctx.stroke(); }
    if (fout > 5) { ctx.beginPath(); ctx.moveTo(130, 115); ctx.lineTo(148, 145); ctx.stroke(); }
  }

  function nieuw() {
    item = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    woord = item.w; geraden = {}; fout = 0; klaar = false; hintN = 0;
    Speelhal.bezig(0);
    teken();
  }

  function raad(letter) {
    if (klaar || geraden[letter]) return;
    geraden[letter] = true;
    if (woord.indexOf(letter) < 0) {
      fout++;
      if (MET_HINTS) hintN = Math.min(item.hints.length, fout);
    }
    teken();
    if (woord.split("").every(function (l) { return geraden[l]; })) {
      klaar = true;
      teken();
      Speelhal.klaar({ score: (MAX - fout) * 10, gewonnen: true, detail: "geraden met " + fout + " fout" });
    } else if (fout >= MAX) {
      klaar = true;
      teken();
      Speelhal.klaar({ score: 0, gewonnen: false, detail: "het woord was " + woord });
    }
  }

  function teken() {
    galg();
    woordVak.textContent = woord.split("").map(function (l) { return geraden[l] ? l.toUpperCase() : "_"; }).join(" ");
    foutVak.textContent = "Fout: " + fout + " / " + MAX;
    if (MET_HINTS && hintN > 0) hintVak.textContent = "Hint: " + item.hints.slice(0, hintN).join(" | ");
    else if (MET_HINTS) hintVak.textContent = "Bij elke fout krijg je een hint.";
    bord.innerHTML = "";
    LETTERS.forEach(function (letter) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "width:36px;padding:.3rem 0;text-transform:uppercase;font-weight:600;" +
        (geraden[letter] ? (woord.indexOf(letter) >= 0 ? "background:#dcf5e6;color:#0f9d58" : "background:#fde8e8;color:#c0272d") : "");
      b.textContent = letter;
      b.disabled = !!geraden[letter];
      b.addEventListener("click", function () { raad(letter); });
      bord.appendChild(b);
    });
  }

  document.addEventListener("keydown", function (e) {
    var letter = (e.key || "").toLowerCase();
    if (/^[a-z]$/.test(letter)) raad(letter);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
