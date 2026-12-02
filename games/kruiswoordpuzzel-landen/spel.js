// Kruiswoordpuzzel: landen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var OPLOSSING = ["CHINA", "U..E.", "B..P.", "A..A.", ".MALI"];
  var B = 5, H = 5;
  var KLUIS = "1 horizontaal: groot land in Azie. 3 horizontaal: land in West-Afrika. 1 verticaal: eiland in de Caribische Zee. 2 verticaal: land in de Himalaya.";
  var cellen, klaar, startTijd, klokId;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(" + B + ", 46px)";
  grid.style.gap = "3px";
  vlak.appendChild(grid);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  vlak.appendChild(knop);

  function actief(x, y) { return OPLOSSING[y][x] !== "."; }

  function nieuw() {
    if (klokId) { clearInterval(klokId); klokId = null; }
    klaar = false; startTijd = Date.now(); cellen = [];
    klad.textContent = "";
    knop.textContent = "Controleer";
    Speelhal.bezig(0);
    teken();
    klokId = setInterval(function () {
      if (!klaar) klad.textContent = "Tijd: " + window.SpeelhalTijd(Date.now() - startTijd) + "   " + KLUIS;
    }, 500);
  }

  function nummer(x, y) {
    var n = 0;
    for (var yy = 0; yy < H; yy++) for (var xx = 0; xx < B; xx++) {
      if (!actief(xx, yy)) continue;
      var overStart = (xx === 0 || !actief(xx - 1, yy)) && (xx + 1 < B && actief(xx + 1, yy));
      var neerStart = (yy === 0 || !actief(xx, yy - 1)) && (yy + 1 < H && actief(xx, yy + 1));
      if (overStart || neerStart) { n++; if (xx === x && yy === y) return n; }
    }
    return 0;
  }

  function teken() {
    grid.innerHTML = "";
    cellen = [];
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      if (!actief(x, y)) {
        var z = document.createElement("div");
        z.style.cssText = "width:46px;height:46px;background:#1b1f2a;border-radius:6px;";
        grid.appendChild(z);
        continue;
      }
      var wrap = document.createElement("div");
      wrap.style.cssText = "position:relative;width:46px;height:46px;";
      var num = nummer(x, y);
      if (num) {
        var lbl = document.createElement("span");
        lbl.style.cssText = "position:absolute;top:1px;left:3px;font-size:.6rem;color:#6b7280;z-index:1";
        lbl.textContent = num;
        wrap.appendChild(lbl);
      }
      var inp = document.createElement("input");
      inp.maxLength = 1;
      inp.autocomplete = "off";
      inp.style.cssText = "width:46px;height:46px;text-align:center;font-size:1.2rem;font-weight:700;text-transform:uppercase;border:1px solid #e6e8f0;border-radius:6px;background:#fff;color:#1b1f2a;padding:.6rem .1rem .1rem";
      inp.addEventListener("input", function () {
        this.value = this.value.replace(/[^a-zA-Z]/g, "").slice(0, 1).toUpperCase();
        if (klaar) return;
        this.style.background = "#fff";
        this.style.color = "#1b1f2a";
        if (allesGevuld()) check();
      });
      wrap.appendChild(inp);
      grid.appendChild(wrap);
      cellen.push({ x: x, y: y, letter: OPLOSSING[y][x], inp: inp });
    }
  }

  function allesGevuld() {
    return cellen.every(function (c) { return c.inp.value.length === 1; });
  }

  function check() {
    if (klaar) return;
    var fout = 0;
    cellen.forEach(function (c) {
      if ((c.inp.value || "").toUpperCase() === c.letter) { c.inp.style.background = "#dcf5e6"; c.inp.style.color = "#0f9d58"; }
      else { c.inp.style.background = "#fde8e8"; c.inp.style.color = "#c0272d"; fout++; }
    });
    if (fout === 0) {
      klaar = true;
      var sec = Math.round((Date.now() - startTijd) / 1000);
      knop.textContent = "Gehaald!";
      klad.textContent = "Goed! Alles klopt in " + sec + " seconden.";
      Speelhal.klaar({ score: sec, tijdMs: Date.now() - startTijd, zetten: sec, gewonnen: true, detail: "kruiswoordpuzzel opgelost" });
    } else {
      klad.textContent = "Nog " + fout + " vakje(s) niet goed.";
    }
  }

  knop.addEventListener("click", check);
  document.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
