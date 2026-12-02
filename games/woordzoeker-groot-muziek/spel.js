// Woordzoeker: vind de muziekwoorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 10;
  var GEHEIM = false;
  var WOORDEN = ["gitaar", "piano", "drum", "fluit", "viool", "zang", "noot", "harp"];
  var LETTERS = "abcdefghijklmnopqrstuvwxyz";
  var rooster, gevonden, eerste, klaar, geheimVak;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(" + B + ", 34px)";
  grid.style.gap = "3px";
  grid.style.touchAction = "manipulation";
  vlak.appendChild(grid);
  var lijst = document.createElement("p");
  lijst.className = "klein";
  vlak.appendChild(lijst);
  geheimVak = document.createElement("p");
  geheimVak.className = "klad";
  vlak.appendChild(geheimVak);

  function maakRooster() {
    rooster = [];
    for (var i = 0; i < B * B; i++) rooster.push("");
    WOORDEN.forEach(function (w, wi) {
      for (var poging = 0; poging < 60; poging++) {
        var horiz = Math.random() < 0.5;
        var x = Math.floor(Math.random() * B), y = Math.floor(Math.random() * B);
        if (horiz) x = Math.floor(Math.random() * (B - w.length + 1));
        else y = Math.floor(Math.random() * (B - w.length + 1));
        var kan = true;
        for (var k = 0; k < w.length; k++) {
          var cx = horiz ? x + k : x, cy = horiz ? y : y + k;
          if (rooster[cy * B + cx] && rooster[cy * B + cx] !== w[k]) { kan = false; break; }
        }
        if (!kan) continue;
        for (var m = 0; m < w.length; m++) {
          var ex = horiz ? x + m : x, ey = horiz ? y : y + m;
          rooster[ey * B + ex] = w[m];
        }
        return;
      }
    });
  }

  function nieuw() {
    gevonden = []; eerste = null; klaar = false;
    maakRooster();
    for (var i = 0; i < rooster.length; i++) if (!rooster[i]) rooster[i] = LETTERS[Math.floor(Math.random() * 26)];
    Speelhal.bezig(0);
    teken();
  }

  function koppen(i, kleur) {
    var k = grid.children[i];
    if (k) k.style.background = kleur;
  }

  function teken() {
    grid.innerHTML = "";
    for (var i = 0; i < B * B; i++) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:34px;height:34px;padding:0;font-size:0.95rem;text-transform:uppercase;";
      k.textContent = rooster[i];
      (function (idx) { k.addEventListener("click", function () { tik(idx); }); })(i);
      grid.appendChild(k);
    }
    var zoek = WOORDEN.filter(function (w) { return gevonden.indexOf(w) < 0; });
    lijst.textContent = "Nog te vinden: " + zoek.join(", ");
    if (GEHEIM) {
      var s = "";
      WOORDEN.forEach(function (w, i2) { s += gevonden.indexOf(w) >= 0 ? GEHEIM[i2] : "_"; });
      geheimVak.textContent = "Geheim: " + s;
    }
  }

  function tik(i) {
    if (klaar) return;
    if (eerste === null) { eerste = i; koppen(i, "#dbeafe"); return; }
    var a = eerste, b = i;
    eerste = null;
    koppen(a, "");
    var ax = a % B, ay = Math.floor(a / B), bx = b % B, by = Math.floor(b / B);
    var s = "";
    if (ay === by) { var x0 = Math.min(ax, bx), y0 = ay; for (var x = Math.min(ax, bx); x <= Math.max(ax, bx); x++) s += rooster[y0 * B + x]; }
    else if (ax === bx) { var yy = Math.min(ay, by); for (var y = Math.min(ay, by); y <= Math.max(ay, by); y++) s += rooster[y * B + ax]; }
    else return;
    var om = s.split("").reverse().join("");
    var w = WOORDEN.filter(function (q) { return (q === s || q === om) && gevonden.indexOf(q) < 0; })[0];
    if (w) {
      gevonden.push(w);
      Speelhal.bezig(gevonden.length * 100);
      for (var c = 0; c < B * B; c++) koppen(c, gevondenZoek(c) ? "#d7f5e0" : "");
      teken();
      if (gevonden.length === WOORDEN.length) { klaar = true; Speelhal.klaar({ score: WOORDEN.length * 100, gewonnen: true, detail: "alle woorden gevonden" }); }
    } else {
      teken();
    }
  }

  function gevondenZoek(idx) { return false; }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
