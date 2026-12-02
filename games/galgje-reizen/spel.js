// Galgje: raad het woord letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["PASPOORT", "Daar staan je naam en foto in."], ["VLIEGTUIG", "Daarmee ga je de lucht in."], ["VAKANTIE", "Vrije dagen weg van huis."], ["BESTEMMING", "De plek waar je naartoe gaat."], ["LUCHTHAVEN", "Waar de vliegtuigen opstijgen."], ["RESTAURANT", "Daar eet je uit de kaart."], ["SOUVENIR", "Een aandenken van je reis."], ["CAMPING", "Slapen in een tent op een veld."], ["WOESTIJN", "Heel droog land met veel zand."], ["MUSEUM", "Daar hangen oude schilderijen."]], MET_HINTS = false;
  var woord, hint, geraden, fout, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:640px";
  vlak.appendChild(scherm);
  var galg = document.createElement("canvas");
  galg.width = 200; galg.height = 180;
  galg.style.cssText = "background:#f7f8fc;border-radius:12px";
  var vakWoord = document.createElement("div");
  vakWoord.style.cssText = "font:700 1.7rem system-ui;letter-spacing:.25rem;min-height:2rem";
  var vakHint = document.createElement("p");
  vakHint.className = "klad";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(7, 42px)";
  knoppen.style.gap = "6px";
  scherm.appendChild(galg); scherm.appendChild(vakWoord); scherm.appendChild(knoppen);
  scherm.appendChild(vakHint);
  var ALFA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  function nieuw() {
    var p = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    woord = p[0]; hint = p[1];
    geraden = {}; fout = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    tekenKnoppen(); teken();
  }

  function raadLetter(l) {
    if (klaar || geraden[l]) return;
    geraden[l] = true;
    if (woord.indexOf(l) < 0) fout++;
    teken();
    if (fout >= 6) return einde(false);
    if (geheim() === woord) return einde(true);
  }

  function geheim() {
    var uit = "";
    for (var i = 0; i < woord.length; i++) uit += geraden[woord[i]] ? woord[i] : "_";
    return uit;
  }

  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? Math.max(20, 200 - fout * 20) : 0,
      tijdMs: Date.now() - begintijd, zetten: fout, gewonnen: gewonnen,
      detail: gewonnen ? "geraden met " + fout + " fouten" : "het woord was " + woord });
  }

  function tekenKnoppen() {
    knoppen.innerHTML = "";
    ALFA.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = l;
      b.dataset.l = l;
      b.addEventListener("click", function () { raadLetter(l); });
      knoppen.appendChild(b);
    });
  }

  function tekenGalg() {
    var g = galg.getContext("2d");
    g.clearRect(0, 0, galg.width, galg.height);
    g.strokeStyle = "#12203a"; g.lineWidth = 4; g.lineCap = "round";
    g.beginPath(); g.moveTo(30, 170); g.lineTo(150, 170); g.stroke();  // grond
    g.beginPath(); g.moveTo(60, 170); g.lineTo(60, 30); g.lineTo(140, 30);
    g.lineTo(140, 50); g.stroke();                                       // galg
    g.strokeStyle = "#c0272d";
    if (fout >= 1) { g.beginPath(); g.arc(140, 64, 14, 0, Math.PI * 2); g.stroke(); }   // hoofd
    if (fout >= 2) { g.beginPath(); g.moveTo(140, 78); g.lineTo(140, 120); g.stroke(); } // lijf
    if (fout >= 3) { g.beginPath(); g.moveTo(140, 88); g.lineTo(115, 105); g.stroke(); } // arm
    if (fout >= 4) { g.beginPath(); g.moveTo(140, 88); g.lineTo(165, 105); g.stroke(); } // arm
    if (fout >= 5) { g.beginPath(); g.moveTo(140, 120); g.lineTo(122, 148); g.stroke(); } // been
    if (fout >= 6) { g.beginPath(); g.moveTo(140, 120); g.lineTo(158, 148); g.stroke(); } // been
  }

  function teken() {
    tekenGalg();
    vakWoord.textContent = geheim().split("").join(" ");
    Array.prototype.forEach.call(knoppen.children, function (b) {
      var l = b.dataset.l;
      b.disabled = !!geraden[l];
      if (geraden[l]) b.style.opacity = "0.45";
      if (geraden[l] && woord.indexOf(l) >= 0) b.style.background = "#d1fae5";
      if (geraden[l] && woord.indexOf(l) < 0) b.style.background = "#fde2e2";
    });
    vakHint.textContent = (MET_HINTS && fout > 0) ? "Hint: " + hint : (fout + " van 6 fouten");
  }

  document.addEventListener("keydown", function (e) {
    var l = (e.key || "").toUpperCase();
    if (l.length === 1 && l >= "A" && l <= "Z") raadLetter(l);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();