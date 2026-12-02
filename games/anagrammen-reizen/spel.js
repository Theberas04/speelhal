// Anagrammen: klik de letters in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["VLIEGTUIG", "PASPOORT", "VAKANTIE", "STATION", "LUCHTHAVEN", "RESTAURANT", "WOESTIJN", "SOUVENIR", "BESTEMMING"];
  var woord, tiles, gemaak, geprobeerd, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var vakWoord = document.createElement("div");
  vakWoord.style.cssText = "font:700 1.9rem system-ui;letter-spacing:.3rem;min-height:2.2rem";
  var vakTiles = document.createElement("div");
  vakTiles.className = "grid";
  vakTiles.style.gap = "6px";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(vakWoord); scherm.appendChild(vakTiles); scherm.appendChild(klad);

  function nieuw() {
    geprobeerd = {}; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    volgend();
  }

  function volgend() {
    var rest = WOORDEN.filter(function (w) { return !geprobeerd[w]; });
    if (!rest.length) return einde();
    woord = rest[Math.floor(Math.random() * rest.length)];
    tiles = woord.split("");
    for (var i = tiles.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = tiles[i]; tiles[i] = tiles[j]; tiles[j] = t;
    }
    if (tiles.join("") === woord && woord.length > 1) { var a = tiles[0]; tiles[0] = tiles[1]; tiles[1] = a; }
    gemaak = [];
    teken();
  }

  function kies(i) {
    if (klaar || i < 0 || gemaak.indexOf(i) >= 0) return;
    gemaak.push(i);
    Speelhal.bezig(gemaak.length * 10);
    teken();
    if (gemaak.length === woord.length) {
      if (gemaak.map(function (k) { return tiles[k]; }).join("") === woord) {
        geprobeerd[woord] = true;
        volgend();
      } else {
        gemaak = [];
        teken();
      }
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: Math.max(0, 600 - Math.round(ms / 1000)), tijdMs: ms,
      gewonnen: true, detail: "alle " + WOORDEN.length + " woorden geraden" });
  }

  function teken() {
    vakWoord.textContent = gemaak.map(function (k) { return tiles[k]; }).join(" ");
    vakTiles.innerHTML = "";
    tiles.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:46px;height:46px;font-weight:700;font-size:1.2rem;border-radius:9px;";
      b.textContent = t;
      if (gemaak.indexOf(i) >= 0) b.style.opacity = "0.4";
      (function (k) { b.addEventListener("click", function () { kies(k); }); })(i);
      vakTiles.appendChild(b);
    });
    klad.textContent = "Letters: " + tiles.length + " — al " + Object.keys(geprobeerd).length +
      " van " + WOORDEN.length + " woorden";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();