// Stippen tellen: Hoeveel stippen waren het?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 5, n = 0, goed = 0, fout = 0, aantal = 0, tonen = true, generatie = 0;
  var doek = document.createElement("canvas"); doek.width = 220; doek.height = 170;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(4, 64px)"; knoppen.style.gap = "8px"; knoppen.style.justifyContent = "center";
  vlak.appendChild(knoppen);

  function tekenStippen(a) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#2563eb";
    for (var i = 0; i < a; i++) {
      var kol = i % 5, rij = Math.floor(i / 5);
      ctx.beginPath(); ctx.arc(30 + kol * 40, 30 + rij * 40, 13, 0, Math.PI * 2); ctx.fill();
    }
  }
  function ronde() {
    generatie++;
    var mijnGen = generatie;
    aantal = 5 + Math.floor(Math.random() * 10);
    tonen = true; tekenStippen(aantal); knoppen.innerHTML = "";
    klad.textContent = "Hoeveel stippen? (" + (n + 1) + " van " + AANTAL + ")";
    setTimeout(function () {
      if (mijnGen !== generatie) return;
      tonen = false; ctx.clearRect(0, 0, 220, 170);
      var opties = [aantal];
      while (opties.length < 4) { var k = 4 + Math.floor(Math.random() * 12); if (opties.indexOf(k) < 0) opties.push(k); }
      for (var i = opties.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opties[i]; opties[i] = opties[j]; opties[j] = t; }
      opties.forEach(function (o) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:64px;height:56px;font-size:1.3rem;border-radius:12px;";
        b.textContent = String(o);
        b.addEventListener("click", function () {
          if (tonen) return;
          if (o === aantal) goed++; else fout++;
          Speelhal.bezig(goed * 10); n++;
          if (n >= AANTAL) { klad.textContent = "Klaar: " + goed + " van " + AANTAL + " goed."; Speelhal.klaar({ score: goed * 10, zetten: fout, gewonnen: goed >= 3, detail: goed + " van " + AANTAL + " goed" }); }
          else ronde();
        });
        knoppen.appendChild(b);
      });
    }, 1500);
  }
  function nieuw() { n = 0; goed = 0; fout = 0; Speelhal.bezig(0); ronde(); }
  window.spelOpnieuw = nieuw; nieuw();
})();
