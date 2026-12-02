// Water overgieten: giet precies tot de streep zonder te morsen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = 6, ronde = 0, niveau = 0, doel = 0, actief = false, loop = null;
  var score = 0, klaar = false, begin = Date.now();

  var houder = document.createElement("div");
  houder.style.cssText = "display:flex;gap:24px;align-items:flex-end;justify-content:center";
  vlak.appendChild(houder);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function nieuw() {
    ronde = 0; score = 0; klaar = false; begin = Date.now();
    clearInterval(loop); loop = null; actief = false;
    volgende();
    klad.textContent = "Houd de kan vast om te gieten. Laat los op de streep.";
    Speelhal.bezig(0);
  }

  function volgende() {
    niveau = 0; doel = 20 + Math.floor(Math.random() * 65);
    teken();
  }

  function teken() {
    houder.innerHTML = "";
    var kan = document.createElement("div");
    kan.style.cssText = "position:relative;width:90px;height:150px;border:3px solid #c9d3e6;border-radius:12px;background:#f7fbff;display:grid;place-items:center;font:700 1rem system-ui;color:#6b7280";
    kan.textContent = "kan";
    // gietbek
    var bek = document.createElement("div");
    bek.style.cssText = "position:absolute;top:-10px;right:-14px;width:26px;height:16px;background:#c9d3e6;border-radius:4px";
    kan.appendChild(bek);

    var glas = document.createElement("div");
    glas.style.cssText = "position:relative;width:90px;height:220px;border:3px solid #c9d3e6;border-top:none;border-radius:0 0 16px 16px;background:#f7fbff;overflow:hidden;touch-action:none;user-select:none;cursor:pointer";
    var water = document.createElement("div");
    water.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:" + niveau + "%;background:#63b3ed";
    glas.appendChild(water);
    var streep = document.createElement("div");
    streep.style.cssText = "position:absolute;left:0;right:0;bottom:" + doel + "%;border-top:2px dashed #c0272d";
    glas.appendChild(streep);
    glas.addEventListener("pointerdown", function (e) { e.preventDefault(); start(); });

    houder.appendChild(kan); houder.appendChild(glas);
  }

  function start() {
    if (klaar || actief) return;
    actief = true;
    clearInterval(loop);
    loop = setInterval(function () {
      niveau += 2;
      if (niveau >= 100) { niveau = 100; stop(); return; }
      teken();
    }, 35);
  }

  function stop() {
    if (!actief) return;
    actief = false;
    clearInterval(loop); loop = null;
    var goed = Math.abs(niveau - doel) <= 5;
    if (goed) score += 15;
    ronde++;
    Speelhal.bezig(score);
    if (ronde >= RONDEN) return einde();
    volgende();
  }

  document.addEventListener("pointerup", stop);

  function einde() {
    klaar = true;
    klad.textContent = "Klaar: " + score + " punten van " + (RONDEN * 15) + ".";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: RONDEN, gewonnen: score >= RONDEN * 8,
      detail: score + " van " + (RONDEN * 15) + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
