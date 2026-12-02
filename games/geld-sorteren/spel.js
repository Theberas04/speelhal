// Geld sorteren: herken de waarde van munten en briefjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WAARDEN = [["5c",5,"#c9a227"],["10c",10,"#c9a227"],["20c",20,"#c9a227"],["50c",50,"#c9a227"],
                 ["1 euro",100,"#7c8fb0"],["2 euro",200,"#7c8fb0"],["5 euro",500,"#8b6fb0"],
                 ["10 euro",1000,"#c05c7e"],["20 euro",2000,"#4f7cc0"],["50 euro",5000,"#e08a3c"]];
  var AANTAL = 8, n = 0, goed = 0, volgorde;
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var munt = document.createElement("div");
  munt.style.cssText = "width:120px;height:120px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:1.4rem;margin:12px auto;";
  vlak.appendChild(munt);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(3, 120px)";
  grid.style.gap = "10px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() { n = 0; goed = 0; volgorde = []; for (var i = 0; i < AANTAL; i++) volgorde.push(WAARDEN[Math.floor(Math.random() * WAARDEN.length)]); Speelhal.bezig(0); teken(); }

  function teken() {
    if (n >= volgorde.length) { eindig(); return; }
    var m = volgorde[n];
    klad.textContent = "Vraag " + (n + 1) + " van " + volgorde.length + ": welk bedrag is dit?";
    munt.style.background = m[2]; munt.style.color = "#fff"; munt.textContent = m[0];
    grid.innerHTML = "";
    var opties = [m];
    while (opties.length < 3) { var k = WAARDEN[Math.floor(Math.random() * WAARDEN.length)]; if (opties.indexOf(k) < 0) opties.push(k); }
    schud(opties).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.textContent = o[0];
      b.style.cssText = "height:50px;font-size:1rem;";
      b.addEventListener("click", function () { kies(o, m); });
      grid.appendChild(b);
    });
  }

  function kies(o, m) { if (o === m) goed++; n++; Speelhal.bezig(goed * 100); teken(); }
  function eindig() { Speelhal.klaar({ score: goed * 100, gewonnen: goed === volgorde.length, detail: goed + " van " + volgorde.length + " goed" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
