// Volgorde van grootte: klik de voorwerpen van klein naar groot.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 620, H = 360;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik eerst het kleinste voorwerp, dan het volgende, tot het grootste.";
  vlak.appendChild(klad);

  var items, volgende, klaar, kliks, mis, melding;

  function nieuw() {
    var maten = [30, 44, 60, 78, 98];
    items = maten.map(function (m, i) {
      return { maat: m, kleur: ["#2563eb", "#dc2626", "#0f9d58", "#f59e0b", "#7c3aed"][i], geplaatst: false };
    });
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = items[i]; items[i] = items[j]; items[j] = t;
    }
    var volgorde = items.slice().sort(function (a, b) { return a.maat - b.maat; });
    items.forEach(function (it, i) { it.x = 90 + i * 110; it.y = 150; it.rang = volgorde.indexOf(it); });
    volgende = 0; klaar = false; kliks = 0; mis = 0; melding = "";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    items.forEach(function (it) {
      stift.fillStyle = it.kleur;
      stift.beginPath(); stift.arc(it.x, it.y, it.maat / 2, 0, Math.PI * 2); stift.fill();
      if (it.geplaatst) {
        stift.strokeStyle = "#0f9d58"; stift.lineWidth = 3;
        stift.beginPath(); stift.arc(it.x, it.y, it.maat / 2 + 4, 0, Math.PI * 2); stift.stroke();
        stift.fillStyle = "#0f9d58"; stift.font = "bold 15px system-ui, sans-serif";
        stift.textAlign = "center"; stift.fillText(it.rang + 1, it.x, it.y + it.maat / 2 + 22); stift.textAlign = "left";
      }
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Goed " + volgende + " van " + items.length + "   Fouten " + mis, 16, 30);
    if (melding) { stift.fillStyle = melding === "goed" ? "#0f9d58" : "#dc2626"; stift.fillText(melding, B - 120, 30); }
  }

  function klik(e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (H / r.height);
    var gevonden = null;
    items.forEach(function (it) {
      if (!it.geplaatst && Math.hypot(cx - it.x, cy - it.y) < it.maat / 2 + 6) gevonden = it;
    });
    if (!gevonden) return;
    kliks++;
    if (gevonden.rang === volgende) {
      gevonden.geplaatst = true; volgende++; melding = "goed";
    } else { mis++; melding = "mis"; }
    Speelhal.bezig(volgende);
    teken();
    if (volgende === items.length) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: kliks, gewonnen: mis <= 2, detail: kliks + " klikken, " + mis + " fout" });
    }
  }

  doek.addEventListener("click", klik);
  doek.addEventListener("touchstart", function (e) { klik(e); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
