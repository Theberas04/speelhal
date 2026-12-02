// Letters rapen: maak zoveel mogelijk woorden uit het thema.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LETTERS = ["A", "A", "E", "E", "E", "E", "E", "E", "E", "E", "E", "E", "H", "I", "J", "L", "L", "L", "L", "L", "M", "N", "N", "N", "O", "O", "P", "P", "R", "R", "S", "S", "T", "T", "T", "T", "U", "Z"];
  var DOELEN = ["ALIEN", "ASTRONAUT", "HEELAL", "JUPITER", "MAAN", "MARS", "METEOR", "PLANEET", "SATELLIET", "STER", "ZON", "ZONNESTELSEL"];
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "1.2em";
  var bank = document.createElement("div"); bank.style.cssText = "display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;";
  var bouw = document.createElement("div"); bouw.style.cssText = "display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;min-height:44px;margin-top:.6rem;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "text-align:center;margin-top:.6rem;";
  var maak = knop("Maak"); var wis = knop("Wis"); var stop = knop("Stop");
  vlak.appendChild(kop); vlak.appendChild(bank); vlak.appendChild(bouw); vlak.appendChild(knoppen);
  var tiles, tray, gevonden, score, begin, klaar;
  function knop(t) { var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = t; return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() {
    tiles = shuffle(LETTERS).map(function (ch) { return { ch: ch, weg: false }; });
    tray = []; gevonden = {}; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); teken();
  }
  function teken() {
    kop.textContent = "Er zijn " + DOELEN.length + " woorden te maken. Gemaakt: " + Object.keys(gevonden).length + ".";
    bank.innerHTML = "";
    tiles.forEach(function (t, i) {
      if (t.weg) return;
      var b = knop(t.ch); b.style.fontWeight = "700";
      b.addEventListener("click", function () { if (klaar) return; tray.push(i); teken(); });
      bank.appendChild(b);
    });
    bouw.innerHTML = "";
    tray.forEach(function (ix, pos) {
      var b = knop(tiles[ix].ch); b.style.fontWeight = "700";
      b.addEventListener("click", function () { if (klaar) return; tray.splice(pos, 1); teken(); });
      bouw.appendChild(b);
    });
  }
  function maakWoord() {
    var w = tray.map(function (ix) { return tiles[ix].ch; }).join("");
    if (w.length >= 3 && DOELEN.indexOf(w) >= 0 && !gevonden[w]) {
      gevonden[w] = true; score += w.length * 10; Speelhal.bezig(score);
      tray.forEach(function (ix) { tiles[ix].weg = true; }); tray = [];
      if (Object.keys(gevonden).length >= DOELEN.length) { teken(); return eindig(); }
    } else { tray = []; }
    teken();
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: Object.keys(gevonden).length + " woorden gemaakt" }); }
  maak.addEventListener("click", maakWoord);
  wis.addEventListener("click", function () { if (klaar) return; tray = []; teken(); });
  stop.addEventListener("click", function () { if (!klaar) eindig(); });
  knoppen.appendChild(maak); knoppen.appendChild(wis); knoppen.appendChild(stop);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
