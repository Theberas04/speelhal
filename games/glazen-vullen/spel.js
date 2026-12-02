// Glazen vullen: laat het water precies tot de streep komen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, glazen = [], actief = -1, loop = null, score = 0, klaar = false, begin = Date.now();

  var houder = document.createElement("div");
  houder.style.cssText = "display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:flex-end";
  vlak.appendChild(houder);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function nieuw() {
    score = 0; klaar = false; actief = -1; begin = Date.now();
    clearInterval(loop); loop = null;
    glazen = [];
    for (var i = 0; i < N; i++) glazen.push({ niveau: 0, doel: 25 + Math.floor(Math.random() * 55), klaar: false });
    klad.textContent = "Houd een glas vast om te vullen en laat los op de streep.";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    houder.innerHTML = "";
    glazen.forEach(function (g, i) {
      var glas = document.createElement("div");
      glas.style.cssText = "position:relative;width:70px;height:220px;border:3px solid #c9d3e6;border-top:none;" +
        "border-radius:0 0 14px 14px;background:#f7fbff;overflow:hidden;touch-action:none;user-select:none;cursor:pointer";
      var water = document.createElement("div");
      water.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:" + g.niveau + "%;background:" +
        (g.klaar ? (g.goed ? "#7ed3a6" : "#f3a6a6") : "#63b3ed") + ";";
      glas.appendChild(water);
      var streep = document.createElement("div");
      streep.style.cssText = "position:absolute;left:0;right:0;bottom:" + g.doel + "%;border-top:2px dashed #c0272d;";
      glas.appendChild(streep);
      glas.addEventListener("pointerdown", function (e) { e.preventDefault(); beginVul(i); });
      houder.appendChild(glas);
    });
  }

  function beginVul(i) {
    if (klaar || actief !== -1 || glazen[i].klaar) return;
    actief = i;
    clearInterval(loop);
    loop = setInterval(function () {
      var g = glazen[actief];
      if (!g) { clearInterval(loop); return; }
      g.niveau += 2;
      if (g.niveau >= 100) { g.niveau = 100; stopVul(); return; }
      teken();
    }, 30);
  }

  function stopVul() {
    if (actief === -1) return;
    clearInterval(loop); loop = null;
    var g = glazen[actief];
    var goed = Math.abs(g.niveau - g.doel) <= 6;
    g.klaar = true; g.goed = goed;
    if (goed) score += 20;
    actief = -1;
    Speelhal.bezig(score);
    teken();
    if (glazen.every(function (x) { return x.klaar; })) einde();
  }

  document.addEventListener("pointerup", stopVul);

  function einde() {
    klaar = true;
    klad.textContent = "Klaar: " + score + " punten van " + (N * 20) + ".";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: N, gewonnen: score >= N * 12,
      detail: score + " van " + (N * 20) + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
