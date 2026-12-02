// Kruiswoordpuzzel: kleding -- vul de woorden in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 7, H = 10;
  var WOORDEN = [
    ["MANTEL", 0, 4, "H", "lang kledingstuk tot over de knie"],
    ["SJAAL", 5, 0, "V", "doe je om je nek als het koud is"],
    ["HEMD", 0, 2, "V", "kledingstuk met knopen, onder een trui"],
    ["TRUI", 3, 4, "V", "warm bovenstuk van wol"],
    ["JURK", 2, 6, "H", "kledingstuk uit een stuk, vaak voor meisjes"],
    ["KIEL", 5, 6, "V", "blauwe werkjas"],
    ["MUTS", 2, 0, "H", "hoofddeksel van wol"],
    ["PET", 4, 8, "H", "hoofddeksel met een klep"]
  ];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var cellen, invoerVakken, klaar, start;

  function nieuw() {
    klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = "";
    cellen = {};
    WOORDEN.forEach(function (w) {
      for (var i = 0; i < w[0].length; i++) {
        var cx = w[1] + (w[3] === "H" ? i : 0), cy = w[2] + (w[3] === "V" ? i : 0);
        cellen[cx + "," + cy] = w[0][i];
      }
    });
    var rooster = document.createElement("div");
    rooster.style.cssText = "display:grid;grid-template-columns:repeat(" + B + ",1fr);gap:3px;width:min(100%,300px)";
    invoerVakken = {};
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < B; x++) {
        var vak = document.createElement("div");
        vak.style.cssText = "aspect-ratio:1;border-radius:4px";
        var sleutel = x + "," + y;
        if (cellen[sleutel]) {
          var inp = document.createElement("input");
          inp.type = "text"; inp.maxLength = 1; inp.autocapitalize = "characters";
          inp.dataset.sleutel = sleutel;
          inp.style.cssText = "width:100%;height:100%;text-align:center;font:700 1rem system-ui;text-transform:uppercase;" +
            "border:1px solid #cfd3e0;border-radius:4px;padding:0";
          invoerVakken[sleutel] = inp;
          vak.appendChild(inp);
        } else {
          vak.style.background = "#f1f2f7";
        }
        rooster.appendChild(vak);
      }
    }
    var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Controleer";
    knop.style.cssText += ";min-height:2.9rem;font-size:1.05rem";
    knop.addEventListener("click", controleer);
    kader.appendChild(rooster); kader.appendChild(knop);
    var lijst = document.createElement("div");
    lijst.className = "klad";
    lijst.style.cssText += ";text-align:left;color:#1b1f2a";
    lijst.innerHTML = WOORDEN.map(function (w) { return w[0].length + " letters: " + w[4]; }).join("<br>");
    kader.appendChild(lijst);
    Speelhal.bezig(0);
  }
  function controleer() {
    if (klaar) return;
    var fout = 0;
    Object.keys(invoerVakken).forEach(function (k) {
      var inp = invoerVakken[k];
      if ((inp.value || "").toUpperCase() !== cellen[k]) { fout++; inp.style.borderColor = "#c0272d"; }
      else inp.style.borderColor = "#0f9d58";
    });
    if (fout === 0) {
      klaar = true; klad.textContent = "Kruiswoord helemaal goed!";
      Speelhal.klaar({ score: 80, tijdMs: Date.now() - start, zetten: 1, gewonnen: true, detail: "kruiswoord opgelost" });
    } else {
      klad.textContent = fout + " vakjes kloppen nog niet.";
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();