// Simon zegt: vormen. Onthoud de reeks en tik hem na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SOORTEN = ["cirkel", "vierkant", "driehoek", "ster"];
  var KLEUREN = ["#2563eb", "#dc2626", "#16a34a", "#f59e0b"];
  var reeks, invoer, score, klaar, aanHetTonen;
  var knoppen = [];

  function tekenVorm(ctx, soort, kleur) {
    var cx = 55, cy = 55, r = 36;
    ctx.clearRect(0, 0, 110, 110);
    ctx.fillStyle = kleur; ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3;
    ctx.beginPath();
    if (soort === "cirkel") { ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); return; }
    if (soort === "vierkant") { ctx.rect(cx - r, cy - r, 2 * r, 2 * r); ctx.fill(); ctx.stroke(); return; }
    if (soort === "driehoek") { ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy + r); ctx.lineTo(cx - r, cy + r); ctx.closePath(); ctx.fill(); ctx.stroke(); return; }
    for (var i = 0; i < 10; i++) {
      var rr = i % 2 === 0 ? r : r * 0.45;
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  var rij = document.createElement("div");
  rij.className = "grid";
  rij.style.cssText = "grid-template-columns:repeat(2,120px);gap:10px;";
  for (var i = 0; i < 4; i++) {
    (function (k) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:120px;height:120px;border-radius:14px;padding:6px;display:grid;place-items:center;background:#fff;";
      var c = document.createElement("canvas");
      c.width = 110; c.height = 110;
      c.style.width = "104px"; c.style.height = "104px";
      tekenVorm(c.getContext("2d"), SOORTEN[k], KLEUREN[k]);
      b.appendChild(c);
      b.addEventListener("click", function () { klik(k); });
      knoppen.push(b);
      rij.appendChild(b);
    })(i);
  }
  vlak.appendChild(rij);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Kijk goed naar de reeks en tik hem daarna in dezelfde volgorde na.";
  vlak.appendChild(klad);

  function nieuw() {
    reeks = []; invoer = 0; score = 0; klaar = false; aanHetTonen = false;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    reeks.push(Math.floor(Math.random() * 4));
    toonReeks();
  }

  function toonReeks() {
    aanHetTonen = true;
    var i = 0;
    function stap() {
      if (klaar) { aanHetTonen = false; return; }
      if (i >= reeks.length) { aanHetTonen = false; invoer = 0; return; }
      var k = reeks[i];
      knoppen[k].style.filter = "brightness(1.7)";
      setTimeout(function () {
        knoppen[k].style.filter = "";
        i++;
        setTimeout(stap, 200);
      }, 420);
    }
    setTimeout(stap, 450);
  }

  function knipper(k) {
    knoppen[k].style.filter = "brightness(1.7)";
    setTimeout(function () { knoppen[k].style.filter = ""; }, 180);
  }

  function klik(k) {
    if (klaar || aanHetTonen) return;
    knipper(k);
    if (k === reeks[invoer]) {
      invoer++;
      if (invoer === reeks.length) {
        score = reeks.length;
        Speelhal.bezig(score);
        aanHetTonen = true;
        setTimeout(function () { if (!klaar) volgende(); }, 650);
      }
    } else {
      einde();
    }
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: score, zetten: score, gewonnen: score > 0,
      detail: score ? "reeks van " + score + " onthouden" : "meteen mis" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
