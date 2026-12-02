// Nonogram: kleur de vakjes volgens de getallen en zie de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOEL = [[false, false, true, false, false], [false, true, true, true, false], [true, true, true, true, true], [false, true, true, true, false], [false, true, false, true, false]];
  var N = 5;
  var bord, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Kleur de vakjes. De getallen zeggen hoeveel vakjes op een rij gevuld zijn.";
  vlak.appendChild(klad);

  function reeks(lijn) {
    var uit = [], tel = 0;
    for (var i = 0; i < lijn.length; i++) {
      if (lijn[i]) tel++;
      else if (tel) { uit.push(tel); tel = 0; }
    }
    if (tel) uit.push(tel);
    return uit.length ? uit : [0];
  }

  function nieuw() {
    bord = new Array(N * N).fill(false);
    klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar) return;
    bord[i] = !bord[i];
    teken();
    var gelijk = true;
    for (var j = 0; j < N * N; j++) if (!!bord[j] !== !!DOEL[j]) { gelijk = false; break; }
    if (gelijk) eindig();
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 200 - Math.round((Date.now() - begin) / 1000)),
      tijdMs: Date.now() - begin, gewonnen: true, detail: "de tekening klopt" });
  }

  function teken() {
    rooster.innerHTML = "";
    rooster.style.gridTemplateColumns = "42px repeat(" + N + ", 44px)";
    var leeg = document.createElement("div");
    rooster.appendChild(leeg);
    for (var x = 0; x < N; x++) {
      var kop = document.createElement("div");
      kop.style.cssText = "text-align:center;font-size:.72rem;color:#6b7280;font-weight:600;display:flex;align-items:flex-end;justify-content:center;min-height:44px;";
      kop.textContent = reeks(DOEL.map(function (_, r) { return DOEL[r * N + x]; })).join(" ");
      rooster.appendChild(kop);
    }
    for (var r = 0; r < N; r++) {
      var rk = document.createElement("div");
      rk.style.cssText = "text-align:right;font-size:.72rem;color:#6b7280;font-weight:600;display:flex;align-items:center;justify-content:flex-end;padding-right:6px;";
      rk.textContent = reeks(DOEL.slice(r * N, r * N + N)).join(" ");
      rooster.appendChild(rk);
      for (var c = 0; c < N; c++) {
        var i = r * N + c;
        var b = document.createElement("button");
        b.type = "button";
        b.style.cssText = "width:44px;height:44px;border-radius:6px;border:1px solid #d7dbeb;padding:0;cursor:pointer;" +
          "background:" + (bord[i] ? "#2563eb" : "#fff") + ";";
        (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
        rooster.appendChild(b);
      }
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
