// Doolhof met twee lagen: de ene laag opent wat de andere sluit.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var G = 15;
  var muur, laag, poort, pos, doel, begin, klaarVlag, zetten;
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:1px;margin:0 auto;width:max-content;background:#1b1f2a;padding:2px;border-radius:6px;";
  var klad = document.createElement("p"); klad.className = "klad";
  var bediening = document.createElement("p");
  bediening.style.cssText = "display:flex;gap:8px;justify-content:center;margin-top:8px;";
  var wissel = document.createElement("button");
  wissel.type = "button"; wissel.className = "knopje klein"; wissel.textContent = "Wissel laag (spatie)";
  wissel.addEventListener("click", wisselLaag);
  bediening.appendChild(wissel);
  vlak.appendChild(rooster); vlak.appendChild(bediening); vlak.appendChild(klad);

  function idx(x, y) { return y * G + x; }

  function genereer() {
    muur = []; for (var i = 0; i < G * G; i++) muur.push(true);
    var stapel = [[1, 1]];
    muur[idx(1, 1)] = false;
    while (stapel.length) {
      var c = stapel[stapel.length - 1];
      var x = c[0], y = c[1];
      var buur = [];
      [[2, 0], [-2, 0], [0, 2], [0, -2]].forEach(function (d) {
        var nx = x + d[0], ny = y + d[1];
        if (nx > 0 && ny > 0 && nx < G - 1 && ny < G - 1 && muur[idx(nx, ny)]) buur.push([nx, ny, x + d[0] / 2, y + d[1] / 2]);
      });
      if (!buur.length) { stapel.pop(); continue; }
      var k = buur[Math.floor(Math.random() * buur.length)];
      muur[idx(k[2], k[3])] = false;
      muur[idx(k[0], k[1])] = false;
      stapel.push([k[0], k[1]]);
    }
  }

  function pad(start, eind) {
    var vorige = new Array(G * G).fill(-1);
    var rij = [start]; vorige[start] = start;
    var kop = 0;
    while (kop < rij.length) {
      var i = rij[kop++];
      if (i === eind) break;
      var x = i % G, y = Math.floor(i / G);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var nx = x + d[0], ny = y + d[1];
        if (nx >= 0 && ny >= 0 && nx < G && ny < G) {
          var j = idx(nx, ny);
          if (!muur[j] && vorige[j] < 0) { vorige[j] = i; rij.push(j); }
        }
      });
    }
    var uit = [], i2 = eind;
    while (i2 !== start && i2 >= 0) { uit.push(i2); i2 = vorige[i2]; }
    uit.push(start); uit.reverse();
    return uit;
  }

  function nieuw() {
    genereer();
    var start = idx(1, 1), eind = idx(G - 2, G - 2);
    var route = pad(start, eind);
    poort = route.length > 4 ? route[Math.floor(route.length / 2)] : -1;
    laag = 0; pos = start; doel = eind; begin = Date.now(); klaarVlag = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function wisselLaag() { if (klaarVlag) return; laag = 1 - laag; teken(); }

  function vrij(i) {
    if (muur[i]) return false;
    if (laag === 0 && i === poort) return false;
    return true;
  }

  function beweeg(dx, dy) {
    if (klaarVlag) return;
    var x = pos % G + dx, y = Math.floor(pos / G) + dy;
    if (x < 0 || y < 0 || x >= G || y >= G) return;
    var j = idx(x, y);
    if (!vrij(j)) return;
    pos = j; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (pos === doel) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "doolhof door twee lagen" }); }
  }

  function teken() {
    rooster.innerHTML = "";
    rooster.style.gridTemplateColumns = "repeat(" + G + ",20px)";
    for (var i = 0; i < G * G; i++) {
      var d = document.createElement("div");
      var bg = "#ffffff";
      if (muur[i]) bg = "#1b1f2a";
      else if (i === poort) bg = laag === 0 ? "#c0272d" : "#0f9d58";
      if (i === doel) bg = "#f59e0b";
      d.style.cssText = "width:20px;height:20px;background:" + bg + ";";
      if (i === pos) d.style.boxShadow = "inset 0 0 0 4px #2563eb";
      rooster.appendChild(d);
    }
    klad.textContent = "Pijltjes of WASD om te lopen. De rode/groene poort is open in de andere laag. Gezet: " + zetten + ".";
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowUp" || k === "w" || k === "W") beweeg(0, -1);
    else if (k === "ArrowDown" || k === "s" || k === "S") beweeg(0, 1);
    else if (k === "ArrowLeft" || k === "a" || k === "A") beweeg(-1, 0);
    else if (k === "ArrowRight" || k === "d" || k === "D") beweeg(1, 0);
    else if (k === " ") wisselLaag();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
