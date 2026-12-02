// Puzzel met zwaartekracht: laat de blokken vallen tot de stapel klopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, doel, bord, begin, klaarVlag, zetten;
  var koppen = document.createElement("div");
  koppen.style.cssText = "display:grid;grid-template-columns:repeat(4,64px);gap:6px;margin:0 auto 6px;width:max-content;";
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;grid-template-columns:repeat(4,64px);gap:6px;margin:0 auto;width:max-content;";
  var klad = document.createElement("p"); klad.className = "klad";
  var uitleg = document.createElement("p"); uitleg.className = "klad";
  vlak.appendChild(koppen); vlak.appendChild(rooster); vlak.appendChild(klad); vlak.appendChild(uitleg);

  function basis() { var a = []; for (var i = 0; i < N * N; i++) a.push((i % 8) + 1); return a; }
  function val(i, j) { var kol = []; for (var r = 0; r < N; r++) kol.push(bord[r * N + j]); kol = kol.slice(N - 1).concat(kol.slice(0, N - 1)); for (var r2 = 0; r2 < N; r2++) bord[r2 * N + j] = kol[r2]; i = i; return; }

  function nieuw() {
    doel = basis();
    bord = doel.slice();
    for (var m = 0; m < 6; m++) val(0, Math.floor(Math.random() * N));
    begin = Date.now(); klaarVlag = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function klik(kol) {
    if (klaarVlag) return;
    val(0, kol);
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (gelijk()) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "stapel weer recht" }); }
  }

  function gelijk() { for (var i = 0; i < bord.length; i++) if (bord[i] !== doel[i]) return false; return true; }

  function teken() {
    koppen.innerHTML = "";
    for (var c = 0; c < N; c++) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein"; k.textContent = "V kolom " + (c + 1);
      k.style.cssText = "font-size:.72rem;padding:.3rem;";
      (function (cc) { k.addEventListener("click", function () { klik(cc); }); })(c);
      koppen.appendChild(k);
    }
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var d = document.createElement("div");
      var goed = bord[i] === doel[i];
      d.style.cssText = "width:64px;height:64px;border-radius:8px;display:flex;align-items:center;justify-content:center;" +
        "font-weight:700;font-size:1.4rem;background:" + (goed ? "#dbe6ff" : "#fff") + ";border:1px solid #e6e8f0;color:#1b1f2a;";
      d.textContent = bord[i];
      rooster.appendChild(d);
    }
    klad.textContent = "Klik een kolomkop: de hele kolom zakt één blok, de onderste komt bovenaan. Gezet: " + zetten + ".";
    uitleg.textContent = "Doel: " + doel.join(" ");
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
