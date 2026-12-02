// Peg solitaire: spring over de pinnetjes tot er één overblijft.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7, M = 46;
  var bezet, gekozen, zetten, klaar, begin;
  var houder = document.createElement("div");
  houder.style.cssText = "position:relative;margin:0 auto;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.style.textAlign = "center";
  vlak.appendChild(klad);

  function geldig(i) {
    var x = i % N, y = Math.floor(i / N);
    if (x < 0 || y < 0 || x >= N || y >= N) return false;
    return !((x < 2 && y < 2) || (x > 4 && y < 2) || (x < 2 && y > 4) || (x > 4 && y > 4));
  }
  function midden(van, naar) {
    var x1 = van % N, y1 = Math.floor(van / N), x2 = naar % N, y2 = Math.floor(naar / N);
    var dx = x2 - x1, dy = y2 - y1;
    if (Math.abs(dx) + Math.abs(dy) !== 2 || (dx !== 0 && dy !== 0)) return -1;
    return (y1 + dy / 2) * N + (x1 + dx / 2);
  }

  function nieuw() {
    bezet = [];
    for (var i = 0; i < N * N; i++) bezet.push(geldig(i));
    bezet[3 * N + 3] = false; // het middelste gat is leeg
    gekozen = -1; zetten = 0; klaar = false; begin = Date.now();
    klad.textContent = "Klik een pinnetje en dan het lege vak twee stappen verder.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar || !geldig(i)) return;
    if (gekozen >= 0) {
      var mid = midden(gekozen, i);
      if (mid >= 0 && bezet[gekozen] && bezet[mid] && !bezet[i]) {
        bezet[gekozen] = false; bezet[mid] = false; bezet[i] = true;
        gekozen = -1; zetten++;
        Speelhal.bezig(zetten);
        teken();
        var over = 0;
        for (var k = 0; k < bezet.length; k++) if (bezet[k]) over++;
        if (over === 1) {
          klaar = true;
          klad.textContent = "Eén pinnetje over in " + zetten + " sprongen!";
          Speelhal.klaar({ score: Math.max(1, 200 - zetten), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "één pinnetje over in " + zetten + " sprongen" });
        }
        return;
      }
    }
    if (bezet[i]) gekozen = i; else gekozen = -1;
    teken();
  }

  function teken() {
    houder.innerHTML = "";
    houder.style.width = (N * M) + "px";
    houder.style.height = (N * M) + "px";
    for (var i = 0; i < N * N; i++) {
      if (!geldig(i)) continue;
      var b = document.createElement("button");
      b.type = "button";
      var x = i % N, y = Math.floor(i / N);
      var bg = bezet[i] ? (gekozen === i ? "#f6c94a" : "#2563eb") : "#eef1f8";
      b.style.cssText = "position:absolute;left:" + (x * M + 3) + "px;top:" + (y * M + 3) + "px;width:" + (M - 8) + "px;height:" + (M - 8) + "px;border-radius:50%;border:1px solid #cdd4e6;cursor:pointer;background:" + bg + ";";
      (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
      houder.appendChild(b);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
