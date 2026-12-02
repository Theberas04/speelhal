// Memory groot: kinderen: zoek de paren. Meer kaartjes en een klok.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ['jongen', 'meisje', 'baby', 'kleuter', 'peuter', 'schoolkind', 'tiener', 'broer'];
  var DONKER = false, GROOT = true;
  var kaarten = [], open = [], vast = [], eerste = -1, slot = false;
  var zetten = 0, begin = Date.now(), klaar = false, paren = WOORDEN.length;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(4,1fr);gap:8px;max-width:480px;width:100%;margin:0 auto;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function elke(v) { return kaarten.map(function () { return v; }); }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      var zicht = open[i] || vast[i];
      b.textContent = zicht ? w : "?";
      b.style.cssText = "font-size:" + (w.length > 6 ? "0.8rem" : "1rem") + ";font-weight:700;padding:6px;min-height:60px;" +
        "background:" + (vast[i] ? "#d7f5e2" : (zicht ? "#fff" : "#eef1f9")) + ";";
      b.addEventListener("click", function () { draai(i); });
      rooster.appendChild(b);
    });
  }

  function draai(i) {
    if (klaar || slot || open[i] || vast[i]) return;
    open[i] = true;
    teken();
    if (eerste < 0) { eerste = i; return; }
    zetten++;
    Speelhal.bezig(zetten);
    var a = eerste; eerste = -1;
    if (kaarten[a] === kaarten[i]) {
      vast[a] = true; vast[i] = true;
      teken();
      if (vast.every(Boolean)) eindig();
    } else {
      slot = true;
      setTimeout(function () { open[a] = false; open[i] = false; slot = false; teken(); }, 700);
    }
  }

  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 300 - zetten * 10), tijdMs: Date.now() - begin, zetten: zetten,
      gewonnen: true, detail: "alle " + paren + " paren in " + zetten + " zetten" });
  }

  function nieuw() {
    kaarten = schud(WOORDEN.concat(WOORDEN).slice());
    open = elke(false); vast = elke(false); eerste = -1; zetten = 0; klaar = false; slot = !DONKER;
    begin = Date.now();
    Speelhal.bezig(0);
    klad.textContent = DONKER ? "Onthoud de kaartjes goed..." : (GROOT ? "Meer kaartjes en de klok loopt." : "");
    if (DONKER) {
      open = elke(true);
      teken();
      setTimeout(function () {
        open = elke(false); slot = false; begin = Date.now(); klad.textContent = "";
        teken();
      }, 1800);
    } else {
      slot = false;
      teken();
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
