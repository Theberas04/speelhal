// Raad het woord met plaatjes: kijk naar de tekening en maak het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = [["MES", "mes"], ["LEPEL", "lepel"], ["VORK", "vork"], ["KOPJE", "kopje"]];
  var doek = document.createElement("canvas"); doek.width = 180; doek.height = 180;
  var ctx = doek.getContext("2d");
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "1.2em";
  var bouw = document.createElement("div"); bouw.style.cssText = "display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;min-height:44px;";
  var bank = document.createElement("div"); bank.style.cssText = "display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;margin-top:.6rem;";
  vlak.appendChild(doek); vlak.appendChild(kop); vlak.appendChild(bouw); vlak.appendChild(bank);
  var index, score, begin, klaar, letters, tray, doel;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() { index = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); stap(); }
  function stap() {
    if (index >= RONDEN.length) return eindig();
    doel = RONDEN[index][0]; letters = shuffle(doel.split("")); tray = [];
    teken();
  }
  function teken() {
    tekenPlaatje(RONDEN[index][1]);
    bouw.innerHTML = ""; bank.innerHTML = "";
    var gebruikt = {}; tray.forEach(function (ix) { gebruikt[ix] = true; });
    for (var s = 0; s < doel.length; s++) {
      var slot = document.createElement("button"); slot.type = "button"; slot.className = "knopje"; slot.style.fontWeight = "700";
      slot.textContent = tray[s] !== undefined ? letters[tray[s]] : "";
      (function (pos) { slot.addEventListener("click", function () { if (klaar) return; if (tray.length > pos) { tray.splice(pos, 1); teken(); } }); })(s);
      bouw.appendChild(slot);
    }
    letters.forEach(function (ch, i) {
      if (gebruikt[i]) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.fontWeight = "700"; b.textContent = ch;
      b.addEventListener("click", function () { if (klaar) return; if (tray.length < doel.length) { tray.push(i); teken(); controleer(); } });
      bank.appendChild(b);
    });
    kop.textContent = "Wat zie je? (" + (index + 1) + "/" + RONDEN.length + ")";
  }
  function controleer() {
    if (tray.map(function (ix) { return letters[ix]; }).join("") !== doel) return;
    score += 25; Speelhal.bezig(score); index++;
    setTimeout(function () { if (!klaar) stap(); }, 300);
  }
  function tekenPlaatje(soort) {
    ctx.clearRect(0, 0, 180, 180); ctx.strokeStyle = "#1b1f2a"; ctx.fillStyle = "#1b1f2a"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (soort === "mes") {
      ctx.beginPath(); ctx.moveTo(40, 120); ctx.lineTo(120, 40); ctx.lineTo(120, 52); ctx.lineTo(52, 120); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(30, 130); ctx.lineTo(50, 150); ctx.lineWidth = 8; ctx.stroke();
    } else if (soort === "lepel") {
      ctx.beginPath(); ctx.ellipse(60, 60, 26, 34, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(80, 80); ctx.lineTo(138, 138); ctx.stroke();
    } else if (soort === "vork") {
      ctx.lineWidth = 6;
      for (var i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(50 + i * 14, 30); ctx.lineTo(50 + i * 14, 70); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(50, 70); ctx.lineTo(78, 70); ctx.lineTo(78, 150); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(78, 70); ctx.lineTo(150, 70); ctx.lineTo(150, 150); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(64, 70); ctx.lineTo(64, 150); ctx.stroke();
    } else if (soort === "kopje") {
      ctx.beginPath(); ctx.moveTo(45, 70); ctx.lineTo(45, 130); ctx.quadraticCurveTo(90, 165, 135, 130); ctx.lineTo(135, 70); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(135, 100, 22, -1.2, 1.2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(60, 40); ctx.quadraticCurveTo(70, 55, 60, 65); ctx.stroke();
    } else if (soort === "maan") {
      ctx.beginPath(); ctx.arc(90, 90, 55, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(70, 70, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(105, 105, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(95, 60, 5, 0, Math.PI * 2); ctx.stroke();
    } else if (soort === "zon") {
      ctx.beginPath(); ctx.arc(90, 90, 35, 0, Math.PI * 2); ctx.stroke();
      for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(90 + Math.cos(a) * 44, 90 + Math.sin(a) * 44); ctx.lineTo(90 + Math.cos(a) * 62, 90 + Math.sin(a) * 62); ctx.stroke(); }
    } else if (soort === "ster") {
      ctx.beginPath();
      for (var p = 0; p < 10; p++) { var rr = p % 2 ? 28 : 62; var ang = -Math.PI / 2 + p * Math.PI / 5; var x = 90 + Math.cos(ang) * rr, y = 90 + Math.sin(ang) * rr; if (p === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.closePath(); ctx.fill();
    } else if (soort === "raket") {
      ctx.beginPath(); ctx.moveTo(90, 25); ctx.lineTo(120, 110); ctx.lineTo(60, 110); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(60, 110); ctx.lineTo(48, 150); ctx.lineTo(72, 130); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(120, 110); ctx.lineTo(132, 150); ctx.lineTo(108, 130); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(90, 75, 9, 0, Math.PI * 2); ctx.stroke();
    }
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle plaatjes geraden" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
