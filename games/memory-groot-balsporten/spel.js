// Memory: zoek de paren met dezelfde woorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ALLE = ["voetbal", "basketbal", "handbal", "volleybal", "waterpolo", "hockey", "tennis", "rugby"];
  var PAREN = 8;
  var DONKER = false;
  var kaarten, open, vast, gevonden, zetten, klaar, vergrendeld;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(4, 84px)";
  grid.style.gap = "8px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = DONKER ? "De woorden zijn even te zien. Onthoud ze en tik dan twee dezelfde." : "Tik twee kaartjes met hetzelfde woord.";
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    var paar = ALLE.slice(0, PAREN);
    kaarten = schud(paar.concat(paar));
    open = new Array(kaarten.length).fill(false);
    vast = new Array(kaarten.length).fill(false);
    gevonden = 0; zetten = 0; klaar = false; vergrendeld = false;
    Speelhal.bezig(0);
    teken();
    if (DONKER) {
      for (var i = 0; i < open.length; i++) open[i] = true;
      teken();
      setTimeout(function () {
        if (zetten === 0 && !klaar) {
          for (var j = 0; j < open.length; j++) open[j] = false;
          teken();
        }
      }, 2500);
    }
  }

  function teken() {
    grid.innerHTML = "";
    kaarten.forEach(function (w, i) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje";
      k.style.cssText = "width:84px;height:84px;font-size:0.9rem;font-weight:700;border-radius:10px;" +
        "background:" + (vast[i] ? "#d7f5e0" : (open[i] ? "#eaf2ff" : "#eef1f9")) + ";";
      k.textContent = open[i] || vast[i] ? w : "?";
      k.addEventListener("click", function () { kies(i); });
      grid.appendChild(k);
    });
  }

  function kies(i) {
    if (klaar || vergrendeld || open[i] || vast[i]) return;
    open[i] = true;
    teken();
    var gekozen = [];
    for (var j = 0; j < open.length; j++) if (open[j] && !vast[j]) gekozen.push(j);
    if (gekozen.length < 2) return;
    zetten++;
    Speelhal.bezig(zetten);
    var a = gekozen[0], b = gekozen[1];
    if (kaarten[a] === kaarten[b]) {
      vast[a] = vast[b] = true;
      gevonden++;
      if (gevonden === PAREN) {
        klaar = true;
        Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: "alle paren in " + zetten + " zetten" });
      }
      teken();
    } else {
      vergrendeld = true;
      setTimeout(function () {
        open[a] = false; open[b] = false;
        vergrendeld = false;
        if (!klaar) teken();
      }, 750);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
