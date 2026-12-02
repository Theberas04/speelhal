// puzzel op een zeshoekrooster: klik tot alle lichtjes uit zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R = 5, M = 52;
  var cellen, index, aan, buur, klaar, zetten, begin;
  var houder = document.createElement("div");
  houder.style.cssText = "position:relative;margin:0 auto;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.style.textAlign = "center";
  vlak.appendChild(klad);

  function hoort(x, y) { return !((x === 0 && y === 0) || (x === 4 && y === 0) || (x === 0 && y === 4) || (x === 4 && y === 4)); }

  function bouw() {
    cellen = []; index = {};
    for (var y = 0; y < R; y++) for (var x = 0; x < R; x++) {
      if (hoort(x, y)) { index[x + "," + y] = cellen.length; cellen.push([x, y]); }
    }
    buur = cellen.map(function (c) {
      var x = c[0], y = c[1], uit = [index[x + "," + y]];
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var k = index[(x + d[0]) + "," + (y + d[1])];
        if (k !== undefined) uit.push(k);
      });
      return uit;
    });
  }
  function schakel(i) { buur[i].forEach(function (j) { aan[j] = !aan[j]; }); }

  function nieuw() {
    bouw();
    aan = cellen.map(function () { return false; });
    var tel = 0;
    while (tel++ < 10) schakel(Math.floor(Math.random() * cellen.length));
    if (aan.every(function (a) { return !a; })) aan[Math.floor(Math.random() * aan.length)] = true;
    klaar = false; zetten = 0; begin = Date.now();
    klad.textContent = "Klik op een vak: dat vak en de buren klappen om. Doel: alles uit.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar) return;
    schakel(i);
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (aan.every(function (a) { return !a; })) {
      klaar = true;
      klad.textContent = "Alle lichtjes uit in " + zetten + " zetten!";
      Speelhal.klaar({ score: Math.max(1, 200 - zetten), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "alles uit in " + zetten + " zetten" });
    }
  }

  function teken() {
    houder.innerHTML = "";
    houder.style.width = (R * M) + "px";
    houder.style.height = (R * M) + "px";
    cellen.forEach(function (c, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.style.cssText = "position:absolute;left:" + (c[0] * M + 3) + "px;top:" + (c[1] * M + 3) + "px;width:" + (M - 8) + "px;height:" + (M - 8) + "px;border-radius:9px;border:1px solid #e6e8f0;cursor:pointer;background:" + (aan[i] ? "#ffcf4d" : "#eef1f8") + ";";
      b.addEventListener("click", (function (idx) { return function () { klik(idx); }; })(i));
      houder.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
