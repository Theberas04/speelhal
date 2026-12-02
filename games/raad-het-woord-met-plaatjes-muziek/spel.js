(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["GITAAR", "DRUM", "PIANO", "FLUIT", "TROMPET", "MICROFOON"];
  var ronde = 0, goed = 0, klaar = false, begintijd = 0, huidig = "";
  var W = 260, H = 190;

  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  var ctx = canvas.getContext("2d");
  var kop = document.createElement("h2");
  kop.style.cssText = "font-size:1.3rem;margin:.2rem 0;text-align:center;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(120px, 1fr))";
  rooster.style.gap = "10px";
  rooster.style.marginTop = "8px";
  vlak.appendChild(canvas);
  vlak.appendChild(kop);
  vlak.appendChild(rooster);

  function tekenPlaatje(naam) {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#333";
    ctx.fillStyle = "#c98a3c";
    if (naam === "GITAAR") {
      ctx.beginPath(); ctx.arc(105, 115, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7a4a12";
      ctx.beginPath(); ctx.arc(105, 115, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c98a3c";
      ctx.fillRect(97, 28, 16, 55); ctx.strokeRect(97, 28, 16, 55);
      ctx.strokeStyle = "#333";
      for (var i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(100 + i * 3, 30); ctx.lineTo(100 + i * 3, 165); ctx.stroke(); }
    } else if (naam === "DRUM") {
      ctx.fillStyle = "#d9534f";
      ctx.beginPath(); ctx.arc(130, 95, 55, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f0f0f0";
      ctx.beginPath(); ctx.arc(130, 95, 47, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#333";
      ctx.beginPath(); ctx.moveTo(105, 140); ctx.lineTo(80, 180); ctx.moveTo(155, 140); ctx.lineTo(180, 180); ctx.stroke();
    } else if (naam === "PIANO") {
      ctx.fillStyle = "#222";
      ctx.fillRect(30, 40, 200, 110); ctx.strokeRect(30, 40, 200, 110);
      ctx.fillStyle = "#fff";
      for (var k = 0; k < 8; k++) ctx.fillRect(34 + k * 24, 44, 22, 102);
      ctx.fillStyle = "#111";
      for (var b2 = 0; b2 < 7; b2++) if (b2 !== 2 && b2 !== 6) ctx.fillRect(48 + b2 * 24, 44, 12, 60);
    } else if (naam === "FLUIT") {
      ctx.fillStyle = "#cfd8dc";
      ctx.fillRect(40, 85, 180, 22); ctx.strokeRect(40, 85, 180, 22);
      ctx.fillStyle = "#607d8b";
      for (var f = 0; f < 5; f++) { ctx.beginPath(); ctx.arc(75 + f * 30, 96, 5, 0, Math.PI * 2); ctx.fill(); }
    } else if (naam === "TROMPET") {
      ctx.fillStyle = "#f9a825";
      ctx.fillRect(45, 88, 120, 26); ctx.strokeRect(45, 88, 120, 26);
      ctx.beginPath(); ctx.moveTo(165, 70); ctx.lineTo(220, 101); ctx.lineTo(165, 132); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#5d4037";
      ctx.beginPath(); ctx.arc(90, 88, 8, 0, Math.PI * 2); ctx.arc(115, 88, 8, 0, Math.PI * 2); ctx.arc(140, 88, 8, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#455a64";
      ctx.beginPath(); ctx.arc(130, 70, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#90a4ae";
      for (var g = -2; g <= 2; g++) { ctx.beginPath(); ctx.moveTo(100, 70 + g * 10); ctx.lineTo(160, 70 + g * 10); ctx.stroke(); }
      ctx.strokeStyle = "#333"; ctx.fillStyle = "#455a64";
      ctx.fillRect(122, 100, 16, 60);
      ctx.beginPath(); ctx.moveTo(100, 175); ctx.lineTo(160, 175); ctx.stroke();
    }
  }

  function volgende() {
    if (ronde >= WOORDEN.length) return einde();
    huidig = WOORDEN[ronde];
    kop.textContent = "Wat zie je? (" + (ronde + 1) + "/" + WOORDEN.length + ")";
    var opties = [huidig];
    var allen = WOORDEN.slice();
    while (opties.length < 4 && opties.length < allen.length) {
      var k = allen[Math.floor(Math.random() * allen.length)];
      if (opties.indexOf(k) < 0) opties.push(k);
    }
    while (opties.length < 4) opties.push(allen[opties.length % allen.length]);
    opties.sort(function () { return Math.random() - 0.5; });
    rooster.innerHTML = "";
    opties.forEach(function (o) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.style.cssText = "min-height:52px;font-size:1rem;font-weight:600;";
      knop.textContent = o;
      knop.addEventListener("click", function () { kies(o, knop); });
      rooster.appendChild(knop);
    });
    tekenPlaatje(huidig);
  }

  function kies(o, knop) {
    if (klaar) return;
    if (o === huidig) {
      goed++;
      knop.style.background = "#d7f5e3";
      Speelhal.bezig(goed * 10);
      ronde++;
      setTimeout(function () { if (!klaar) volgende(); }, 350);
    } else {
      knop.style.background = "#fde0e0";
      if (ronde < WOORDEN.length - 1) ronde++;
      setTimeout(function () { if (!klaar) volgende(); }, 350);
    }
  }

  function nieuw() {
    ronde = 0; goed = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    volgende();
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: goed * 10, tijdMs: Date.now() - begintijd, zetten: WOORDEN.length,
      gewonnen: goed >= 4, detail: goed + " van " + WOORDEN.length + " goed geraden"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
